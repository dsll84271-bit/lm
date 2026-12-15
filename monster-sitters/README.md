# Monster Sitters

*Babysit giant baby monsters with friends before the tantrums start!*

An original co‑op Roblox game. Baby monsters show what they need in big bubbles. Sitters grab the right snack, toy, blanket or bath from the stations and deliver it before patience runs out. Ignore a baby too long and it throws a room‑shaking tantrum that knocks everyone over; sitters soothe it together. Happy babies earn stars, coins, upgrades and bonds in the Monster Journal, where rare shiny babies are found by playing, never bought.

![Concept lineup](assets/renders/lineup.png)
*Concept render made in Blender from the game's own procedural monster geometry. Not an in‑engine screenshot.*

## Status

**Prototype 0.1.0, not published.** The complete core loop is written in typed Luau and passes 100 headless tests, including a playtest that boots the real server scripts on a fake engine. **First Studio run (15 Dec 2026):** the game starts, and the HUD, guide beam, hints, stations and babies appear. The full Studio checklist in [docs/TESTING.md](docs/TESTING.md) §5 hasn't been done yet.

## Quick start (founder's machine)

1. Install [Rokit](https://github.com/rojo-rbx/rokit), then run `rokit install` in this folder (it installs Rojo, Lune, StyLua and Selene at the pinned versions).
2. Install the Rojo plugin in Roblox Studio.
3. Run `rojo serve`, open a new Baseplate in Studio and click **Connect** in the Rojo plugin. Or build a place file with `rojo build -o MonsterSitters.rbxl` and double-click it to open it in Studio (no plugin needed).
4. Press **Play**. Without API access, the Output says saves are in memory only. That's expected.
5. Work through the checklist in [docs/TESTING.md](docs/TESTING.md) §5.

## Commands

```bash
lune run tests/run.luau                     # 100 tests (builds the place first)
stylua --check src tests tools/*.luau && selene src
lune run tools/simulate_economy.luau 12 3   # balance simulation
lune run tools/export_scene.luau && python tools/blender/build_assets.py   # meshes and renders (needs bpy)
```

## Documents

| Doc | What's in it |
|---|---|
| [docs/MARKET_RESEARCH.md](docs/MARKET_RESEARCH.md) | 55 experiences, platform data, discovery rules, policy; verified vs estimated |
| [docs/CONCEPT_RANKING.md](docs/CONCEPT_RANKING.md) | 24 concepts, scoring framework, why this one |
| [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md) | The game: loop, species, onboarding, progression, controls |
| [docs/ECONOMY.md](docs/ECONOMY.md) | Sources, sinks, formulas, simulated pacing |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Code layout, services, data, networking, asset pipeline |
| [docs/SECURITY.md](docs/SECURITY.md) | Server authority, validation, rate limits, anti‑cheat, saves, purchases |
| [docs/TESTING.md](docs/TESTING.md) | What's tested, what isn't, Studio checklist, metrics |
| [docs/BUG_REGISTER.md](docs/BUG_REGISTER.md) | Open risks and fixed bugs |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Milestones and gates |
| [docs/LAUNCH_STRATEGY.md](docs/LAUNCH_STRATEGY.md) | £0 organic launch plan, monetisation, founder decisions |
| [docs/ASSET_LICENCES.md](docs/ASSET_LICENCES.md) | Where every asset comes from |
| [CHANGELOG.md](CHANGELOG.md) | What changed |
| [CLAUDE.md](CLAUDE.md) | Working guide for AI and human developers |

## Principles

Original IP only. Server decides everything. No paid random items, paid luck or paid power. £0 spent. Nothing is published, sold or advertised without the founder's approval.
