--!strict
-- Minimal signal for client-side state fan-out (no yielding, no threads).

export type Connection = { Disconnect: (self: Connection) -> () }

local Signal = {}
Signal.__index = Signal

export type Signal = typeof(setmetatable(
	{} :: { _handlers: { [number]: (...any) -> () }, _nextId: number },
	Signal
))

function Signal.new(): Signal
	return setmetatable({ _handlers = {}, _nextId = 0 }, Signal)
end

function Signal.Connect(self: Signal, handler: (...any) -> ()): Connection
	self._nextId += 1
	local id = self._nextId
	self._handlers[id] = handler
	local signal = self
	return {
		Disconnect = function(_conn: Connection)
			signal._handlers[id] = nil
		end,
	} :: any
end

function Signal.Fire(self: Signal, ...: any)
	-- Copy so handlers may disconnect while firing.
	local list = {}
	for id, handler in self._handlers do
		table.insert(list, { id = id, handler = handler })
	end
	table.sort(list, function(a, b)
		return a.id < b.id
	end)
	for _, entry in list do
		local ok, err = pcall(entry.handler, ...)
		if not ok then
			warn("[Signal] handler error: " .. tostring(err))
		end
	end
end

return Signal
