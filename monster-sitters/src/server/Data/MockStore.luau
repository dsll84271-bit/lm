--!strict
--[[
	In-memory stand-in for a GlobalDataStore with UpdateAsync semantics.
	Used by unit tests and as the fallback when DataStores are unavailable
	(e.g. Studio with API access disabled). Supports failure injection.
]]

local TableUtil = require(game:GetService("ReplicatedStorage").Shared.Util.Table)

local MockStore = {}
MockStore.__index = MockStore

function MockStore.new()
	return setmetatable({
		records = {} :: { [string]: any },
		failNext = 0, -- number of upcoming calls that throw
		calls = 0,
		writes = 0,
	}, MockStore)
end

function MockStore.UpdateAsync(self: any, key: string, transform: (any, any) -> any): any
	self.calls += 1
	if self.failNext > 0 then
		self.failNext -= 1
		error("MockStore: simulated DataStore failure")
	end
	local current = TableUtil.deepCopy(self.records[key])
	local result = transform(current, nil)
	if result ~= nil then
		self.records[key] = TableUtil.deepCopy(result)
		self.writes += 1
		return TableUtil.deepCopy(result)
	end
	return TableUtil.deepCopy(self.records[key])
end

function MockStore.GetAsync(self: any, key: string): any
	return TableUtil.deepCopy(self.records[key])
end

return MockStore
