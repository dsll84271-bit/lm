return function(t)
	local SaveSchema = t.require("ReplicatedStorage.Shared.Logic.SaveSchema")
	local SessionStore = t.requireInstance(t.game.ServerScriptService.Server.Data.SessionStore)
	local MockStore = t.requireInstance(t.game.ServerScriptService.Server.Data.MockStore)
	local Tuning = t.require("ReplicatedStorage.Shared.Config.Tuning")
	local expect = t.expect

	t.describe("SaveSchema", function()
		t.it("new players get valid defaults at the current version", function()
			local r = SaveSchema.migrate(nil, 1000)
			expect(r.ok).toBe(true)
			expect(r.fromVersion).toBe(0)
			expect(r.data.version).toBe(SaveSchema.VERSION)
			expect(r.data.coins).toBe(0)
			expect(r.data.upgrades.Sneakers).toBe(0)
			expect(r.data.firstJoin).toBe(1000)
		end)

		t.it("migrates v1 saves without losing progress", function()
			local v1 = {
				version = 1,
				coins = 321,
				xp = 900,
				upgrades = { Sneakers = 3, Charm = 2 },
				bonds = { Blub = 12, Pebble = 0 },
				tutorialDone = true,
			}
			local r = SaveSchema.migrate(v1, 5)
			expect(r.ok).toBe(true)
			expect(r.fromVersion).toBe(1)
			local d = r.data
			expect(d.coins).toBe(321)
			expect(d.xp).toBe(900)
			expect(d.upgrades.Sneakers).toBe(3)
			expect(d.upgrades.Charm).toBe(2)
			expect(d.journal.Blub.bond).toBe(12)
			expect(d.journal.Blub.met).toBe(1)
			expect(d.journal.Pebble.met).toBe(0)
			expect(d.tutorial.step).toBe(SaveSchema.MAX_TUTORIAL_STEP)
			expect(d.bonds).toBeNil() -- old field removed
			expect(d.tutorialDone).toBeNil()
		end)

		t.it("treats version-less tables as v1", function()
			local r = SaveSchema.migrate({ coins = 7 }, 1)
			expect(r.ok).toBe(true)
			expect(r.data.coins).toBe(7)
		end)

		t.it("migrating current data is a no-op (idempotent)", function()
			local first = SaveSchema.migrate(nil, 1).data
			first.coins = 55
			first.journal.Zap = { bond = 3, shiny = 1, met = 4 }
			local second = SaveSchema.migrate(first, 2).data
			expect(second).toEqual(first)
		end)

		t.it("refuses data from a newer version instead of overwriting it", function()
			local r = SaveSchema.migrate({ version = SaveSchema.VERSION + 1, coins = 9 }, 1)
			expect(r.ok).toBe(false)
		end)

		t.it("refuses non-table saves", function()
			expect(SaveSchema.migrate("hello", 1).ok).toBe(false)
		end)

		t.it("sanitize repairs corrupt and hostile values", function()
			local d = SaveSchema.defaults(1)
			d.coins = 0 / 0 -- NaN
			d.xp = -50
			d.upgrades.Sneakers = 999
			d.upgrades.GodMode = 1
			d.journal.NotASpecies = { bond = 5 }
			d.journal.Blub = { bond = math.huge, shiny = "x", met = 2.7 }
			d.settings.showGuide = "yes"
			d.purchases = {}
			for i = 1, 150 do
				table.insert(d.purchases, { id = "p" .. i, t = i })
			end
			table.insert(d.purchases, "garbage")
			local fixes = SaveSchema.sanitize(d, 1)
			expect(fixes).toBeGreaterThan(5)
			expect(d.coins).toBe(0)
			expect(d.xp).toBe(0)
			expect(d.upgrades.Sneakers).toBe(8)
			expect(d.upgrades.GodMode).toBeNil()
			expect(d.journal.NotASpecies).toBeNil()
			expect(d.journal.Blub.bond).toBe(0)
			expect(d.journal.Blub.shiny).toBe(0)
			expect(d.journal.Blub.met).toBe(2)
			expect(d.settings.showGuide).toBe(true)
			expect(#d.purchases).toBe(Tuning.Data.MaxReceiptLedger)
			expect(d.purchases[#d.purchases].id).toBe("p150") -- newest kept
		end)

		t.it("client view omits the receipt ledger and funnel bookkeeping", function()
			local d = SaveSchema.defaults(1)
			table.insert(d.purchases, { id = "secret", t = 1 })
			local view = SaveSchema.toClientView(d)
			expect(view.purchases).toBeNil()
			expect(view.tutorial.funnelLogged).toBeNil()
			view.coins = 999999
			expect(d.coins).toBe(0) -- view is a copy
		end)
	end)

	t.describe("SessionStore", function()
		local function make(store, jobId, clock)
			return SessionStore.new({
				store = store,
				jobId = jobId,
				now = function()
					return clock.t
				end,
				wait = function(s)
					clock.t += s
				end,
				lockTimeout = 1800,
				loadRetries = 3,
				retryWait = 5,
			})
		end

		t.it("loads a new key, takes the lock and round-trips data", function()
			local store, clock = MockStore.new(), { t = 100 }
			local a = make(store, "A", clock)
			local r = a:load("u_1")
			expect(r.ok).toBe(true)
			expect(r.data).toBeNil()
			expect(store.records.u_1.meta.lockedBy).toBe("A")
			expect(a:save("u_1", { coins = 5 }, false).ok).toBe(true)
			expect(a:save("u_1", { coins = 6 }, true).ok).toBe(true)
			expect(store.records.u_1.meta.lockedBy).toBeNil()
			expect(store.records.u_1.data.coins).toBe(6)
		end)

		t.it("a second server cannot steal a fresh lock until its final retry", function()
			local store, clock = MockStore.new(), { t = 100 }
			local a = make(store, "A", clock)
			a:load("u_2")
			a:save("u_2", { coins = 10 }, false)
			local b = make(store, "B", clock)
			local r = b:load("u_2")
			-- B waited (retries) and finally forced the takeover.
			expect(r.ok).toBe(true)
			expect(r.stoleLock).toBe(true)
			expect(r.data.coins).toBe(10)
			expect(clock.t).toBeGreaterThanOrEqual(110)
			-- A has lost the lock and must not overwrite B's session.
			local late = a:save("u_2", { coins = 99999 }, false)
			expect(late.ok).toBe(false)
			expect(late.err).toBe("lockLost")
			expect(store.records.u_2.data.coins).toBe(10)
		end)

		t.it("a released lock is picked up immediately by the next server", function()
			local store, clock = MockStore.new(), { t = 100 }
			local a = make(store, "A", clock)
			a:load("u_3")
			a:save("u_3", { coins = 1 }, true)
			local b = make(store, "B", clock)
			local r = b:load("u_3")
			expect(r.ok).toBe(true)
			expect(r.stoleLock).toBe(false)
			expect(clock.t).toBe(100) -- no waiting
		end)

		t.it("a stale lock (crashed server) is taken over without waiting", function()
			local store, clock = MockStore.new(), { t = 100 }
			make(store, "Crashed", clock):load("u_4")
			clock.t += 4000
			local b = make(store, "B", clock)
			local before = clock.t
			local r = b:load("u_4")
			expect(r.ok).toBe(true)
			expect(r.stoleLock).toBe(true)
			expect(clock.t).toBe(before)
		end)

		t.it("retries transient store errors", function()
			local store, clock = MockStore.new(), { t = 100 }
			store.failNext = 2
			local a = make(store, "A", clock)
			local r = a:load("u_5")
			expect(r.ok).toBe(true)
			expect(store.calls).toBe(3)
		end)

		t.it("reports failure after persistent store errors (no silent defaults)", function()
			local store, clock = MockStore.new(), { t = 100 }
			store.failNext = 100
			local a = make(store, "A", clock)
			local r = a:load("u_6")
			expect(r.ok).toBe(false)
		end)

		t.it("save without ever loading fails (no lock)", function()
			local store, clock = MockStore.new(), { t = 1 }
			local a = make(store, "A", clock)
			expect(a:save("u_7", { coins = 1 }, false).ok).toBe(false)
		end)

		t.it("corrupt records are reported, not overwritten", function()
			local store, clock = MockStore.new(), { t = 1 }
			store.records.u_8 = "not a table"
			local a = make(store, "A", clock)
			local r = a:load("u_8")
			expect(r.ok).toBe(false)
			expect(store.records.u_8).toBe("not a table")
		end)
	end)
end
