# Roadmap

Each milestone has a **gate**: the next one starts only when the gate is met. Dates aren't set because the pace depends on the founder's time in Studio.

## M0: Headless prototype ✅ (this branch)

- One complete loop: needs → fetch → deliver → tantrum → soothe → shift results → upgrades → Journal, plus daily treat.
- Server‑authoritative services, validated and rate‑limited remotes, session‑locked versioned saves, idempotent receipts, movement checks, server analytics funnel.
- Procedural world and monsters; full client UI written.
- 100 headless tests including a fake‑engine server playtest; economy simulator; Blender asset pipeline.

**Gate passed:** tests, lint and build are green. **Not passed:** no in‑engine run yet.

## M1: First in‑engine build (needs Studio)

1. Open in Studio with Rojo; fix anything Script Analysis reports (RISK‑002).
2. Run the Studio checklist ([TESTING.md](TESTING.md) §5): UI on every device size, gamepad, sounds, knockback feel.
3. Tune feel: walk speed, prompt distances, bubble size, knockback strength, camera shake.
4. Show the friends bonus in the HUD (BUG‑003).
5. Record a 30‑second in‑engine clip and real screenshots for the store page.

**Gate:** the checklist passes, and 3–5 people (friends and family) play three shifts each without help and say they'd play again.

## M2: Private alpha (unlisted place)

1. A private test place with API Services on; verify saves, rejoin and two servers (RISK‑005).
2. Profile with 10 players: server heartbeat, bandwidth, phone frame rate.
3. Watch real sessions and fix the confusing moments. Read the funnel: where do people stop?
4. Founder decides: title, icon (from real captures, not concept renders), age questionnaire, prices.

**Gate:** funnel step 3 (first delivery) ≥ 80%; no S1/S2 bugs open; saves reliable over a week.

## M3: Soft launch (public, no paid ads)

1. Publish **only with founder approval**. Create the products only with founder approval.
2. Organic launch plan from [LAUNCH_STRATEGY.md](LAUNCH_STRATEGY.md).
3. Weekly: read D1/D7, session length, funnel, economy sources and sinks; retune with the simulator.

**Gate:** D1 ≥ 15% and average session ≥ 12 min for two weeks. If not, fix the loop before adding content.

## M4: Content updates (each one adds a mechanic, not just a skin)

| Update | New mechanic | Notes |
|---|---|---|
| Cosmetics and hats | Long‑term coin sink; Supporter crown | Fixes RISK‑006 (upgrades max out fast) |
| Emotes and help pings | "Help!" ping on a tantrum | Better co‑op with strangers, no chat needed |
| Room 2: Splash Room | Wet floor sliding, water babies | Unlocked by rank |
| Royal Baby VIP guest | Picky multi‑step requests | A shift‑long goal |
| Seasonal party | Event decorations, limited *earnable* hats | Never sold with a countdown |
| Daycare decorating | Server votes on a room theme | Social sink |

## Later, if the data supports it

- Private server pricing and a "Sitter Club" group.
- Sitter roles (feeder, soother) with small, fair perks.
- Fly and noclip detection, if exploit reports appear.
- Localisation of UI text (most strings are in the client controllers today; move them to a table first).

## Won't do

- Paid random items, paid luck, paid power, selling coins at launch.
- Energy timers, streak loss that takes things away, countdown sales, pressure pop‑ups.
- Copying another game's characters, maps or assets.
- Paid advertising without founder approval.
