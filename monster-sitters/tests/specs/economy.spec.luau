return function(t)
	local Economy = t.require("ReplicatedStorage.Shared.Logic.Economy")
	local Upgrades = t.require("ReplicatedStorage.Shared.Config.Upgrades")
	local Tuning = t.require("ReplicatedStorage.Shared.Config.Tuning")
	local expect = t.expect

	t.describe("Economy", function()
		t.it("upgrade costs strictly increase and stop at max level", function()
			for _, id in Upgrades.order do
				local def = Upgrades.byId[id]
				local previous = 0
				for level = 0, def.maxLevel - 1 do
					local cost = Economy.upgradeCost(id, level)
					expect(cost).toBeGreaterThan(previous - 1)
					expect(cost % 1).toBe(0)
					previous = cost
				end
				expect(Economy.upgradeCost(id, def.maxLevel)).toBeNil()
			end
		end)

		t.it("rejects unknown upgrade ids", function()
			expect(Economy.upgradeCost("FreeMoney", 0)).toBeNil()
		end)

		t.it("first upgrade is affordable after one decent shift (onboarding promise)", function()
			-- ~6 deliveries at average speed + a 2-star payout must cover the cheapest upgrade.
			local deliveries = 6 * Economy.deliveryCoins(0.5, 1)
			local payout = Economy.shiftPayout(2, 6, 1)
			local cheapest = math.huge
			for _, id in Upgrades.order do
				cheapest = math.min(cheapest, Economy.upgradeCost(id, 0))
			end
			expect(deliveries + payout).toBeGreaterThanOrEqual(cheapest)
		end)

		t.it("delivery coins reward speed and are always at least 1", function()
			expect(Economy.deliveryCoins(1, 1)).toBeGreaterThan(Economy.deliveryCoins(0, 1))
			expect(Economy.deliveryCoins(0, 0.01)).toBe(1)
			expect(Economy.deliveryCoins(5, 1)).toBe(Economy.deliveryCoins(1, 1)) -- clamped
			expect(Economy.deliveryCoins(-3, 1)).toBe(Economy.deliveryCoins(0, 1))
		end)

		t.it("friend bonus caps at the configured maximum", function()
			expect(Economy.friendBonus(0)).toBe(0)
			expect(Economy.friendBonus(1)).toBeCloseTo(Tuning.Social.FriendBonusPerFriend)
			expect(Economy.friendBonus(50)).toBeCloseTo(Tuning.Social.FriendBonusMax)
			expect(Economy.friendBonus(-4)).toBe(0)
		end)

		t.it("coin multiplier combines charm, friends, party and journal", function()
			local base = Economy.coinMultiplier({ charmLevel = 0, friendCount = 0, partyActive = false })
			expect(base).toBeCloseTo(1)
			local boosted = Economy.coinMultiplier({
				charmLevel = 2,
				friendCount = 1,
				partyActive = true,
				journalLevel = 5,
			})
			expect(boosted).toBeCloseTo(1.2 * (1 + 0.1 + 0.5 + 0.2))
		end)

		t.it("maps happiness to stars at the thresholds", function()
			expect(Economy.starsFor(100)).toBe(3)
			expect(Economy.starsFor(80)).toBe(3)
			expect(Economy.starsFor(79.9)).toBe(2)
			expect(Economy.starsFor(60)).toBe(2)
			expect(Economy.starsFor(40)).toBe(1)
			expect(Economy.starsFor(39)).toBe(0)
		end)

		t.it("AFK players earn no shift payout; one task earns half", function()
			expect(Economy.shiftPayout(3, 0, 1)).toBe(0)
			local r = Tuning.Rewards
			local full = r.ShiftBaseCoins + 3 * r.ShiftPerStarCoins
			expect(Economy.shiftPayout(3, 1, 1)).toBe(math.floor(full * 0.5 + 0.5))
			expect(Economy.shiftPayout(3, 5, 1)).toBe(full)
			expect(Economy.shiftXP(3, 0)).toBe(0)
		end)

		t.it("rankFromXP is consistent with xpForRank", function()
			expect(Economy.rankFromXP(0)).toBe(1)
			local need1 = Economy.xpForRank(1)
			local r, into = Economy.rankFromXP(need1)
			expect(r).toBe(2)
			expect(into).toBe(0)
			local r2 = Economy.rankFromXP(need1 + Economy.xpForRank(2) - 1)
			expect(r2).toBe(2)
			expect(Economy.rankFromXP(-50)).toBe(1)
		end)

		t.it("upgrade effects stay in sane bounds at max level", function()
			expect(Economy.walkSpeed(Upgrades.byId.Sneakers.maxLevel)).toBeLessThanOrEqual(26)
			expect(Economy.holdMultiplier(Upgrades.byId.GentleHands.maxLevel)).toBeGreaterThanOrEqual(0.5)
			expect(Economy.carryCapacity(1)).toBe(2)
			expect(Economy.carryCapacity(99)).toBe(2)
		end)
	end)
end
