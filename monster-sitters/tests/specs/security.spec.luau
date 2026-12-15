return function(t)
	local Validate = t.require("ReplicatedStorage.Shared.Logic.Validate")
	local RateLimiter = t.require("ReplicatedStorage.Shared.Logic.RateLimiter")
	local MovementCheck = t.require("ReplicatedStorage.Shared.Logic.MovementCheck")
	local Receipts = t.require("ReplicatedStorage.Shared.Logic.Receipts")
	local Upgrades = t.require("ReplicatedStorage.Shared.Config.Upgrades")
	local Vector3 = t.roblox.Vector3
	local expect = t.expect

	t.describe("Validate", function()
		local upgradeArgs = { Validate.oneOf(Upgrades.byId) }

		t.it("accepts exact, known arguments", function()
			expect(Validate.args(upgradeArgs, "Sneakers")).toBe(true)
		end)

		t.it("rejects unknown ids, wrong types and extra arguments", function()
			expect(Validate.args(upgradeArgs, "Infinite")).toBe(false)
			expect(Validate.args(upgradeArgs, 5)).toBe(false)
			expect(Validate.args(upgradeArgs, { "Sneakers" })).toBe(false)
			expect(Validate.args(upgradeArgs, nil)).toBe(false)
			expect(Validate.args(upgradeArgs, "Sneakers", "extra")).toBe(false)
			expect(Validate.args({}, "anything")).toBe(false)
			expect(Validate.args({})).toBe(true)
		end)

		t.it("rejects NaN, infinity and out-of-range numbers", function()
			local n = { Validate.number(0, 10) }
			expect(Validate.args(n, 0 / 0)).toBe(false)
			expect(Validate.args(n, math.huge)).toBe(false)
			expect(Validate.args(n, -math.huge)).toBe(false)
			expect(Validate.args(n, 11)).toBe(false)
			expect(Validate.args(n, 5.5)).toBe(true)
			expect(Validate.args({ Validate.integer(0, 10) }, 5.5)).toBe(false)
		end)

		t.it("rejects empty, oversized and invalid utf8 strings", function()
			local s = { Validate.string(8) }
			expect(Validate.args(s, "")).toBe(false)
			expect(Validate.args(s, string.rep("a", 9))).toBe(false)
			expect(Validate.args(s, "\255\254")).toBe(false)
			expect(Validate.args(s, "ok")).toBe(true)
		end)

		t.it("booleans and optionals", function()
			expect(Validate.args({ Validate.boolean() }, "true")).toBe(false)
			expect(Validate.args({ Validate.boolean() }, false)).toBe(true)
			expect(Validate.args({ Validate.optional(Validate.boolean()) })).toBe(true)
		end)
	end)

	t.describe("RateLimiter", function()
		t.it("allows a burst, blocks, then refills over time", function()
			local now = 0
			local limiter = RateLimiter.new(3, 1, function()
				return now
			end)
			expect(limiter:allow("p")).toBe(true)
			expect(limiter:allow("p")).toBe(true)
			expect(limiter:allow("p")).toBe(true)
			expect(limiter:allow("p")).toBe(false)
			now = 1.01
			expect(limiter:allow("p")).toBe(true)
			expect(limiter:allow("p")).toBe(false)
			now = 100
			for _ = 1, 3 do
				expect(limiter:allow("p")).toBe(true)
			end
			expect(limiter:allow("p")).toBe(false) -- never exceeds capacity
		end)

		t.it("tracks keys independently", function()
			local limiter = RateLimiter.new(1, 0, function()
				return 0
			end)
			expect(limiter:allow("a")).toBe(true)
			expect(limiter:allow("b")).toBe(true)
			expect(limiter:allow("a")).toBe(false)
			limiter:remove("a")
			expect(limiter:allow("a")).toBe(true)
		end)

		t.it("10,000 spam requests in one second are capped", function()
			local now = 0
			local limiter = RateLimiter.new(10, 5, function()
				return now
			end)
			local allowed = 0
			for i = 1, 10000 do
				now = i / 10000
				if limiter:allow("spammer") then
					allowed += 1
				end
			end
			expect(allowed).toBeLessThanOrEqual(16)
		end)
	end)

	t.describe("MovementCheck", function()
		t.it("accepts normal walking and long falls", function()
			local tr = MovementCheck.new()
			local pos = Vector3.new(0, 0, 0)
			MovementCheck.sample(tr, pos, 0, 16, 0)
			for i = 1, 20 do
				pos += Vector3.new(16 * 0.5, -10, 0) -- walking off a ledge while falling
				expect(MovementCheck.sample(tr, pos, i * 0.5, 16, 0)).toBe("ok")
			end
		end)

		t.it("corrects a single teleport immediately", function()
			local tr = MovementCheck.new()
			MovementCheck.sample(tr, Vector3.new(0, 0, 0), 0, 16, 0)
			expect(MovementCheck.sample(tr, Vector3.new(200, 0, 0), 0.5, 16, 0)).toBe("correct")
			expect(tr.lastValid).toBe(Vector3.new(0, 0, 0))
		end)

		t.it("flags speed hacks and corrects after repeated strikes", function()
			local tr = MovementCheck.new()
			MovementCheck.sample(tr, Vector3.new(0, 0, 0), 0, 16, 0)
			-- 2.5x walk speed: over the allowance but not a teleport.
			local step = 16 * 2.5 * 0.5
			expect(MovementCheck.sample(tr, Vector3.new(step, 0, 0), 0.5, 16, 0)).toBe("strike")
			expect(MovementCheck.sample(tr, Vector3.new(step * 2, 0, 0), 1.0, 16, 0)).toBe("strike")
			expect(MovementCheck.sample(tr, Vector3.new(step * 3, 0, 0), 1.5, 16, 0)).toBe("correct")
			expect(tr.lastValid).toBe(Vector3.new(0, 0, 0))
		end)

		t.it("knockback grace exempts big launches", function()
			local tr = MovementCheck.new()
			MovementCheck.sample(tr, Vector3.new(0, 0, 0), 0, 16, 0)
			expect(MovementCheck.sample(tr, Vector3.new(60, 10, 0), 0.5, 16, 2)).toBe("ok")
		end)

		t.it("strikes expire outside the window", function()
			local tr = MovementCheck.new()
			MovementCheck.sample(tr, Vector3.new(0, 0, 0), 0, 16, 0)
			expect(MovementCheck.sample(tr, Vector3.new(40, 0, 0), 0.5, 16, 0)).toBe("strike")
			MovementCheck.sample(tr, Vector3.new(40, 0, 0), 20, 16, 0)
			expect(MovementCheck.sample(tr, Vector3.new(80, 0, 0), 20.5, 16, 0)).toBe("strike")
		end)
	end)

	t.describe("Receipts", function()
		t.it("a receipt is granted at most once", function()
			local ledger = {}
			expect(Receipts.has(ledger, "abc")).toBe(false)
			Receipts.record(ledger, "abc", 1, 100)
			expect(Receipts.has(ledger, "abc")).toBe(true)
		end)

		t.it("ledger is bounded, dropping the oldest", function()
			local ledger = {}
			for i = 1, 105 do
				Receipts.record(ledger, tostring(i), i, 100)
			end
			expect(#ledger).toBe(100)
			expect(Receipts.has(ledger, "1")).toBe(false)
			expect(Receipts.has(ledger, "105")).toBe(true)
		end)
	end)
end
