# CLAUDE.md: working on Monster Sitters

Guide for AI assistants and developers. Read [README.md](README.md) first, then the doc for the area you're changing.

## Non‑negotiables (from the founder's brief)

- £0 budget. **Never spend money, publish, create products, post publicly or contact anyone without founder approval.**
- Original IP only. No copied games, characters, maps or assets.
- No paid random items, paid luck, paid power or pressure monetisation.
- **The server decides** coins, XP, prices, rewards, purchases and progress. Never trust client‑reported values.
- **Never claim something works unless it was tested,** and say *how* (headless test, simulation or Studio). Don't fabricate research numbers or test results.

## Commands

Run from `monster-sitters/`.

```bash
export PATH=$HOME/.cargo/bin:$PATH          # cloud container: tools built from crates.io live here
lune run tests/run.luau                     # all tests; optional name filter: lune run tests/run.luau playtest
stylua src tests tools/*.luau               # format (CI‑style check: stylua --check …)
selene src                                  # lint; must be 0 errors and 0 warnings
rojo build -o build/MonsterSitters.rbxl     # place file
lune run tools/simulate_economy.luau 12 3   # regenerates docs/sim/economy_sim.md
lune run tools/simulate_economy.luau 4 2 Baby.WaitDrainPerSecond=1.1   # try a value without saving the report
lune run tools/export_scene.luau            # monster and world geometry → build/scene.json
python tools/blender/build_assets.py [--quick]   # FBX + renders; needs `pip install bpy` (Python 3.13)
```

**Before every commit:** format, lint (0 warnings), tests all pass. Update [CHANGELOG.md](CHANGELOG.md) and any doc whose facts changed. Add a row to [docs/BUG_REGISTER.md](docs/BUG_REGISTER.md) for any bug found.

## Layout and rules

- `src/shared/Logic/*`: pure functions and small state machines. Inputs (time, random generator, tuning) are passed in. **Put new rules here and unit test them.**
- `src/shared/Config/*`: all numbers. Gameplay numbers go in `Tuning.luau`, never inline in services.
- `src/server/Services/*`: glue between Roblox and Logic. Every save change goes through `DataService.mutate`. Every client request goes through `NetService.on` / `NetService.onInvoke` with validators for **every** argument.
- `src/client/*`: display and input only. The client may predict visuals but never decides an outcome.
- Every module starts with `--!strict`. Keep types explicit at module boundaries.
- New remote: add it to `src/shared/Net/Remotes.luau`, give it a rate limit in `Tuning.RateLimits` if the default doesn't fit, validate every argument, and add a rejection case to the playtest.
- New save field: bump `SaveSchema.VERSION`, add a forward migration, extend `sanitize()`, and add a migration test. Never edit an old migration.
- New paid item: needs founder approval, must be cosmetic or a social gift, and its grant must be safe under receipt retries (see `MonetizationService`).

## Testing notes

- `tests/run.luau` builds the place with Rojo and runs modules **from the built place**, so tests exercise shipping code.
- `tests/lib/engine.luau` is a fake engine (virtual time, players, remotes, prompts, DataStore, Marketplace). It isn't Roblox: no physics, replication or rendering. Use it for server logic; use Studio for feel and UI.
- Lune quirks: engine‑reflected properties (`Position`, `UserId`, `Character`, `JobId`, `Health`…) can't be overridden, only set. Use `part.CFrame.Position`, not `part.Position`, for anything the server moved. Relative requires need `./` or `../`. `roblox.implementProperty` can only register a property once per process, so shims are registered once in `engine.luau`.
- The fake engine's signal tables use **strong keys**. Weak keys lost handlers to garbage collection.

## Environment notes (cloud container)

- No Roblox Studio, no Studio MCP and no attached machine. Roblox websites and GitHub release downloads are blocked; crates.io, PyPI and npm work. So tools were built with `cargo install` and Rokit can't be used here.
- `selene generate-roblox-std` needs the network, so `roblox_lite.yml` is a hand‑written standard library. Add globals there if Selene reports them as undefined.
- Blender: `pip install bpy`. Only Cycles on CPU works headless (no GPU, no EEVEE). A full render takes about 3 minutes; `--quick` takes about 40 s.
- There's no command‑line Luau type checker here. Strict type errors only show in Studio's Script Analysis.

## Status at a glance

See [docs/TESTING.md](docs/TESTING.md) for exact test coverage and the Studio checklist. Open risks are in [docs/BUG_REGISTER.md](docs/BUG_REGISTER.md); the next milestone is M1 in [docs/ROADMAP.md](docs/ROADMAP.md).
