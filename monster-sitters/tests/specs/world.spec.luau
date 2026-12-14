return function(t)
	local WorldBuilder = t.requireInstance(t.game.ServerScriptService.Server.World.WorldBuilder)
	local Items = t.require("ReplicatedStorage.Shared.Config.Items")
	local expect = t.expect
	local Instance = t.roblox.Instance

	t.describe("WorldBuilder", function()
		local holder = Instance.new("Folder")
		holder.Name = "TestWorld"
		local layout = WorldBuilder.build(holder)

		t.it("creates a station with a working prompt for every item", function()
			for _, itemId in Items.order do
				local station = layout.stations[itemId]
				expect(station).toBeTruthy()
				expect(station:GetAttribute("Item")).toBe(itemId)
				local prompt = station:FindFirstChild("TakePrompt", true)
				expect(prompt).toBeTruthy()
				expect(prompt.ClassName).toBe("ProximityPrompt")
				expect(prompt.RequiresLineOfSight).toBe(false)
			end
		end)

		t.it("stations sit inside the room and outside the babies' play area", function()
			for _, station in layout.stations do
				-- Lune only models serialized properties, so read Position through CFrame.
				local p = station.CFrame.Position
				expect(math.abs(p.X)).toBeLessThan(layout.roomMax.X)
				expect(p.X < layout.playMin.X or p.X > layout.playMax.X).toBe(true)
			end
		end)

		t.it("spawn, portal and play area are inside the walls", function()
			for _, v in { layout.spawn, layout.portal, layout.playMin, layout.playMax } do
				expect(v.X).toBeGreaterThan(layout.roomMin.X)
				expect(v.X).toBeLessThan(layout.roomMax.X)
				expect(v.Z).toBeGreaterThan(layout.roomMin.Z)
				expect(v.Z).toBeLessThan(layout.roomMax.Z)
			end
			-- Lounge (spawn) is south of the play area so new sitters are not stomped on arrival.
			expect(layout.spawn.Z).toBeGreaterThan(layout.playMax.Z)
		end)

		t.it("every part is anchored and the part budget is modest", function()
			local parts = 0
			for _, d in layout.model:GetDescendants() do
				if d:IsA("BasePart") then
					parts += 1
					expect(d.Anchored).toBe(true)
				end
			end
			expect(parts).toBeGreaterThan(40)
			expect(parts).toBeLessThan(400)
		end)

		t.it("has exactly one spawn location and a babies folder", function()
			local spawns = 0
			for _, d in layout.model:GetDescendants() do
				if d.ClassName == "SpawnLocation" then
					spawns += 1
				end
			end
			expect(spawns).toBe(1)
			expect(layout.babiesFolder.Parent).toBe(layout.model)
		end)
	end)
end
