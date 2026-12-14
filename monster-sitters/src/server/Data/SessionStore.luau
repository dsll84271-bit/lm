--!strict
--[[
	Session-locked persistence on top of any store with UpdateAsync semantics.

	Record layout in the DataStore:
	  { data = <SaveData>, meta = { lockedBy = jobId?, lockedAt = number,
	                                 savedAt = number, saveCount = number } }

	Guarantees (all covered by tests/specs/session.spec.luau):
	  * A server only loads a key after taking its lock, so two servers never
	    hold the same player at once (prevents item duplication via rejoin).
	  * A lock held by another *live* server is respected for up to
	    `loadRetries` attempts; a lock older than `lockTimeout` is treated as
	    abandoned (crashed server) and taken over.
	  * save() refuses to write if this server no longer owns the lock, so a
	    server that lost its lock can never overwrite newer data.
	  * Transient store errors are retried with backoff.
]]

local SessionStore = {}
SessionStore.__index = SessionStore

export type Options = {
	store: any,
	jobId: string,
	now: () -> number,
	wait: (number) -> (),
	lockTimeout: number,
	loadRetries: number,
	retryWait: number,
	log: ((string) -> ())?,
}

export type LoadResult = { ok: boolean, data: any?, err: string?, stoleLock: boolean? }
export type SaveResult = { ok: boolean, err: string? }

function SessionStore.new(options: Options)
	return setmetatable({ opts = options }, SessionStore)
end

local function log(self: any, message: string)
	if self.opts.log then
		self.opts.log(message)
	end
end

-- Calls store:UpdateAsync with retries on thrown errors.
local function updateWithRetry(self: any, key: string, transform: (any) -> any): (boolean, string?)
	local attempts = 0
	local lastErr: string? = nil
	while attempts < 4 do
		attempts += 1
		local ok, err = pcall(function()
			self.opts.store:UpdateAsync(key, transform)
		end)
		if ok then
			return true, nil
		end
		lastErr = tostring(err)
		log(
			self,
			string.format("UpdateAsync failed for %s (attempt %d): %s", key, attempts, lastErr :: string)
		)
		self.opts.wait(math.min(8, 0.5 * 2 ^ attempts))
	end
	return false, lastErr
end

function SessionStore.load(self: any, key: string): LoadResult
	local opts = self.opts
	for attempt = 1, opts.loadRetries do
		local outcome: string = "pending"
		local loaded: any = nil
		local stole = false
		local forceSteal = attempt == opts.loadRetries

		local ok, err = updateWithRetry(self, key, function(record: any): any
			local now = opts.now()
			if record == nil then
				record = { data = nil, meta = { lockedAt = 0, savedAt = 0, saveCount = 0 } }
			end
			if type(record) ~= "table" then
				outcome = "corrupt"
				return nil
			end
			record.meta = if type(record.meta) == "table"
				then record.meta
				else { lockedAt = 0, savedAt = 0, saveCount = 0 }
			local meta = record.meta
			local heldByOther = meta.lockedBy ~= nil and meta.lockedBy ~= opts.jobId
			local fresh = type(meta.lockedAt) == "number" and (now - meta.lockedAt) < opts.lockTimeout
			if heldByOther and fresh and not forceSteal then
				outcome = "locked"
				return nil -- cancel the write; try again later
			end
			stole = heldByOther
			meta.lockedBy = opts.jobId
			meta.lockedAt = now
			outcome = "loaded"
			loaded = record.data
			return record
		end)

		if not ok then
			return { ok = false, err = "store error: " .. tostring(err) }
		end
		if outcome == "loaded" then
			if stole then
				log(self, "took over lock for " .. key)
			end
			return { ok = true, data = loaded, stoleLock = stole }
		elseif outcome == "corrupt" then
			return { ok = false, err = "record is not a table" }
		end
		log(self, string.format("%s is locked by another server (attempt %d)", key, attempt))
		opts.wait(opts.retryWait)
	end
	return { ok = false, err = "lock not acquired" }
end

-- release = true drops the lock (player leaving / server closing).
function SessionStore.save(self: any, key: string, data: any, release: boolean): SaveResult
	local opts = self.opts
	local outcome = "pending"
	local ok, err = updateWithRetry(self, key, function(record: any): any
		if type(record) ~= "table" or type(record.meta) ~= "table" then
			outcome = "missing"
			return nil
		end
		if record.meta.lockedBy ~= opts.jobId then
			outcome = "lockLost"
			return nil
		end
		local now = opts.now()
		record.data = data
		record.meta.savedAt = now
		record.meta.lockedAt = now
		record.meta.saveCount = (tonumber(record.meta.saveCount) or 0) + 1
		if release then
			record.meta.lockedBy = nil
		end
		outcome = "saved"
		return record
	end)
	if not ok then
		return { ok = false, err = "store error: " .. tostring(err) }
	end
	if outcome == "saved" then
		return { ok = true }
	end
	return { ok = false, err = outcome }
end

return SessionStore
