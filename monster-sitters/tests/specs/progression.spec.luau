return function(t)
	local Daily = t.require("ReplicatedStorage.Shared.Logic.Daily")
	local Journal = t.require("ReplicatedStorage.Shared.Logic.Journal")
	local Tuning = t.require("ReplicatedStorage.Shared.Config.Tuning")
	local expect = t.expect

	t.describe("Daily", function()
		local rewards = Tuning.Daily.Rewards

		t.it("first claim starts a streak", function()
			local ok, reward, state = Daily.claim({ lastClaimDay = -1, streak = 0 }, 100)
			expect(ok).toBe(true)
			expect(reward).toBe(rewards[1])
			expect(state.streak).toBe(1)
		end)

		t.it("cannot claim twice in one day", function()
			local ok = Daily.claim({ lastClaimDay = 100, streak = 1 }, 100)
			expect(ok).toBe(false)
		end)

		t.it("consecutive days grow the streak; reward cycles after 7", function()
			local state = { lastClaimDay = -1, streak = 0 }
			for day = 1, 9 do
				local ok, reward, s = Daily.claim(state, day)
				expect(ok).toBe(true)
				expect(reward).toBe(rewards[((day - 1) % #rewards) + 1])
				state = s
			end
			expect(state.streak).toBe(9)
		end)

		t.it("missing a day restarts at day 1 (nothing taken away)", function()
			local ok, reward, s = Daily.claim({ lastClaimDay = 10, streak = 6 }, 12)
			expect(ok).toBe(true)
			expect(reward).toBe(rewards[1])
			expect(s.streak).toBe(1)
		end)

		t.it("clock going backwards cannot be exploited", function()
			expect(Daily.canClaim({ lastClaimDay = 50, streak = 3 }, 49)).toBe(false)
		end)

		t.it("dayNumber is UTC-day based", function()
			expect(Daily.dayNumber(0)).toBe(0)
			expect(Daily.dayNumber(86399)).toBe(0)
			expect(Daily.dayNumber(86400)).toBe(1)
		end)
	end)

	t.describe("Journal", function()
		t.it("bond levels follow the thresholds", function()
			local th = Tuning.Journal.BondThresholds
			expect(Journal.levelForBond(0)).toBe(0)
			expect(Journal.levelForBond(th[1] - 1)).toBe(0)
			expect(Journal.levelForBond(th[1])).toBe(1)
			expect(Journal.levelForBond(th[#th])).toBe(#th)
			local level, progress, nextT = Journal.levelForBond(th[#th] * 10)
			expect(level).toBe(Journal.maxLevel())
			expect(progress).toBe(1)
			expect(nextT).toBeNil()
		end)

		t.it("progress is a fraction toward the next level", function()
			local _, progress, nextT = Journal.levelForBond(10)
			expect(nextT).toBe(15)
			expect(progress).toBeCloseTo(0.5)
		end)
	end)
end
