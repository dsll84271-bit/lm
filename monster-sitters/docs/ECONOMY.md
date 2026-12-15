# Economy

**Tuning version:** 0.1.0. All values live in `src/shared/Config/Tuning.luau` and `src/shared/Config/Upgrades.luau`. All formulas are in `src/shared/Logic/Economy.luau` and covered by `tests/specs/economy.spec.luau`.

> **Important:** every pacing number on this page is a **simulation result**, not player data. The game hasn't been played by real people yet. Treat the targets below as hypotheses to check against real analytics after a soft launch.

## 1. Principles

1. **One soft currency (Coins).** It's earned only by playing. Coins aren't sold for Robux at launch.
2. **No paid power, paid luck or paid random items.** Rarity (shinies, Glimmer) comes from free play only.
3. **No AFK income.** Shift payouts need at least 2 tasks (1 task gets half). A sitter who does nothing earns 0.
4. **Co‑op is rewarded, never taxed.** Every sitter on a shift gets the same stars; the friends bonus adds coins and takes nothing away.
5. **The server decides every amount.** Clients never send coin values, prices or results (see [SECURITY.md](SECURITY.md)).

## 2. Sources

| Source | Formula | Notes |
|---|---|---|
| Delivery | `4 × (1 + 0.5 × patienceLeft) × multiplier`, minimum 1 | A quick delivery pays up to +50% |
| Soothe | `2 × multiplier`, minimum 1 | Server rate limit: one soothe per 0.6 s per sitter |
| Shift payout | `(10 + 8 × stars) × participation × multiplier` | participation = 1 (≥2 tasks), 0.5 (1 task), 0 (none) |
| Day complete | `6 × total stars in the Day × multiplier` | After 5 shifts |
| Daily treat | 50, 75, 100, 125, 150, 175, 250 (7‑day cycle) | Missing a day restarts at day 1; nothing is taken away |

**Coin multiplier** = `Charm × (1 + friends + party + journal)`:
- Charm: +10% per level (max level 10, so ×2.0).
- Friends: +10% per Roblox friend in the server, capped at +30%.
- Party Treats: +50% for everyone in the server for 3 minutes (a paid social gift; see §6).
- Journal: +4% per bond level with the species served (deliveries only).

**XP:** 10 per delivery, 5 per soothe, 20 per star at shift end. Rank *r* → *r+1* needs `100 × r^1.5` XP (100, 283, … 1,118 at rank 5, 3,162 at rank 10).

## 3. Sinks

Upgrade cost: `baseCost × growth^level`, rounded.

| Upgrade | Effect | Costs by level | Total |
|---|---|---|---|
| 👟 Zoomies Sneakers | +1 walk speed per level (16 → 24) | 50 · 88 · 153 · 268 · 469 · 821 · 1,436 · 2,513 | 5,798 |
| 🎵 Lullaby | Each soothe removes 1 s more tantrum (4 → 9 s) | 70 · 130 · 240 · 443 · 820 | 1,703 |
| 🙌 Gentle Hands | Prompt hold time −8% per level (min ×0.5) | 80 · 152 · 289 · 549 · 1,043 | 2,113 |
| 💖 Charm | +10% coins per level | 120 · 192 · 307 · 492 · 786 · 1,258 · 2,013 · 3,221 · 5,154 · 8,246 | 21,789 |
| 🎒 Big Pockets | Carry 2 items | 1,500 | 1,500 |
| **All upgrades** | | | **32,903** |

Upgrades are deliberately *small*. Max Sneakers is +50% speed, so an upgraded sitter is better but a new player still contributes fully. That's what keeps mixed‑level servers fun.

🔜 Planned cosmetic sinks (hats, sitter outfits, daycare decorations) aren't built yet. They're the long‑term sink once upgrades are maxed (see §5).

## 4. Difficulty model

- Babies on shift: `floor(players × (2 + 0.5 × (shiftInDay − 1)))`, clamped to 2–20. Solo shift 1 has 2 babies; solo shift 5 has 4; 4 players on shift 5 have 12.
- Patience shrinks 4% per shift in the Day (floor ×0.75).
- **Waiting drains happiness:** −0.9 happiness per second while a request is open. Babies start at 60. A good delivery gives +12, plus up to +8 for speed. An ignored request becomes a tantrum (−30, and −10 more if nobody soothes it).
- Stars come from the average happiness at shift end: ≥80 ★★★, ≥60 ★★, ≥40 ★.

The drain was added after the first simulation showed that a sitter who only *eventually* served every request still earned ★★★ on every shift. With the drain, speed and routing matter.

## 5. Simulated pacing

Generated with `lune run tools/simulate_economy.luau 12 3`. That's 12 simulated hours per group and 3 random seeds per row. The simulation drives the **shipping** BabyBrain, Spawning, Needs and Economy modules with scripted sitters of three skill levels: Novice, Average and Expert. They differ in reaction time, routing quality and soothing. Full table and caveats: [sim/economy_sim.md](sim/economy_sim.md).

| Group | Stars by shift in Day (1→5) | Tantrums per shift | Coins in 1st hour | All upgrades maxed |
|---|---|---|---|---|
| 1 × Novice | 3.0 · 3.0 · 2.8 · 2.7 · 0.3 | 0.8 | 2,240 | 7.9 h |
| 1 × Average | 3.0 · 3.0 · 3.0 · 3.0 · 1.4 | 0.2 | 2,764 | 6.9 h |
| 1 × Expert | 3.0 · 3.0 · 3.0 · 3.0 · 2.2 | 0.0 | 2,884 | 6.5 h |
| 4 × Novice | 3.0 · 3.0 · 3.0 · 2.5 · 0.6 | 2.5 | 2,453 | 7.4 h |
| 4 × Average | 3.0 · 3.0 · 3.0 · 2.9 · 1.9 | 0.3 | 2,828 | 6.4 h |
| 4 × Expert | 3.0 · 3.0 · 3.0 · 3.0 · 2.7 | 0.1 | 3,218 | 6.0 h |

Across every group, the first upgrade comes at about 3 minutes (end of shift 1), as the onboarding promise requires. Shinies appear about once an hour, AFK earns 0 coins, and rank after 12 hours is 17–19.

### Design targets and how the model compares

| Target | Model result | Status |
|---|---|---|
| First upgrade affordable after shift 1 | 3 min, every group | ✅ Met in the model |
| Early shifts feel winnable for new players | Novice gets ★★★ on shifts 1–3 | ✅ Met in the model |
| Shift 5 separates skill levels | 0.3 → 1.4 → 2.2 stars (solo) | ✅ Met in the model |
| Co‑op helps | 4 Average beats 1 Average on shift 5 (1.9 vs 1.4) | ✅ Met in the model |
| Upgrades last more than one week of casual play | Maxed in 6–8 h of play | ⚠️ **Risk.** At 30 min a day that's about two weeks; for heavy players it's one weekend |
| Shift 4 has some challenge | Nearly ★★★ for everyone but Novice | ⚠️ Shift 4 may be too easy |

### Known limits of the model

- Scripted sitters can't misread a bubble, get lost or chat. Real players will be slower at first and faster later.
- Movement is straight‑line without collisions; tantrum knockback is approximated.
- The simulation leaves out the friends bonus and Party Treats, so real coin rates in friend groups will be higher. (Journal bonuses are modelled.)
- No one has played it. These numbers set a starting point; **real retention and session data must replace them** (see [LAUNCH_STRATEGY.md](LAUNCH_STRATEGY.md) §Metrics).

## 6. Paid items (scaffolded, not live)

| Item | Type | Price idea | What it does | Why it's fair |
|---|---|---|---|---|
| 🎉 Party Treats | Developer product | 49 R$ | Whole server gets +50% coins for 3 minutes; public thank‑you | Benefits everyone present; no advantage over others; nothing random |
| 👑 Supporter Crown | Game pass | 99 R$ | Cosmetic crown and golden nameplate | Cosmetic only |
| Private server | Roblox setting | Low (founder decides) | Play with friends only | Standard Roblox feature |

Both product IDs are `0` in `src/shared/Config/Products.luau`. A 0 id disables the purchase everywhere: the UI shows "Coming soon" and the server rejects prompts. **Creating products and setting prices needs founder approval.** Prices above are suggestions, not tested.

## 7. Tuning workflow

1. Change a value in `Tuning.luau` or `Upgrades.luau`.
2. Try it quickly with an override: `lune run tools/simulate_economy.luau 4 2 Baby.WaitDrainPerSecond=1.1`. Runs with overrides don't overwrite the saved report.
3. When happy, regenerate the report with no overrides: `lune run tools/simulate_economy.luau 12 3`.
4. Run the tests: `lune run tests/run.luau`. Economy tests read Tuning, so they follow intended changes but catch broken formulas.
5. Bump `Tuning.Version` and note the change in [CHANGELOG.md](../CHANGELOG.md).
