-- MonsterBuilder (shared) and the client UI kit's pure helpers.
-- These run outside the engine: they prove structure, not looks or physics.
return function(t)
	local MonsterBuilder = t.require("ReplicatedStorage.Shared.Visuals.MonsterBuilder")
	local Species = t.require("ReplicatedStorage.Shared.Config.Species")
	local Ui = t.requireInstance(t.game.StarterPlayer.StarterPlayerScripts.Client.UI.Ui)
	local expect = t.expect
	local CFrame = t.roblox.CFrame

	t.describe("MonsterBuilder", function()
		t.it("has a signature feature for every species", function()
			for _, id in Species.order do
				expect(MonsterBuilder.hasFeature(Species.byId[id].feature)).toBe(true)
			end
		end)

		t.it("builds every species (normal and shiny) as a light, non-colliding model", function()
			for _, id in Species.order do
				for _, shiny in { false, true } do
					local monster = MonsterBuilder.build(id, shiny, CFrame.new(0, 10, 0))
					expect(monster.model.PrimaryPart).toBe(monster.root)
					expect(monster.root.Anchored).toBe(true)
					local parts = 0
					for _, d in monster.model:GetDescendants() do
						if d:IsA("BasePart") then
							parts += 1
							expect(d.CanCollide).toBe(false)
							expect(d.CanQuery).toBe(false)
							if d ~= monster.root then
								-- Everything else rides on the root via a weld.
								expect(d.Anchored).toBe(false)
								local weld = d:FindFirstChildOfClass("WeldConstraint")
								expect(weld).toBeTruthy()
								expect(weld.Part0).toBe(monster.root)
							end
						end
					end
					-- Budget: up to 14 babies on screen at once.
					expect(parts).toBeGreaterThan(10)
					expect(parts).toBeLessThan(36)
					local sparkles = monster.body:FindFirstChildOfClass("Sparkles")
					expect(sparkles ~= nil).toBe(shiny)
				end
			end
		end)

		t.it("places the face on the front (-Z) of the body", function()
			local monster = MonsterBuilder.build("Blub", false, CFrame.new())
			for _, eye in monster.eyes do
				expect(eye.CFrame.Position.Z).toBeLessThan(0)
			end
		end)

		t.it("changes expression without rebuilding", function()
			local monster = MonsterBuilder.build("Zap", false, CFrame.new())
			local eye = monster.eyes[1]
			local openHeight = eye.Size.Y
			MonsterBuilder.setMood(monster, "asleep")
			expect(eye.Size.Y).toBeLessThan(openHeight)
			expect(monster.pupils[1].Transparency).toBe(1)
			MonsterBuilder.setMood(monster, "tantrum")
			expect(monster.pupils[1].Transparency).toBe(0)
			expect(monster.body.Color ~= monster.bodyColor).toBe(true)
			MonsterBuilder.setMood(monster, "happy")
			expect(eye.Size.Y).toBeCloseTo(openHeight, 1e-4)
			expect(monster.body.Color == monster.bodyColor).toBe(true)
		end)

		t.it("rejects unknown species", function()
			local ok = pcall(MonsterBuilder.build, "Nope", false, CFrame.new())
			expect(ok).toBe(false)
		end)
	end)

	t.describe("Emoji", function()
		-- A Studio test showed 🪙 (U+1FA99) drawing as nothing. Newer emoji are
		-- not reliably in Roblox's emoji font, so the game only uses ones below
		-- U+1F90C (Unicode 10 and older).
		t.it("source uses only older emoji that Roblox draws", function()
			local offenders = {}
			local function scan(dir: string)
				for _, name in t.readDir(dir) do
					local path = dir .. "/" .. name
					if t.isDir(path) then
						scan(path)
					elseif string.sub(name, -5) == ".luau" then
						local line = 1
						for _, code in utf8.codes(t.readFile(path)) do
							if code == 10 then
								line += 1
							elseif code >= 0x1F90C and code <= 0x1FAFF then
								table.insert(offenders, string.format("%s:%d U+%X", path, line, code))
							end
						end
					end
				end
			end
			scan("src")
			expect(table.concat(offenders, ", ")).toBe("")
		end)
	end)

	t.describe("Ui helpers", function()
		t.it("formats coin counts with thousands separators", function()
			expect(Ui.formatNumber(0)).toBe("0")
			expect(Ui.formatNumber(999)).toBe("999")
			expect(Ui.formatNumber(1000)).toBe("1,000")
			expect(Ui.formatNumber(123456)).toBe("123,456")
			expect(Ui.formatNumber(1234567.8)).toBe("1,234,567")
		end)

		t.it("formats timers as m:ss and never goes negative", function()
			expect(Ui.formatTime(180)).toBe("3:00")
			expect(Ui.formatTime(61.2)).toBe("1:02")
			expect(Ui.formatTime(-5)).toBe("0:00")
		end)

		t.it("buttons meet the 44px touch-target minimum", function()
			local button = Ui.button({ Text = "Hi" })
			expect(button.Size.Y.Offset >= 44).toBe(true)
			expect(button:FindFirstChildOfClass("UICorner")).toBeTruthy()
		end)
	end)
end
