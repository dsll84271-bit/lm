--!strict
--[[
	Token-bucket rate limiter keyed by any value (e.g. a Player).
	Each key starts with a full bucket of `capacity` tokens that refills at
	`refillPerSecond`. The clock is injectable for deterministic tests.
]]

local RateLimiter = {}
RateLimiter.__index = RateLimiter

export type Bucket = { tokens: number, updated: number }

function RateLimiter.new(capacity: number, refillPerSecond: number, clock: (() -> number)?)
	assert(capacity > 0 and refillPerSecond >= 0, "invalid rate limiter parameters")
	return setmetatable({
		capacity = capacity,
		refill = refillPerSecond,
		clock = clock or os.clock,
		buckets = {} :: { [any]: Bucket },
	}, RateLimiter)
end

function RateLimiter.allow(self: any, key: any, cost: number?): boolean
	local now = self.clock()
	local bucket: Bucket? = self.buckets[key]
	if not bucket then
		bucket = { tokens = self.capacity, updated = now }
		self.buckets[key] = bucket
	end
	local b = bucket :: Bucket
	local elapsed = math.max(0, now - b.updated)
	b.tokens = math.min(self.capacity, b.tokens + elapsed * self.refill)
	b.updated = now
	local price = cost or 1
	if b.tokens >= price then
		b.tokens -= price
		return true
	end
	return false
end

function RateLimiter.remove(self: any, key: any)
	self.buckets[key] = nil
end

return RateLimiter
