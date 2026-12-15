return function(t)
	local Spawning = t.require("ReplicatedStorage.Shared.Logic.Spawning")
	local Needs = t.require("ReplicatedStorage.Shared.Logic.Needs")
	local Species = t.require("ReplicatedStorage.Shared.Config.Species")
	local Items = t.require("ReplicatedStorage.Shared.Config.Items")
	local Tuning = t.require("ReplicatedStorage.Shared.Config.Tuning")
	local Rng = t.require("ReplicatedStorage.Shared.Util.Rng")
	local expect = t.expect

	t.describe("Spawning", function()
		t.it("baby target scales with players and shift, within bounds", function()
			-- Base 0, 2 per sitter, +0.5 per sitter per later shift (Tuning.Population).
			expect(Spawning.babyTarget(1, 1)).toBe(2)
			expect(Spawning.babyTarget(4, 1)).toBe(8)
			expect(Spawning.babyTarget(1, 5)).toBe(4)
			expect(Spawning.babyTarget(2, 3)).toBe(6)
			expect(Spawning.babyTarget(10, 5)).toBe(Tuning.Population.Max)
			expect(Spawning.babyTarget(100, 5)).toBe(Tuning.Population.Max)
			expect(Spawning.babyTarget(0, 1)).toBe(Tuning.Population.Min)
		end)

		t.it("species unlock across the day", function()
			expect(#Spawning.pool(1)).toBe(2)
			expect(table.find(Spawning.pool(2), "Pebble")).toBeTruthy()
			expect(table.find(Spawning.pool(5), "Zap")).toBeTruthy()
			expect(table.find(Spawning.pool(5), "Glimmer")).toBeNil()
		end)

		t.it("shift 1 never spawns locked or rare species", function()
			local rng = Rng.new(42)
			for _ = 1, 2000 do
				local a = Spawning.rollArrival(rng, 1, nil)
				expect(a.species == "Blub" or a.species == "Mossling").toBe(true)
			end
		end)

		t.it("rarity rates match tuning (10k rolls, shift 5)", function()
			local rng = Rng.new(2026)
			local glimmer, shiny, n = 0, 0, 10000
			for _ = 1, n do
				local a = Spawning.rollArrival(rng, 5, nil)
				if a.species == "Glimmer" then
					glimmer += 1
				end
				if a.shiny then
					shiny += 1
				end
			end
			expect(glimmer / n).toBeCloseTo(Tuning.Rarity.GlimmerChance, 0.01)
			expect(shiny / n).toBeCloseTo(Tuning.Rarity.ShinyChance, 0.008)
		end)

		t.it("featured species arrives about twice as often", function()
			local rngA, rngB = Rng.new(1), Rng.new(1)
			local n, plain, boosted = 20000, 0, 0
			for _ = 1, n do
				if Spawning.rollArrival(rngA, 1, nil).species == "Blub" then
					plain += 1
				end
				if Spawning.rollArrival(rngB, 1, "Blub").species == "Blub" then
					boosted += 1
				end
			end
			-- Blub and Mossling have equal weight: 50% plain, 2/3 when featured.
			expect(plain / n).toBeCloseTo(0.5, 0.02)
			expect(boosted / n).toBeCloseTo(2 / 3, 0.02)
		end)

		t.it("featured species is deterministic per day and never rare", function()
			for day = 20000, 20400 do
				local a = Spawning.featuredSpecies(day)
				expect(a).toBe(Spawning.featuredSpecies(day))
				expect(Species.byId[a].rare).toBe(false)
			end
			local seen = {}
			for day = 20000, 20060 do
				seen[Spawning.featuredSpecies(day)] = true
			end
			local distinct = 0
			for _ in seen do
				distinct += 1
			end
			expect(distinct).toBe(6) -- every common species gets featured days
		end)

		t.it("bond multipliers stack for shiny + featured + Glimmer", function()
			expect(Spawning.bondFor("Blub", false, nil)).toBe(1)
			expect(Spawning.bondFor("Blub", true, "Blub")).toBe(6)
			expect(Spawning.bondFor("Glimmer", false, nil)).toBe(3)
		end)
	end)

	t.describe("Needs", function()
		t.it("Glimmer asks for varied foods; others only their own", function()
			local rng = Rng.new(8)
			local foods = {}
			for _ = 1, 400 do
				local need, item = Needs.pick(Species.byId.Glimmer, rng, nil)
				if need == "Hungry" then
					foods[item] = true
					expect(table.find(Items.foods, item)).toBeTruthy()
				end
			end
			local count = 0
			for _ in foods do
				count += 1
			end
			expect(count).toBe(4)
		end)

		t.it("patience shrinks with shift but never below the floor", function()
			local def = Species.byId.Blub
			expect(Needs.patience(def, 1)).toBe(def.patience)
			expect(Needs.patience(def, 3)).toBeLessThan(def.patience)
			expect(Needs.patience(def, 50)).toBeCloseTo(def.patience * Tuning.Baby.PatienceMinFactor)
		end)
	end)
end
