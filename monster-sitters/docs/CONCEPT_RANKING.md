# Concept Generation & Ranking

**Date:** 14 Dec 2026 · **Inputs:** [MARKET_RESEARCH.md](MARKET_RESEARCH.md) · **Calculator:** `python3 tools/rank_concepts.py` (reproduces every table below)

## Framework

Seven criteria, each scored 1–10:

| Criterion | Baseline weight | What a 10 means |
|---|---|---|
| Market demand | 20% | Clear evidence that Roblox players flock to this loop or theme now |
| Originality | 15% | No direct Roblox competitor found; distinct identity that's hard to clone in days |
| Replayability | 15% | Sessions differ meaningfully; skill expression; systemic variety |
| Development feasibility | 15% | Buildable by a tiny team, mostly in code, at £0, without custom physics or big art budgets |
| Player retention | 15% | Built‑in Day‑1 / Day‑7 / Day‑28 reasons to return (matches Roblox's 28‑day discovery signals) |
| Commercial potential | 10% | Ethical revenue paths: cosmetics, private servers, social purchases |
| Organic growth | 10% | Clip‑worthy moments plus intentional co‑play (the discovery signal) |

**Honesty note:** the scores are studio judgement informed by the research, not measured data. The chosen concept was scored by the same team that proposed it, so there's an optimism risk. To check for that, the ranking is recomputed under three alternative weightings; the winner held under all of them. The real test is playtest retention data (see [TESTING.md](TESTING.md) §Playtest protocol).

## The 24 concepts

| # | Concept | One‑line pitch | Closest Roblox competitor found |
|---|---|---|---|
| 1 | **Monster Sitters** | Co‑op daycare for giant baby monsters: meet their needs before tantrums wreck the room; befriend and collect every species | None direct (Animal Daycare is horror babysitting; Monster Life Adventure is a solo pet) |
| 2 | Star catching | Catch falling stars, bank them, co‑op binary stars | **Starfall** (Darkcrest), Star Catchers. *Rejected on originality* |
| 3 | Low Tide Rescue | Carry stranded sea critters back to the sea before they dry out | **Surf And Rescue**, Animal Rescue Island |
| 4 | Wildfire Rangers | Co‑op firefighting with spreading fire | **FIRESTORM 2** |
| 5 | Haunted Removals | Co‑op movers emptying haunted houses while ghosts interfere | Ghost‑hunt games (different verb) |
| 6 | Skyline Salvage | Crew a shared airship, salvage floating wrecks | Small airship games |
| 7 | Deep Dive Co. | Co‑op submarine extraction roguelite | Pressure, Lethal‑likes |
| 8 | Spellbrew Duels | Ranked 1v1 elemental combo duels | RIVALS, battlegrounds wave |
| 9 | Tether Climb | Pairs tethered by rope climb an obby | Chained Together clones |
| 10 | Pocket Planet | Idle terraforming of a tiny planet | Grow a Garden‑likes |
| 11 | Glider League | Wingsuit racing with ghost replays | Few |
| 12 | Mimic Market | Social deduction: some shop items are mimics | MM2‑likes |
| 13 | Volcano Escape Club | Rising‑lava co‑op climb | Floor‑is‑lava games |
| 14 | Snow Fort Siege | Team fort building plus snowball war | Seasonal games |
| 15 | Lighthouse Keepers | Co‑op night defence of a lighthouse flame | 99 Nights‑likes |
| 16 | Critter Couriers | Deliver fragile critters through chaotic maps | Delivery sims |
| 17 | Dungeon Diner | Cook for monster customers | Cook Burgers, restaurant tycoons |
| 18 | Storm Chasers | Co‑op tornado science | **Twisted** |
| 19 | Rhythm Run | Beat‑synced obby | Funky Friday‑likes |
| 20 | Bounce Brawl | Knockback arena | Slap Battles, Ability Wars |
| 21 | Kite Kingdom | Kite flying and collecting | Few |
| 22 | Echo Heist | Co‑op heist where your past runs replay as ghosts | Jailbreak/Notoriety (no time loop) |
| 23 | Garden Golems | Grow plant golems, then battle them | Grow a Garden plus battlers |
| 24 | Museum Night Shift | Co‑op night‑guard horror | Many FNAF‑likes |

## Scores

## Weighting: baseline  {'demand': 20, 'originality': 15, 'replay': 15, 'feasibility': 15, 'retention': 15, 'commercial': 10, 'growth': 10}
| Rank | Concept | Demand | Originality | Replay | Feasibility | Retention | Commercial | Growth | Weighted |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Monster Sitters (co-op monster daycare + collection) | 7 | 9 | 8 | 8 | 8 | 7 | 8 | **7.85** |
| 2 | Spellbrew Duels (ranked elemental duels) | 8 | 5 | 8 | 5 | 7 | 8 | 6 | **6.75** |
| 3 | Haunted Removals (co-op movers in haunted houses) | 7 | 8 | 7 | 4 | 6 | 6 | 9 | **6.65** |
| 4 | Deep Dive Co. (co-op sub extraction roguelite) | 7 | 5 | 9 | 4 | 7 | 6 | 8 | **6.55** |
| 5 | Garden Golems (grow and battle plant golems) | 7 | 6 | 7 | 5 | 7 | 7 | 6 | **6.45** |
| 6 | Mimic Market (social deduction shop) | 6 | 7 | 7 | 6 | 6 | 5 | 8 | **6.40** |
| 7 | Low Tide Rescue (sea-critter rescue) | 7 | 4 | 6 | 8 | 7 | 6 | 6 | **6.35** |
| 8 | Lighthouse Keepers (co-op night defence) | 8 | 4 | 7 | 5 | 7 | 6 | 7 | **6.35** |
| 9 | Echo Heist (time-loop co-op heist) | 6 | 9 | 8 | 2 | 6 | 6 | 8 | **6.35** |
| 10 | Skyline Salvage (airship crew co-op) | 6 | 7 | 8 | 3 | 7 | 6 | 7 | **6.25** |
| 11 | Pocket Planet (idle terraforming) | 7 | 6 | 6 | 7 | 6 | 7 | 4 | **6.25** |
| 12 | Star catching co-op (rejected: Starfall exists) | 7 | 2 | 6 | 9 | 7 | 6 | 6 | **6.20** |
| 13 | Critter Couriers (fragile delivery co-op) | 6 | 7 | 6 | 5 | 5 | 5 | 8 | **5.95** |
| 14 | Bounce Brawl (knockback arena) | 7 | 3 | 6 | 7 | 5 | 6 | 7 | **5.85** |
| 15 | Museum Night Shift (co-op guard horror) | 7 | 3 | 6 | 6 | 6 | 5 | 7 | **5.75** |
| 16 | Glider League (wingsuit racing + ghosts) | 5 | 7 | 6 | 6 | 5 | 5 | 6 | **5.70** |
| 17 | Dungeon Diner (cook for monsters) | 5 | 6 | 7 | 6 | 5 | 5 | 6 | **5.70** |
| 18 | Wildfire Rangers (co-op firefighting) | 5 | 4 | 7 | 6 | 6 | 5 | 7 | **5.65** |
| 19 | Kite Kingdom (kite collection sim) | 4 | 8 | 5 | 7 | 5 | 5 | 4 | **5.45** |
| 20 | Snow Fort Siege (fort build + snowballs) | 5 | 5 | 6 | 7 | 4 | 5 | 6 | **5.40** |
| 21 | Rhythm Run (beat-synced obby) | 5 | 6 | 6 | 5 | 5 | 5 | 6 | **5.40** |
| 22 | Storm Chasers (co-op tornado science) | 5 | 3 | 7 | 4 | 6 | 5 | 7 | **5.20** |
| 23 | Tether Climb (tethered-pair obby) | 6 | 2 | 5 | 7 | 5 | 4 | 7 | **5.15** |
| 24 | Volcano Escape Club (rising lava co-op) | 5 | 3 | 5 | 8 | 4 | 4 | 6 | **5.00** |

## Weighting: demand-heavy  {'demand': 35, 'originality': 5, 'replay': 15, 'feasibility': 10, 'retention': 15, 'commercial': 10, 'growth': 10}
| Rank | Concept | Demand | Originality | Replay | Feasibility | Retention | Commercial | Growth | Weighted |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Monster Sitters (co-op monster daycare + collection) | 7 | 9 | 8 | 8 | 8 | 7 | 8 | **7.60** |
| 2 | Spellbrew Duels (ranked elemental duels) | 8 | 5 | 8 | 5 | 7 | 8 | 6 | **7.20** |
| 3 | Deep Dive Co. (co-op sub extraction roguelite) | 7 | 5 | 9 | 4 | 7 | 6 | 8 | **6.90** |
| 4 | Lighthouse Keepers (co-op night defence) | 8 | 4 | 7 | 5 | 7 | 6 | 7 | **6.90** |
| 5 | Haunted Removals (co-op movers in haunted houses) | 7 | 8 | 7 | 4 | 6 | 6 | 9 | **6.70** |
| 6 | Garden Golems (grow and battle plant golems) | 7 | 6 | 7 | 5 | 7 | 7 | 6 | **6.65** |
| 7 | Star catching co-op (rejected: Starfall exists) | 7 | 2 | 6 | 9 | 7 | 6 | 6 | **6.60** |
| 8 | Low Tide Rescue (sea-critter rescue) | 7 | 4 | 6 | 8 | 7 | 6 | 6 | **6.60** |
| 9 | Pocket Planet (idle terraforming) | 7 | 6 | 6 | 7 | 6 | 7 | 4 | **6.35** |
| 10 | Skyline Salvage (airship crew co-op) | 6 | 7 | 8 | 3 | 7 | 6 | 7 | **6.30** |
| 11 | Mimic Market (social deduction shop) | 6 | 7 | 7 | 6 | 6 | 5 | 8 | **6.30** |
| 12 | Bounce Brawl (knockback arena) | 7 | 3 | 6 | 7 | 5 | 6 | 7 | **6.25** |
| 13 | Echo Heist (time-loop co-op heist) | 6 | 9 | 8 | 2 | 6 | 6 | 8 | **6.25** |
| 14 | Museum Night Shift (co-op guard horror) | 7 | 3 | 6 | 6 | 6 | 5 | 7 | **6.20** |
| 15 | Critter Couriers (fragile delivery co-op) | 6 | 7 | 6 | 5 | 5 | 5 | 8 | **5.90** |
| 16 | Wildfire Rangers (co-op firefighting) | 5 | 4 | 7 | 6 | 6 | 5 | 7 | **5.70** |
| 17 | Dungeon Diner (cook for monsters) | 5 | 6 | 7 | 6 | 5 | 5 | 6 | **5.55** |
| 18 | Tether Climb (tethered-pair obby) | 6 | 2 | 5 | 7 | 5 | 4 | 7 | **5.50** |
| 19 | Glider League (wingsuit racing + ghosts) | 5 | 7 | 6 | 6 | 5 | 5 | 6 | **5.45** |
| 20 | Storm Chasers (co-op tornado science) | 5 | 3 | 7 | 4 | 6 | 5 | 7 | **5.45** |
| 21 | Snow Fort Siege (fort build + snowballs) | 5 | 5 | 6 | 7 | 4 | 5 | 6 | **5.30** |
| 22 | Rhythm Run (beat-synced obby) | 5 | 6 | 6 | 5 | 5 | 5 | 6 | **5.30** |
| 23 | Volcano Escape Club (rising lava co-op) | 5 | 3 | 5 | 8 | 4 | 4 | 6 | **5.05** |
| 24 | Kite Kingdom (kite collection sim) | 4 | 8 | 5 | 7 | 5 | 5 | 4 | **4.90** |

## Weighting: feasibility-heavy  {'demand': 15, 'originality': 10, 'replay': 10, 'feasibility': 35, 'retention': 15, 'commercial': 5, 'growth': 10}
| Rank | Concept | Demand | Originality | Replay | Feasibility | Retention | Commercial | Growth | Weighted |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Monster Sitters (co-op monster daycare + collection) | 7 | 9 | 8 | 8 | 8 | 7 | 8 | **7.90** |
| 2 | Star catching co-op (rejected: Starfall exists) | 7 | 2 | 6 | 9 | 7 | 6 | 6 | **6.95** |
| 3 | Low Tide Rescue (sea-critter rescue) | 7 | 4 | 6 | 8 | 7 | 6 | 6 | **6.80** |
| 4 | Pocket Planet (idle terraforming) | 7 | 6 | 6 | 7 | 6 | 7 | 4 | **6.35** |
| 5 | Mimic Market (social deduction shop) | 6 | 7 | 7 | 6 | 6 | 5 | 8 | **6.35** |
| 6 | Spellbrew Duels (ranked elemental duels) | 8 | 5 | 8 | 5 | 7 | 8 | 6 | **6.30** |
| 7 | Bounce Brawl (knockback arena) | 7 | 3 | 6 | 7 | 5 | 6 | 7 | **6.15** |
| 8 | Lighthouse Keepers (co-op night defence) | 8 | 4 | 7 | 5 | 7 | 6 | 7 | **6.10** |
| 9 | Garden Golems (grow and battle plant golems) | 7 | 6 | 7 | 5 | 7 | 7 | 6 | **6.10** |
| 10 | Haunted Removals (co-op movers in haunted houses) | 7 | 8 | 7 | 4 | 6 | 6 | 9 | **6.05** |
| 11 | Deep Dive Co. (co-op sub extraction roguelite) | 7 | 5 | 9 | 4 | 7 | 6 | 8 | **6.00** |
| 12 | Museum Night Shift (co-op guard horror) | 7 | 3 | 6 | 6 | 6 | 5 | 7 | **5.90** |
| 13 | Wildfire Rangers (co-op firefighting) | 5 | 4 | 7 | 6 | 6 | 5 | 7 | **5.80** |
| 14 | Glider League (wingsuit racing + ghosts) | 5 | 7 | 6 | 6 | 5 | 5 | 6 | **5.75** |
| 15 | Volcano Escape Club (rising lava co-op) | 5 | 3 | 5 | 8 | 4 | 4 | 6 | **5.75** |
| 16 | Snow Fort Siege (fort build + snowballs) | 5 | 5 | 6 | 7 | 4 | 5 | 6 | **5.75** |
| 17 | Critter Couriers (fragile delivery co-op) | 6 | 7 | 6 | 5 | 5 | 5 | 8 | **5.75** |
| 18 | Dungeon Diner (cook for monsters) | 5 | 6 | 7 | 6 | 5 | 5 | 6 | **5.75** |
| 19 | Kite Kingdom (kite collection sim) | 4 | 8 | 5 | 7 | 5 | 5 | 4 | **5.75** |
| 20 | Tether Climb (tethered-pair obby) | 6 | 2 | 5 | 7 | 5 | 4 | 7 | **5.70** |
| 21 | Skyline Salvage (airship crew co-op) | 6 | 7 | 8 | 3 | 7 | 6 | 7 | **5.50** |
| 22 | Rhythm Run (beat-synced obby) | 5 | 6 | 6 | 5 | 5 | 5 | 6 | **5.30** |
| 23 | Echo Heist (time-loop co-op heist) | 6 | 9 | 8 | 2 | 6 | 6 | 8 | **5.30** |
| 24 | Storm Chasers (co-op tornado science) | 5 | 3 | 7 | 4 | 6 | 5 | 7 | **5.00** |

## Weighting: commercial-heavy  {'demand': 20, 'originality': 10, 'replay': 10, 'feasibility': 10, 'retention': 20, 'commercial': 20, 'growth': 10}
| Rank | Concept | Demand | Originality | Replay | Feasibility | Retention | Commercial | Growth | Weighted |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Monster Sitters (co-op monster daycare + collection) | 7 | 9 | 8 | 8 | 8 | 7 | 8 | **7.70** |
| 2 | Spellbrew Duels (ranked elemental duels) | 8 | 5 | 8 | 5 | 7 | 8 | 6 | **7.00** |
| 3 | Haunted Removals (co-op movers in haunted houses) | 7 | 8 | 7 | 4 | 6 | 6 | 9 | **6.60** |
| 4 | Deep Dive Co. (co-op sub extraction roguelite) | 7 | 5 | 9 | 4 | 7 | 6 | 8 | **6.60** |
| 5 | Garden Golems (grow and battle plant golems) | 7 | 6 | 7 | 5 | 7 | 7 | 6 | **6.60** |
| 6 | Lighthouse Keepers (co-op night defence) | 8 | 4 | 7 | 5 | 7 | 6 | 7 | **6.50** |
| 7 | Low Tide Rescue (sea-critter rescue) | 7 | 4 | 6 | 8 | 7 | 6 | 6 | **6.40** |
| 8 | Star catching co-op (rejected: Starfall exists) | 7 | 2 | 6 | 9 | 7 | 6 | 6 | **6.30** |
| 9 | Skyline Salvage (airship crew co-op) | 6 | 7 | 8 | 3 | 7 | 6 | 7 | **6.30** |
| 10 | Pocket Planet (idle terraforming) | 7 | 6 | 6 | 7 | 6 | 7 | 4 | **6.30** |
| 11 | Echo Heist (time-loop co-op heist) | 6 | 9 | 8 | 2 | 6 | 6 | 8 | **6.30** |
| 12 | Mimic Market (social deduction shop) | 6 | 7 | 7 | 6 | 6 | 5 | 8 | **6.20** |
| 13 | Bounce Brawl (knockback arena) | 7 | 3 | 6 | 7 | 5 | 6 | 7 | **5.90** |
| 14 | Critter Couriers (fragile delivery co-op) | 6 | 7 | 6 | 5 | 5 | 5 | 8 | **5.80** |
| 15 | Museum Night Shift (co-op guard horror) | 7 | 3 | 6 | 6 | 6 | 5 | 7 | **5.80** |
| 16 | Wildfire Rangers (co-op firefighting) | 5 | 4 | 7 | 6 | 6 | 5 | 7 | **5.60** |
| 17 | Glider League (wingsuit racing + ghosts) | 5 | 7 | 6 | 6 | 5 | 5 | 6 | **5.50** |
| 18 | Dungeon Diner (cook for monsters) | 5 | 6 | 7 | 6 | 5 | 5 | 6 | **5.50** |
| 19 | Storm Chasers (co-op tornado science) | 5 | 3 | 7 | 4 | 6 | 5 | 7 | **5.30** |
| 20 | Rhythm Run (beat-synced obby) | 5 | 6 | 6 | 5 | 5 | 5 | 6 | **5.30** |
| 21 | Snow Fort Siege (fort build + snowballs) | 5 | 5 | 6 | 7 | 4 | 5 | 6 | **5.20** |
| 22 | Kite Kingdom (kite collection sim) | 4 | 8 | 5 | 7 | 5 | 5 | 4 | **5.20** |
| 23 | Tether Climb (tethered-pair obby) | 6 | 2 | 5 | 7 | 5 | 4 | 7 | **5.10** |
| 24 | Volcano Escape Club (rising lava co-op) | 5 | 3 | 5 | 8 | 4 | 4 | 6 | **4.80** |

## Why Monster Sitters wins

- **Demand (7):** combines the two most durable Roblox pillars: caring for and collecting creatures (Adopt Me!, Pet Simulator, Grow a Garden pets) and social co‑op (Work at a Pizza Place, 99 Nights). It's not a 9 because co‑op time management on its own is proven niche (Cook Burgers ~500 CCU); the collection meta is essential, not optional.
- **Originality (9):** no direct Roblox equivalent found. Original characters we fully own. "Giant babies throwing tantrums" is an easy‑to‑grasp, funny hook that's hard to clone well: the fun lives in tuning, not the premise.
- **Replayability (8):** mixes of species, needs and player counts make every shift different; skill comes from routing and prioritising (proven by Overcooked and PlateUp).
- **Feasibility (8):** built from engine‑native features (ProximityPrompts handle keyboard, gamepad and touch; attribute replication; primitive‑built characters). No custom physics, no heavy art pipeline. Fully code‑generated world.
- **Retention (8):** Day 1 (bond levels, upgrades), Days 2–7 (daily streak, Monster of the Day, shiny variants), Days 8–28 (complete the Journal, rank cosmetics, new species content drops).
- **Commercial (7):** cosmetics, private servers for friend groups, a social "Party Treats" purchase that benefits the whole server. No gacha needed, so it avoids the paid‑random‑items restriction on under‑18s.
- **Organic growth (8):** tantrum chaos is clip‑able; every session is co‑op by default; a friend‑bonus encourages intentional co‑play.

## Runners‑up worth revisiting

- **Spellbrew Duels:** high demand and commercial potential (RIVALS shows skins plus ranked can top revenue), but crowded, and needs combat polish we can't prove without in‑engine iteration.
- **Haunted Removals:** best viral potential; physics carrying is a big feasibility risk. Could become a Monster Sitters "event room" later.
- **Deep Dive Co.:** strongest replayability; feasibility too low for a £0 first release.
