# Architecture

Monster Sitters is a Rojo project written in strict, typed Luau (`--!strict` in every module). Code lives in files under Git; Studio is only used to run, inspect and publish the place.

## 1. Tree

```
monster-sitters/
├─ default.project.json      Rojo mapping (below)
├─ src/
│  ├─ shared/  → ReplicatedStorage.Shared   (pure logic + config, required by server, client and tests)
│  │  ├─ Config/   Tuning, Species, Items, Upgrades, Products
│  │  ├─ Logic/    BabyBrain, Needs, Spawning, Economy, Journal, Daily,
│  │  │            SaveSchema, Receipts, Validate, RateLimiter, MovementCheck
│  │  ├─ Net/      Remotes (names and directions)
│  │  ├─ Util/     Rng, Signal, Table
│  │  └─ Visuals/  MonsterBuilder (procedural monster models)
│  ├─ server/  → ServerScriptService.Server
│  │  ├─ Main.server.luau        bootstrap
│  │  ├─ Services/  NetService, DataService, PlayerService, DaycareService,
│  │  │             ShopService, MonetizationService, AntiCheatService, Telemetry
│  │  ├─ Data/      SessionStore (locking), MockStore (in-memory)
│  │  └─ World/     WorldBuilder (builds the whole map from code)
│  └─ client/  → StarterPlayer.StarterPlayerScripts.Client
│     ├─ Main.client.luau        starts controllers
│     ├─ UI/Ui.luau              design tokens and widget constructors
│     └─ Controllers/  State, Toast, BabyRenderer, Menu, Hud, Fx, Guide, Input
├─ tests/    Lune test runner, fake engine, scripted bot, specs
├─ tools/    economy simulator, scene exporter, Blender pipeline, concept ranking
├─ assets/   generated FBX meshes and concept renders
└─ docs/     design, research, economy, security, testing and launch docs
```

**Rule:** anything that can be pure lives in `shared/Logic` and takes its inputs as arguments (time, random generator, tuning). Services are thin glue between Roblox APIs and that logic. This is what makes most of the game testable outside Roblox.

## 2. Server

`Main.server.luau` runs in a fixed order:

1. `NetService.init()` creates every remote before any client asks for one.
2. `WorldBuilder.build()` builds the daycare: room, stations with prompts, spawn, play area, decor (about 100 anchored parts).
3. Every service gets `init(services)` (dependency injection, which avoids require cycles), then `start()`. PlayerService starts before DataService so it never misses the first `Loaded` signal.

| Service | Owns |
|---|---|
| **NetService** | Remotes; rate limit → validation → `pcall` wrapper for every client request; `fire`, `fireAll`, `notify` |
| **DataService** | Load and save through SessionStore; migration and sanitising; `mutate(player, fn)` as the only way to change a save; debounced `DataSync` to the client; autosave and `BindToClose` |
| **PlayerService** | Characters, walk speed from upgrades, leaderstats, friend counts, the "held items" badge |
| **DaycareService** | The game: shift clock and phases, spawning, one `BabyBrain` per baby, prompts, deliveries, soothes, tantrum stomps and knockback, results and payouts, tutorial steps |
| **ShopService** | Upgrades, daily treat, settings, drop items |
| **MonetizationService** | `ProcessReceipt` (idempotent), game pass checks, purchase prompts, Party Treats |
| **AntiCheatService** | Movement sampling and correction |
| **Telemetry** | `AnalyticsService` funnel, economy and custom events (server only, skipped in Studio) |

### Baby model

Each baby is a `BabyBrain` record on the server. That's a small state machine: `Idle → Requesting → (Asleep | Playing | Tantrum) → Idle`, plus happiness, patience and the current item. The server replicates it as **one invisible, anchored, non‑colliding anchor part** per baby in `Workspace.Daycare.Babies`. The state lives in attributes: `BabyId`, `Species`, `Shiny`, `State`, `Need`, `Item`, `RequestStart`, `RequestDeadline`, `StateEndsAt` and `Happiness`. The anchor also carries the baby's ProximityPrompt.

The server moves anchors (wandering, facing the nearest sitter while asking). Clients build the actual monster model locally with `MonsterBuilder` and lerp it to the anchor. This means:

- The network carries one part and a few attributes per baby, not a 20‑part model.
- Animation (bobbing, shaking, expressions) is free on the server.
- Only the server's numbers matter for gameplay; the visuals can't be exploited.

### Shift flow

```
Intermission (12 s first, then 25 s) → Shift (180 s) → results sent, babies walk out, hands cleared → Intermission …
After 5 shifts: Day bonus, "Day complete" toast, shift counter resets
```

Baby count: `floor(players × (2 + 0.5 × (shiftInDay − 1)))`, clamped to 2–20. Arrivals are spaced 2.5 s apart.

## 3. Client

`Main.client.luau` starts the controllers in order, each inside `pcall` so one broken controller can't stop the rest:

| Controller | Does |
|---|---|
| **StateController** | Caches the `DataSync` view and held items; `serverNow()`; settings; upgrade levels |
| **ToastController** | Up to 4 toasts at once (info, hint, good, warn, rare, party) |
| **BabyRenderer** | Builds monsters for anchors; lerps; state animations; need bubble (icon plus patience bar, always on top); shortens the local soothe hold time from Gentle Hands |
| **HudController** | Phase and timer, happiness bar with star marks, coins, rank and XP, side buttons, held items, Drop button, hint card, results window |
| **MenuController** | One window with Shop, Journal (ViewportFrame monsters, silhouettes for unmet species) and Settings tabs |
| **FxController** | Floating numbers, bursts, stomp rings, camera shake (off with Reduce Motion), knockback, Supporter crown, sounds |
| **GuideController** | Tutorial: beam and highlight to the next target, hint text |
| **InputController** | Shortcuts (below) through `ContextActionService` |

UI is built from code with `Ui.luau` (colours, Fredoka One, rounded cards, 44 px minimum buttons). `Ui.attachScale` sets a `UIScale` from the screen size (0.62–1.3, ×1.15 on touch) so the same layout works on phones, tablets, PC and TV.

**Input:** gameplay actions are ProximityPrompts, which handle keyboard (E), touch (tap) and gamepad (X) natively. Shortcuts: Shop B / ButtonY, Journal J / DPad‑Up, Drop Q / DPad‑Down, close menu with ButtonB or the ✕ button.

## 4. Data

- DataStore `MonsterSitters_PlayerData_v1`, key `u_<UserId>`.
- Record: `{ data = SaveData, meta = { lockedBy, lockedAt, savedAt, saveCount } }`.
- `SaveData` version 2: coins, lifetime coins, XP, upgrades, Journal (bond, shiny, met per species), stats, daily streak, settings, cosmetics, receipt ledger, tutorial step and funnel bitmask.
- If DataStores are unavailable (e.g. Studio without API access), `MockStore` is used and a warning says nothing will persist.

Details and guarantees: [SECURITY.md](SECURITY.md) §6.

## 5. Networking budget

- Per baby: one anchored part, CFrame updates when it moves, about 8 attributes that change on state changes.
- Per sitter: one debounced `DataSync` table after save changes (at most every 0.2 s), plus small events (Notify, Celebrate, Knockback, ShiftResults).
- `Workspace.StreamingEnabled` is off: the map is small (about 100 parts, all anchored) and clients need every anchor to draw babies.

Not yet measured in a real server: actual bandwidth, server heartbeat time with 10 players and 20 babies, and client frame time on low‑end phones. See [TESTING.md](TESTING.md) §5.

## 6. Toolchain

| Tool | Version | Use |
|---|---|---|
| Rojo | 7.7.1 | Build `.rbxl`, sync into Studio (`rojo serve`) |
| Lune | 0.11.2 | Tests, economy simulator, scene export |
| StyLua | 2.7.0 | Formatting (`stylua.toml`) |
| Selene | 0.33.0 | Linting (`selene.toml`, custom `roblox_lite.yml` standard library) |
| Blender (`bpy`) | 5.3.1 | Meshes and concept renders from the game's own geometry |

Versions are pinned in `rokit.toml` for anyone using Rokit. There's no command‑line Luau type checker in this setup, so strict typing is checked only by Studio's Script Analysis (see [TESTING.md](TESTING.md)).

## 7. Asset pipeline

```
MonsterBuilder / WorldBuilder (Luau)
        │  lune run tools/export_scene.luau
        ▼
build/scene.json  (parts in Roblox coordinates, sRGB colours)
        │  python tools/blender/build_assets.py
        ▼
assets/meshes/*.fbx   (optional MeshPart versions of each monster)
assets/renders/*.png  (concept key art, icon, room thumbnail)
```

The game itself needs no uploaded assets: everything is built from primitives at runtime. The FBX files are for a later visual upgrade (MeshParts). They aren't uploaded, and doing so needs founder approval.
