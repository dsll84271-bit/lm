# Testing

> **The honest summary:** the game logic and the real server scripts are tested headlessly, outside Roblox, with Lune and a fake engine. **Studio has only been tried once:** on 15 Dec 2026 the founder opened the built place and pressed Play. One screenshot showed the game starting with the HUD, shift timer, Monster of the Day, guide beam, hint, stations and babies. It also showed one bug: the 🪙 coin emoji drew as nothing (BUG‑008, fixed). The rest of the Studio checklist in §5 hasn't been done, and nothing should be published before it passes. This development environment has no Studio of its own.

## 1. How to run

From `monster-sitters/` with the tools on your `PATH` (see [CLAUDE.md](../CLAUDE.md)):

```bash
stylua --check src tests tools/*.luau   # formatting
selene src                              # lint (custom roblox_lite std)
rojo build -o build/MonsterSitters.rbxl # the place file builds
lune run tests/run.luau                 # all tests (builds build/test.rbxl first)
lune run tests/run.luau playtest        # only tests whose names contain "playtest"
lune run tools/simulate_economy.luau 12 3   # balance simulation → docs/sim/economy_sim.md
```

**Latest results (2026‑12‑15):** 100 passed, 0 failed. StyLua clean. Selene: 0 errors, 0 warnings. Rojo build OK.

## 2. What the tests cover

The runner builds the place with Rojo, loads it with Lune's `roblox` library and runs each module **as built into the place file**. Tests run the shipping code, not copies.

| Spec | Tests | Covers |
|---|---|---|
| `babybrain.spec` | 11 | Requests, species food, delivery, happiness drain, no double reward, tantrums, soothing, sleep, need variety, bounds |
| `data.spec` | 16 | Save schema defaults, v1→v2 migration, refusing newer versions, sanitising hostile data, client view; SessionStore locks, stale lock takeover, retries, failure reporting, corrupt records |
| `economy.spec` | 10 | Upgrade costs, delivery coins, friend cap, multipliers, stars, AFK payout of 0, rank maths, upgrade bounds, first‑upgrade promise |
| `progression.spec` | 8 | Daily streak, double claims, missed days, clock rollback, Journal levels |
| `security.spec` | 15 | Validators (types, NaN, infinity, strings, extra args), rate limiter (10,000‑request spam), movement checks (walking, falls, teleports, speed hacks, knockback grace, strike expiry), receipt ledger |
| `spawning.spec` | 9 | Baby count formula, species unlocks, rarity rates over 10,000 rolls, featured species, bond multipliers, Glimmer needs, patience decay |
| `visuals.spec` | 9 | MonsterBuilder builds every species (normal and shiny) as light, non‑colliding, welded models with the face at the front; moods; UI helpers; 44 px touch targets; only older emoji that Roblox draws |
| `world.spec` | 5 | Every item has a station with a prompt; layout inside the walls; all parts anchored; part budget |
| `server_playtest.spec` | 17 | See §3 |

## 3. The headless server playtest

`tests/lib/engine.luau` is a small **fake Roblox engine** for Lune. It provides virtual time (`task.wait`, `task.delay`, `os.clock`), Players, characters, events, RemoteEvents and RemoteFunctions, ProximityPrompt triggers, an in‑memory DataStore, MarketplaceService and AnalyticsService. It boots the **real** `Main.server.luau` and all services unchanged. `tests/lib/bot.luau` is a scripted sitter that walks at its Humanoid's speed, fetches items, delivers and soothes.

The playtest checks, with virtual time:
- The server boots with no errors; a new sitter loads, syncs and gets leaderstats.
- A full 3‑minute shift: babies arrive, the bot serves them (>5 pickups, >5 deliveries), results are paid, and coins shown equal coins saved.
- Funnel steps 1–4 are logged once each.
- Babies leave between shifts.
- Upgrades: bought only with enough coins, at the server's price; WalkSpeed changes.
- Malformed remote arguments, spam and out‑of‑reach prompts are rejected.
- The daily treat can be claimed once.
- The anti‑cheat pulls back a teleport.
- A requesting baby turns to face the nearest sitter.
- A developer product is granted exactly once per receipt; unknown products aren't granted.
- Only expected warnings appear in the log.
- The session is saved and released on leave; **a second server restores the same progress**; two sitters share a shift and both get paid.

**Two real bugs** were found this way and fixed: see [BUG_REGISTER.md](BUG_REGISTER.md) BUG‑001 and BUG‑002.

### Limits of the fake engine

It isn't Roblox. It doesn't simulate physics, collisions, Humanoid movement, replication, network latency, real DataStore limits and throttling, or rendering. Characters move only when a test moves them. A test passing here means **the server logic is right given the engine behaves as modelled**. It doesn't prove the game works in Roblox.

## 4. Not tested

| Area | Why | How to test |
|---|---|---|
| Client UI, HUD, menus, toasts, guide, effects | No Studio or screen here | Studio checklist §5 |
| Real physics: knockback, falling, walking around babies | Fake engine has no physics | Studio play test |
| Type checking (`--!strict`) | No command‑line Luau type checker in this environment | Studio Script Analysis must show 0 errors |
| Engine sound paths (`rbxasset://sounds/…` in FxController) | Can't check engine content here | Listen in Studio; replace any that fail |
| Fonts (`FredokaOne`, `GothamMedium`) render as expected | No rendering | Studio |
| Real DataStores, `MessagingService`, purchases | Need a published place and founder approval | Private test place with API access |
| Performance: server heartbeat, bandwidth, phone frame rate | Needs real servers and devices | MicroProfiler, Developer Console, a low‑end phone |
| Real players: fun, clarity, difficulty | Nobody has played it | Friends‑and‑family playtest, then a soft launch |

## 5. Studio checklist (before any publish)

Run in Roblox Studio with `rojo serve` and the Rojo plugin, or open `build/MonsterSitters.rbxl`.

**Setup**
- [ ] Script Analysis shows no errors or warnings in strict mode.
- [ ] Output shows `[MonsterSitters] server ready` and no errors at start.

**Solo play (Play button)**
- [ ] The welcome hint shows; the guide beam points at a baby, then at the right station.
- [ ] Take an item at a station, give it to the baby: hearts, coins and the first‑delivery hint.
- [ ] Let a request run out: tantrum, red shaking baby, stomp rings, knockback, items dropped.
- [ ] Hold Soothe: the tantrum ends faster.
- [ ] The shift ends: results window with stars and coins; babies walk out.
- [ ] Shop: buy Zoomies Sneakers; walk speed rises. Upgrades you can't afford are greyed out; MAX shows at the top level.
- [ ] Journal: met species show as models; unmet species show as silhouettes.
- [ ] Settings: Reduce Motion stops camera shake and baby shaking.
- [ ] Shortcuts: B, J, Q on keyboard; Y, DPad‑Up, DPad‑Down, B on a gamepad.
- [ ] Sounds play (or replace the `rbxasset://` paths).

**Devices (Device Emulator)**
- [ ] Small phone (e.g. iPhone SE), large phone, tablet, 1080p and 4K: nothing overlaps or runs off screen; buttons are easy to tap.
- [ ] Gamepad: every prompt and menu can be used without a mouse.

**Multiplayer (Test → Clients and Servers → 2–4 players)**
- [ ] Every client sees the same babies in the same states.
- [ ] Two sitters can soothe one tantrum together.
- [ ] Both sitters get results and the same stars.
- [ ] Real Roblox friends get the friends coin bonus (needs real accounts; there's no on‑screen indicator for it yet).

**Data (test place with API Services on)**
- [ ] Coins and upgrades survive leaving and rejoining.
- [ ] Joining a second server quickly doesn't duplicate or lose progress.

**Performance**
- [ ] Server heartbeat stays stable with 10 players and 20 babies (MicroProfiler).
- [ ] 60 FPS on a mid‑range phone; no big spikes when babies spawn.

## 6. Metrics to collect after launch

The server logs these through `AnalyticsService` (`src/server/Services/Telemetry.luau`).

| Metric | Event | Early target (hypothesis) |
|---|---|---|
| Onboarding funnel | Steps 1 Joined → 2 First pickup → 3 First delivery → 4 First shift → 5 First upgrade → 6 First Day | ≥80% reach step 3; ≥50% reach step 4 |
| Economy sources and sinks | Economy events on every coin change | No source over 60% of coins; spending keeps up with earning |
| Shift quality | Custom event `ShiftStars` | Average 2 to 2.5 stars on shifts 1–3 |
| Retention | Roblox Analytics D1, D7, D30 | D1 ≥ 15%, D7 ≥ 5% (genre medians are unknown; adjust after data) |
| Session length | Roblox Analytics | ≥ 12 minutes (four shifts) |

These targets are guesses. Change them after the first week of real data.
