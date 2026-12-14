--[[
	Headless playtest of the REAL server code (Main.server.luau and every
	service) on the fake engine (tests/lib/engine.luau), driven by scripted
	bot sitters that walk at their legal speed and use the same prompts a
	player would.

	Proves: boot, join/load/sync, a full shift with deliveries and soothes,
	shift results and payouts, upgrades, remote validation and rate limits,
	anti-cheat correction, reach checks, persistence across a server
	restart, and receipt idempotency.
	Does NOT prove: rendering, replication, physics, real DataStore limits,
	real ProximityPrompt input handling. Those are on the Studio checklist.
]]
return function(t)
	local expect = t.expect
	local roblox = t.roblox
	local Vector3 = roblox.Vector3
	local CFrame = roblox.CFrame

	local itemsOf = t.bot.itemsOf
	local flat = t.bot.flat
	local newBot = t.bot.new

	local function lastView(engine, player)
		local entry = engine:lastSent(player, "DataSync")
		return entry and entry.args[1]
	end

	t.describe("Server playtest", function()
		local store = nil
		local aliceId = 424242
		local coinsBeforeLeaving = nil

		t.describe("first server", function()
			local engine = t.newEngine({ seed = 7 })
			store = engine.dataStore
			-- Give Party Treats a test product id before the server reads it.
			local Products = engine.place.requirePath("ReplicatedStorage.Shared.Config.Products")
			Products.DeveloperProducts.PartyTreats.productId = 999001
			engine:bootServer()
			local alice = engine:addPlayer("Alice", aliceId)
			local bot = newBot(engine, alice)

			t.it("boots the real server with no runtime errors", function()
				if #engine.errors > 0 then
					error(engine.errors[1])
				end
				expect(engine.Workspace:FindFirstChild("Daycare")).toBeTruthy()
				expect(engine.game.ReplicatedStorage:FindFirstChild("Remotes")).toBeTruthy()
				expect(engine.game.ReplicatedStorage:FindFirstChild("DaycareState")).toBeTruthy()
			end)

			t.it("loads a new sitter, syncs data and sets up stats", function()
				local view = lastView(engine, alice)
				expect(view).toBeTruthy()
				expect(view.coins).toBe(0)
				expect(view.purchases).toBeNil() -- ledger never leaves the server
				expect(alice:FindFirstChild("leaderstats")).toBeTruthy()
				expect(alice.Character:FindFirstChildOfClass("Humanoid").WalkSpeed).toBe(16)
			end)

			t.it("plays a full shift: babies arrive, get served, results are paid", function()
				local state = engine.game.ReplicatedStorage.DaycareState
				-- Through the first break and the whole first shift.
				engine:run(12 + 180 + 3, 0.2, bot.step)
				if #engine.errors > 0 then
					error(engine.errors[1])
				end
				expect(bot.pickups).toBeGreaterThan(5)
				expect(bot.deliveries).toBeGreaterThan(5)
				local results = engine:lastSent(alice, "ShiftResults")
				expect(results).toBeTruthy()
				local r = results.args[1]
				expect(r.stars >= 0 and r.stars <= 3).toBe(true)
				expect(r.tasks).toBeGreaterThan(5)
				expect(r.coins).toBeGreaterThan(0)
				local view = lastView(engine, alice)
				expect(view.coins).toBe(r.coins) -- exactly what the results card claims
				expect(view.stats.deliveries).toBeGreaterThan(5)
				expect(view.tutorial.step).toBeGreaterThan(3)
				expect(state:GetAttribute("Phase")).toBe("Intermission")
				local happy = 0
				for _, b in engine:broadcasts("Celebrate") do
					if b.args[2] == "happy" then
						happy += 1
					end
				end
				expect(happy).toBe(view.stats.deliveries)
			end)

			t.it("logs the onboarding funnel server-side, once per step", function()
				local seen = {}
				for _, event in engine.analytics do
					if event.kind == "LogOnboardingFunnelStepEvent" then
						local step = event.args[2]
						expect(seen[step]).toBeNil()
						seen[step] = true
					end
				end
				expect(seen[1]).toBe(true) -- joined
				expect(seen[2]).toBe(true) -- first pickup
				expect(seen[3]).toBe(true) -- first delivery
				expect(seen[4]).toBe(true) -- first shift complete
			end)

			t.it("babies leave between shifts", function()
				engine:advance(8)
				expect(#engine.Workspace.Daycare.Babies:GetChildren()).toBe(0)
			end)

			t.it("buys an upgrade only with enough coins, at the server's price", function()
				local before = lastView(engine, alice).coins
				local result = engine:invokeServer(alice, "BuyUpgrade", "Sneakers")
				expect(result.ok).toBe(true)
				expect(result.level).toBe(1)
				engine:advance(1)
				local view = lastView(engine, alice)
				expect(view.upgrades.Sneakers).toBe(1)
				expect(before - view.coins).toBe(50)
				expect(alice.Character:FindFirstChildOfClass("Humanoid").WalkSpeed).toBe(17)
				-- BigPockets costs far more than one shift pays.
				local tooExpensive = engine:invokeServer(alice, "BuyUpgrade", "BigPockets")
				expect(tooExpensive.ok).toBe(false)
			end)

			t.it("rejects malformed and unknown remote arguments", function()
				expect(engine:invokeServer(alice, "BuyUpgrade", "Hacks").ok).toBe(false)
				expect(engine:invokeServer(alice, "BuyUpgrade", 5).ok).toBe(false)
				expect(engine:invokeServer(alice, "BuyUpgrade", "Sneakers", "extra").ok).toBe(false)
				expect(engine:invokeServer(alice, "RequestPurchase", "FreeRobux").ok).toBe(false)
				local coins = lastView(engine, alice).coins
				engine:fireServer(alice, "UpdateSettings", "coins", true)
				engine:fireServer(alice, "UpdateSettings", "reduceMotion", "yes")
				engine:advance(1)
				expect(lastView(engine, alice).coins).toBe(coins)
				engine:fireServer(alice, "UpdateSettings", "reduceMotion", true)
				engine:advance(1)
				expect(lastView(engine, alice).settings.reduceMotion).toBe(true)
			end)

			t.it("rate-limits request spam", function()
				local limited = 0
				for _ = 1, 30 do
					local r = engine:invokeServer(alice, "ClaimDaily")
					if r.err == "Slow down!" then
						limited += 1
					end
				end
				expect(limited).toBeGreaterThan(0)
			end)

			t.it("daily treat can be claimed once per day", function()
				engine:advance(10) -- let the limiter refill
				local view = lastView(engine, alice)
				expect(view.daily.lastClaimDay).toBe(view.serverDay) -- claimed during the spam test
				local again = engine:invokeServer(alice, "ClaimDaily")
				expect(again.ok).toBe(false)
			end)

			t.it("ignores prompts triggered from out of reach", function()
				engine:advance(25) -- into the next shift
				local state = engine.game.ReplicatedStorage.DaycareState
				expect(state:GetAttribute("Phase")).toBe("Shift")
				local station = nil
				for _, d in engine.Workspace.Daycare.Stations:GetDescendants() do
					if d:IsA("BasePart") and d:GetAttribute("Item") == "Fish" then
						station = d
					end
				end
				alice.Character:PivotTo(CFrame.new(0, 3, 46)) -- lounge, far from the bins
				engine:trigger(station:FindFirstChild("TakePrompt", true), alice)
				engine:advance(0.2)
				expect(#itemsOf(alice)).toBe(0)
				-- Walk over legitimately and it works.
				engine:run(10, 0.2, function(dt)
					local root = alice.Character.HumanoidRootPart
					local target = Vector3.new(station.Position.X + 6, 3, station.Position.Z)
					local delta = flat(target - root.Position)
					if delta.Magnitude > 1 then
						local step = math.min(delta.Magnitude, 16 * dt)
						alice.Character:PivotTo(CFrame.new(root.Position + delta.Unit * step))
					end
				end)
				engine:trigger(station:FindFirstChild("TakePrompt", true), alice)
				engine:advance(0.2)
				expect(itemsOf(alice)[1]).toBe("Fish")
				engine:fireServer(alice, "DropItems")
				engine:advance(0.2)
				expect(#itemsOf(alice)).toBe(0)
			end)

			t.it("anti-cheat pulls a teleporting sitter back", function()
				local root = alice.Character.HumanoidRootPart
				engine:advance(4) -- clear any spawn grace
				local legit = root.Position
				for _ = 1, 8 do
					alice.Character:PivotTo(CFrame.new(legit + Vector3.new(150, 0, 0)))
					engine:advance(0.5)
				end
				local corrected = false
				for _, w in engine.warnings do
					if string.find(w, "[AntiCheat] corrected Alice", 1, true) then
						corrected = true
					end
				end
				expect(corrected).toBe(true)
				expect((flat(root.Position) - flat(legit)).Magnitude).toBeLessThan(40)
			end)

			t.it("a baby that wants something turns to face the nearest sitter", function()
				local target
				for _ = 1, 100 do
					for _, anchor in engine.Workspace.Daycare.Babies:GetChildren() do
						if anchor:GetAttribute("State") == "Requesting" then
							target = anchor
						end
					end
					if target then
						break
					end
					engine:advance(0.5)
				end
				expect(target).toBeTruthy()
				-- Walk (legally) to a spot 12 studs from the baby.
				local root = alice.Character.HumanoidRootPart
				engine:run(15, 0.2, function(dt)
					local goal = target.CFrame.Position
					local delta = flat(goal - root.Position)
					if delta.Magnitude > 12 then
						local step = math.min(delta.Magnitude - 12, 16 * dt)
						alice.Character:PivotTo(CFrame.new(root.Position + delta.Unit * step))
					end
				end)
				if target:GetAttribute("State") ~= "Requesting" then
					return -- served or tantrum meanwhile; facing only applies while asking
				end
				local toSitter = flat(root.Position - target.CFrame.Position).Unit
				expect(target.CFrame.LookVector:Dot(toSitter)).toBeGreaterThan(0.9)
			end)

			t.it("grants a developer product exactly once per receipt", function()
				local MarketplaceService = engine.game:GetService("MarketplaceService")
				local receipt = { PlayerId = aliceId, ProductId = 999001, PurchaseId = "receipt-1" }
				local first, second
				engine.task.spawn(function()
					first = MarketplaceService.ProcessReceipt(receipt)
					second = MarketplaceService.ProcessReceipt(receipt)
				end)
				engine:advance(2)
				expect(first).toBe(roblox.Enum.ProductPurchaseDecision.PurchaseGranted)
				expect(second).toBe(roblox.Enum.ProductPurchaseDecision.PurchaseGranted)
				local state = engine.game.ReplicatedStorage.DaycareState
				expect(state:GetAttribute("PartyEndsAt")).toBeGreaterThan(1000 + engine.now)
				local parties = 0
				for _, b in engine:broadcasts("Notify") do
					if b.args[2] == "party" then
						parties += 1
					end
				end
				expect(parties).toBe(1)
				local unknown
				engine.task.spawn(function()
					unknown = MarketplaceService.ProcessReceipt({
						PlayerId = aliceId,
						ProductId = 5,
						PurchaseId = "x",
					})
				end)
				engine:advance(1)
				expect(unknown).toBe(roblox.Enum.ProductPurchaseDecision.NotProcessedYet)
			end)

			t.it("logs only expected warnings (rejections, corrections, test-only product)", function()
				local expected =
					{ "[Net] rejected", "[AntiCheat] corrected", "[Monetization] unknown product" }
				for _, w in engine.warnings do
					local known = false
					for _, prefix in expected do
						if string.sub(w, 1, #prefix) == prefix then
							known = true
						end
					end
					if not known then
						error("unexpected warning: " .. w)
					end
				end
				local economy = 0
				for _, event in engine.analytics do
					if event.kind == "LogEconomyEvent" then
						economy += 1
					end
				end
				expect(economy).toBeGreaterThan(5)
			end)

			t.it("saves and releases the session when the sitter leaves", function()
				coinsBeforeLeaving = lastView(engine, alice).coins
				engine:removePlayer(alice)
				engine:advance(10)
				local saved = nil
				for key, record in store.data do
					if string.find(tostring(key), tostring(aliceId), 1, true) then
						saved = record
					end
				end
				expect(saved).toBeTruthy()
				expect(saved.data.coins).toBe(coinsBeforeLeaving)
				expect(saved.meta.lockedBy).toBeNil()
				expect(#engine.errors).toBe(0)
			end)
		end)

		t.describe("second server (restart)", function()
			local engine = t.newEngine({ seed = 99, dataStore = store })
			engine:bootServer()
			local alice = engine:addPlayer("Alice", aliceId)

			t.it("restores the same progress", function()
				local view = lastView(engine, alice)
				expect(view).toBeTruthy()
				expect(view.coins).toBe(coinsBeforeLeaving)
				expect(view.upgrades.Sneakers).toBe(1)
				expect(alice.Character:FindFirstChildOfClass("Humanoid").WalkSpeed).toBe(17)
			end)

			t.it("two sitters share a shift and both get paid", function()
				local bob = engine:addPlayer("Bob", 777)
				local bots = { newBot(engine, alice), newBot(engine, bob) }
				engine:run(12 + 180 + 3, 0.2, function(dt)
					for _, b in bots do
						b.step(dt)
					end
				end)
				if #engine.errors > 0 then
					error(engine.errors[1])
				end
				local a = engine:lastSent(alice, "ShiftResults")
				local b = engine:lastSent(bob, "ShiftResults")
				expect(a).toBeTruthy()
				expect(b).toBeTruthy()
				expect(a.args[1].stars).toBe(b.args[1].stars) -- stars are shared
				expect(b.args[1].tasks).toBeGreaterThan(3)
			end)
		end)
	end)
end
