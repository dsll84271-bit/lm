--!strict
--[[
	Deterministic 32-bit LCG exposing the same NextNumber/NextInteger methods as
	Roblox's Random, so logic modules can take either. Used by tests and the
	balance simulator; production uses Random.new().
]]

export type RngLike = {
	NextNumber: (self: any, min: number?, max: number?) -> number,
	NextInteger: (self: any, min: number, max: number) -> number,
}

local Rng = {}
Rng.__index = Rng

local M = 4294967296 -- 2^32
local A = 1664525
local C = 1013904223

function Rng.new(seed: number)
	return setmetatable({ _state = math.floor(math.abs(seed)) % M }, Rng)
end

function Rng.NextNumber(self: any, min: number?, max: number?): number
	self._state = (A * self._state + C) % M
	local unit = self._state / M
	local lo = min or 0
	local hi = max or 1
	return lo + (hi - lo) * unit
end

function Rng.NextInteger(self: any, min: number, max: number): number
	local n = min + math.floor(self:NextNumber() * (max - min + 1))
	if n > max then
		n = max
	end
	return n
end

return Rng
