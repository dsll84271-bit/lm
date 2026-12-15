# Changelog

Format: newest first. Versions follow `Tuning.Version`. Nothing has been released publicly.

## [0.1.1] - 2026‑12‑15 (unreleased)

### Fixed
- The coin icon (🪙) drew as nothing in Roblox Studio. Coins now use 💰; the sponge uses 🛁; Journal bonds show "Bond 2/5 💖💖" instead of empty hearts (BUG‑008).
- A test now fails if newer emoji that Roblox may not draw are added to the code.

### Tested
- First run in Roblox Studio by the founder: the game starts and the HUD, guide and babies appear.

## [0.1.0] - 2026‑12‑14 (unreleased prototype)

### Research and design
- Market research on 55 Roblox experiences with verified data kept apart from estimates ([docs/MARKET_RESEARCH.md](docs/MARKET_RESEARCH.md)).
- 24 concepts scored with a transparent weighted framework; Monster Sitters chosen ([docs/CONCEPT_RANKING.md](docs/CONCEPT_RANKING.md), `tools/rank_concepts.py`).
- Game design document, economy, security, architecture, testing, roadmap, launch and licence docs.

### Game
- Co‑op daycare loop: needs bubbles → fetch from stations → deliver; tantrums with stomps and knockback; soothing that stacks between sitters.
- 7 species with different patience, tantrum size and needs; shiny variants (2%); rare Glimmer; Monster of the Day.
- Shifts (3 min) and Days (5 shifts) with star ratings; results and payouts; Day bonus.
- Upgrades (Sneakers, Gentle Hands, Lullaby, Charm, Big Pockets), Monster Journal with bond levels, sitter rank, 7‑day daily treat.
- Friends coin bonus; Party Treats and Supporter pass scaffolded (ids 0, disabled).
- Waiting now drains happiness (0.9/s), so speed matters; babies scale per sitter and per shift.
- Babies with a request turn to face the nearest sitter.
- Procedural world and monsters (no uploaded assets needed).
- Client: HUD, Shop / Journal / Settings window, toasts, tutorial guide, effects, keyboard, touch and gamepad shortcuts, Reduce Motion.

### Engineering
- Server‑authoritative services; validated, rate‑limited remotes; session‑locked, versioned saves; idempotent receipts; movement checks; server analytics funnel.
- 99 headless tests including a fake‑engine server playtest; economy simulator; Blender pipeline for FBX meshes and concept renders.

### Fixed
- Funnel step "Joined" was never logged (BUG‑001).
- A single teleport was never corrected by the anti‑cheat (BUG‑002).
- Shifts were too easy; speed didn't matter (BAL‑001).
- See [docs/BUG_REGISTER.md](docs/BUG_REGISTER.md) for the full list.

### Not yet done
- No run in Roblox Studio or a live server. See [docs/TESTING.md](docs/TESTING.md).
