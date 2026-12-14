--!strict
--[[
	Argument validators for RemoteEvent/RemoteFunction payloads.
	Every remote declares the exact shape it accepts; anything else (wrong type,
	NaN/inf, extra arguments, unknown ids, oversized strings) is rejected before
	a handler runs. Remotes deliberately accept only primitives, never tables.
]]

export type Validator = (value: any) -> (boolean, string?)

local Validate = {}

function Validate.string(maxLength: number): Validator
	return function(value)
		if type(value) ~= "string" then
			return false, "expected string"
		end
		if #value == 0 or #value > maxLength then
			return false, "bad string length"
		end
		if not utf8.len(value) then
			return false, "invalid utf8"
		end
		return true
	end
end

-- Accepts a string that is a key of `set` (a dictionary) or a member of a list.
function Validate.oneOf(set: { [any]: any }): Validator
	local allowed: { [string]: boolean } = {}
	for k, v in set do
		if type(k) == "string" then
			allowed[k] = true
		end
		if type(v) == "string" then
			allowed[v] = true
		end
	end
	return function(value)
		if type(value) ~= "string" or not allowed[value] then
			return false, "unknown id"
		end
		return true
	end
end

local function isFiniteNumber(value: any): boolean
	return type(value) == "number" and value == value and value ~= math.huge and value ~= -math.huge
end

function Validate.number(min: number, max: number): Validator
	return function(value)
		if not isFiniteNumber(value) then
			return false, "expected finite number"
		end
		if value < min or value > max then
			return false, "number out of range"
		end
		return true
	end
end

function Validate.integer(min: number, max: number): Validator
	local inner = Validate.number(min, max)
	return function(value)
		local ok, err = inner(value)
		if not ok then
			return false, err
		end
		if value % 1 ~= 0 then
			return false, "expected integer"
		end
		return true
	end
end

function Validate.boolean(): Validator
	return function(value)
		if type(value) ~= "boolean" then
			return false, "expected boolean"
		end
		return true
	end
end

function Validate.optional(inner: Validator): Validator
	return function(value)
		if value == nil then
			return true
		end
		return inner(value)
	end
end

-- Validates a full argument list: no more arguments than validators.
function Validate.args(validators: { Validator }, ...: any): (boolean, string?)
	local count = select("#", ...)
	if count > #validators then
		return false, "too many arguments"
	end
	local args = { ... }
	for i, validator in validators do
		local ok, err = validator(args[i])
		if not ok then
			return false, string.format("arg %d: %s", i, err or "invalid")
		end
	end
	return true
end

Validate.isFiniteNumber = isFiniteNumber

return Validate
