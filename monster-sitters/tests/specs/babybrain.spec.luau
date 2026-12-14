return function(t)
	local BabyBrain = t.require("ReplicatedStorage.Shared.Logic.BabyBrain")
	local Species = t.require("ReplicatedStorage.Shared.Config.Species")
	local Tuning = t.require("ReplicatedStorage.Shared.Config.Tuning")
	local Rng = t.require("ReplicatedStorage.Shared.Util.Rng")
	local expect = t.expect

	local function ctx(seed)
		return { rng = Rng.new(seed or 1), shiftInDay = 1 }
	end

	-- Advance a baby in small steps, collecting events.
	local function run(baby, from, to, c)
		local events = {}
		local now = from
		while now < to do
			now += 0.1
			for _, e in BabyBrain.tick(baby, now, c) do
				table.insert(events, e.kind)
			end
		end
		return events, now
	end

	t.describe("BabyBrain", function()
		t.it("starts idle and makes a request within the first-request window", function()
			local c = ctx(7)
			local baby = BabyBrain.new(1, "Blub", false, 0, c.rng)
			expect(baby.state).toBe("Idle")
			local events = run(baby, 0, Tuning.Baby.FirstRequestDelayMax + 0.2, c)
			expect(table.find(events, "RequestStarted")).toBeTruthy()
			expect(baby.state).toBe("Requesting")
			expect(baby.item).toBeTruthy()
		end)

		t.it("hungry Blub asks for fish (species food)", function()
			local c = ctx(3)
			for i = 1, 200 do
				local baby = BabyBrain.new(i, "Blub", false, 0, c.rng)
				run(baby, 0, 7, c)
				if baby.need == "Hungry" then
					expect(baby.item).toBe("Fish")
				end
			end
		end)

		t.it("correct delivery raises happiness; wrong item is rejected without change", function()
			local c = ctx(11)
			local baby = BabyBrain.new(1, "Mossling", false, 0, c.rng)
			local _, now = run(baby, 0, 7, c)
			expect(baby.state).toBe("Requesting")
			local before = baby.happiness
			local wrong = if baby.item == "Fish" then "Chili" else "Fish"
			local bad = BabyBrain.deliver(baby, wrong, now, c)
			expect(bad.ok).toBe(false)
			expect(bad.reason).toBe("WrongItem")
			expect(baby.happiness).toBe(before)
			local good = BabyBrain.deliver(baby, baby.item, now + 0.5, c)
			expect(good.ok).toBe(true)
			expect(good.remainingFraction).toBeGreaterThan(0.9)
			expect(baby.happiness).toBe(
				math.min(100, before + Tuning.Baby.FulfilHappiness + Tuning.Baby.FastBonusHappiness)
			)
			expect(baby.fulfilled).toBe(1)
		end)

		t.it("waiting drains happiness; only while a request is open", function()
			local c = ctx(21)
			local baby = BabyBrain.new(1, "Mossling", false, 0, c.rng)
			local idleStart = baby.happiness
			run(baby, 0, baby.nextRequestAt - 0.2, c)
			expect(baby.happiness).toBe(idleStart) -- idle babies do not drain
			local _, now = run(baby, baby.nextRequestAt - 0.2, baby.nextRequestAt + 0.05, c)
			expect(baby.state).toBe("Requesting")
			local before = baby.happiness
			run(baby, now, now + 10, c)
			expect(baby.happiness).toBeCloseTo(before - Tuning.Baby.WaitDrainPerSecond * 10, 0.2)
		end)

		t.it("cannot be fed twice for one request (no double rewards)", function()
			local c = ctx(5)
			local baby = BabyBrain.new(1, "Blub", false, 0, c.rng)
			local _, now = run(baby, 0, 7, c)
			local item = baby.item
			expect(BabyBrain.deliver(baby, item, now, c).ok).toBe(true)
			local again = BabyBrain.deliver(baby, item, now, c)
			expect(again.ok).toBe(false)
			expect(again.reason).toBe("NotRequesting")
		end)

		t.it("ignored request becomes a tantrum with stomps, then calms down", function()
			local c = ctx(9)
			local baby = BabyBrain.new(1, "Pebble", false, 0, c.rng)
			local _, now = run(baby, 0, 7, c)
			expect(baby.state).toBe("Requesting")
			local deadline = baby.requestDeadline
			local _, justBefore = run(baby, now, deadline - 0.15, c)
			local before = baby.happiness
			local events = run(baby, justBefore, deadline + 0.05, c)
			expect(baby.state).toBe("Tantrum")
			expect(table.find(events, "TantrumStarted")).toBeTruthy()
			-- Penalty on top of at most ~0.3s more waiting drain.
			local drained = math.max(0, before - Tuning.Baby.WaitDrainPerSecond * 0.3)
			expect(baby.happiness).toBeCloseTo(
				math.max(0, drained - Tuning.Baby.TantrumHappinessPenalty),
				Tuning.Baby.WaitDrainPerSecond * 0.3 + 1e-6
			)
			local tantrumEvents =
				run(baby, deadline + 0.05, deadline + Species.byId.Pebble.tantrumSeconds + 0.3, c)
			local stomps = 0
			for _, e in tantrumEvents do
				if e == "Stomp" then
					stomps += 1
				end
			end
			expect(stomps).toBeGreaterThanOrEqual(3)
			expect(table.find(tantrumEvents, "TantrumEnded")).toBeTruthy()
			expect(baby.state).toBe("Idle")
		end)

		t.it("soothing shortens tantrums and enough soothes end them", function()
			local c = ctx(13)
			local baby = BabyBrain.new(1, "Blub", false, 0, c.rng)
			local _, now = run(baby, 0, 7, c)
			_, now = run(baby, now, baby.requestDeadline + 0.05, c)
			expect(baby.state).toBe("Tantrum")
			local endsBefore = baby.stateEndsAt
			local r1 = BabyBrain.soothe(baby, 4, now, c)
			expect(r1.ok).toBe(true)
			expect(baby.stateEndsAt).toBeCloseTo(endsBefore - 4)
			local r2 = BabyBrain.soothe(baby, 4, now, c)
			expect(r2.ended).toBe(true)
			expect(baby.state).toBe("Idle")
			expect(BabyBrain.soothe(baby, 4, now, c).ok).toBe(false)
		end)

		t.it("blanket puts a sleepy baby to sleep; it wakes later", function()
			local c = ctx(21)
			local found = false
			for i = 1, 100 do
				local baby = BabyBrain.new(i, "Mossling", false, 0, c.rng)
				local _, now = run(baby, 0, 7, c)
				if baby.need == "Sleepy" then
					found = true
					expect(baby.item).toBe("Blanket")
					BabyBrain.deliver(baby, "Blanket", now, c)
					expect(baby.state).toBe("Asleep")
					local events = run(baby, now, now + Tuning.Baby.SleepSeconds + 0.2, c)
					expect(table.find(events, "WokeUp")).toBeTruthy()
					break
				end
			end
			expect(found).toBe(true)
		end)

		t.it("never repeats the same need twice in a row", function()
			local c = ctx(99)
			for _, speciesId in { "Zap", "Blub", "Puff", "Glimmer" } do
				local baby = BabyBrain.new(1, speciesId, false, 0, c.rng)
				local previous = nil
				local requests = 0
				local now = 0
				while requests < 80 do
					now += 0.1
					for _, e in BabyBrain.tick(baby, now, c) do
						if e.kind == "RequestStarted" then
							requests += 1
							expect(baby.need ~= previous).toBe(true)
							previous = baby.need
							-- Alternate between serving and ignoring (tantrum path).
							if requests % 3 ~= 0 then
								BabyBrain.deliver(baby, baby.item, now, c)
							end
						end
					end
				end
			end
		end)

		t.it("happiness stays within 0-100", function()
			local c = ctx(4)
			local baby = BabyBrain.new(1, "Blub", false, 0, c.rng)
			run(baby, 0, 600, c) -- neglected for 10 minutes: many tantrums
			expect(baby.happiness).toBe(0)
			expect(baby.tantrums).toBeGreaterThan(5)
		end)

		t.it("average happiness of no babies is the starting value", function()
			expect(BabyBrain.averageHappiness({})).toBe(Tuning.Baby.StartHappiness)
		end)
	end)
end
