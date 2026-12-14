# Market Research — Roblox, December 2026

**Compiled:** 14 December 2026
**Method:** web search, plus direct reads of Wikipedia. Roblox's own sites (roblox.com, create.roblox.com, apis.roblox.com) and third‑party trackers (RoMonitor, Rolimons, RoWatcher, Statroblox, rbxtcg, SpawnRadar, StoreSignal) are **blocked by this development environment's network policy**, so I couldn't query live numbers or official charts. The numbers below come from search‑engine snapshots of those pages and from press coverage. Each one is labelled with its confidence level.

## Confidence legend

| Tag | Meaning |
|---|---|
| **[V]** | Verified primary source: Roblox newsroom, Creator Docs, DevForum staff posts, company financials |
| **[W]** | Wikipedia, which cites secondary sources. Reliable for historical records, weaker for "current" figures |
| **[S]** | Single secondary snapshot (tracker or press); date given where known |
| **[C]** | Conflicting estimates; range shown, no single figure is trustworthy |
| **[Q]** | Qualitative only; no current numeric data found with available tools |

> Rule followed: **no figure here was made up.** Where sources disagree, the range is reported. Where no data was found, the cell says so.

---

## 1. Platform context

| Metric | Value | Tag | Source |
|---|---|---|---|
| Daily active users, Q4 2025 | 144M (+69% YoY) | [V]/[S] | Roblox Feb 2026 newsroom; Outlook Respawn |
| DAU, Q1 2026 | 132M (secondary reports) | [S] | demandsage / sqmagazine |
| DAU, Q2 2026 | 123M average (secondary reports) | [S] | sellcell / noping |
| Age split (age‑checked users only, 45% of DAU) | <13: 35% · 13–17: 38% · 18+: 27% | [V] | about.roblox.com/newsroom/2026/02/moving-beyond-self-reported-age |
| 2025 revenue | $4.9B (+36% YoY) | [S] | pocketgamer.biz |
| Creator DevEx payouts 2025 | >$1.5B | [V] | about.roblox.com/newsroom/2026/04 (DevEx +42% for 18+ US spend in eligible games, effective 8 June 2026) |
| Creator earnings, 12 months to 30 June 2026 | ~$1.7B; top‑10 creators avg $65.7M each; **median creator ~$1,500** | [S] | ibtimes.co.uk, techspot.com, tweaktown |
| Platform CCU record | 47.4M (Aug 2025, during Grow a Garden vs Steal a Brainrot) | [W]/[S] | pocketgamer.biz; Wikipedia |

**What this means for us:** the audience is big, young and increasingly age‑verified, but earnings are extremely top‑heavy (median creator ~$1.5K/year). The plan has to assume a modest outcome and design for compounding organic growth, not a lottery ticket.

## 2. How discovery works (official)

From the Roblox Discovery FAQ and the June 2026 newsroom post "Optimizing Discovery" **[V]**:

- *Recommended For You* moved from a 7‑day to a **28‑day retention window** (Day 1, Days 2–7, Days 8–28 signals).
- **Most important signals:** qualified play‑through rate, first‑play bounce rate, play days per user, playtime per user.
- **Important:** intentional co‑play days (returning to play **with friends** via join/invite/private server), qualified play sessions, spend days, Robux spent.
- Signals are **per‑user averages** among players arriving organically from Home, so a small game with great retention can outrank a big one with poor retention.
- Official advice: if retention is low, fix core gameplay first.
- Unverified third‑party claims (not used in planning): a 60‑minute daily playtime cap, a mandatory custom thumbnail for Home impressions.

**Design implications:** (1) the first 60 seconds must hold the player (bounce rate); (2) there must be reasons to come back on days 2–28; (3) **co‑op with friends is directly rewarded**; (4) there's no point gaming metrics, so build the fun.

## 3. Policy context that constrains design

| Policy | Detail | Tag | Source |
|---|---|---|---|
| Paid random items | Robux (or Robux‑bought currency) → chance outcome. **Restricted by default for all users 18 and under**; parents can approve per game. Odds must be disclosed before purchase. Paid luck modifiers and paid shop rerolls count as paid random. Must gate with `PolicyService:GetPolicyInfoForPlayerAsync` → `ArePaidRandomItemsRestricted`. | [V] | DevForum "Clarifying Requirements for Paid Random Items" (May 2026); Roblox Community Standards |
| Doomscroll mechanics | Roblox removed games rewarding continuous content feeds after the Steal an Egg controversy (Aug 2026) | [S] | gamesradar.com; massivelyop.com |
| Clone and IP enforcement | Lawsuits against Steal a Brainrot copycats; press backlash against AI‑assisted cloning | [S] | thestar.com.my (Mar 2026); windowscentral.com; massivelyop.com (Oct 2026) |
| Analytics | `AnalyticsService:LogOnboardingFunnelStepEvent`, `LogEconomyEvent`, `LogCustomEvent`: **server‑only, published games only**, up to 3 custom fields (string values) | [V] | create.roblox.com/docs/reference/engine/classes/AnalyticsService |

**Design implication:** a game built on **paid gacha would be locked for most of its audience by default**. A collection game whose rarity comes from **free gameplay**, not purchases, avoids that risk entirely. This is an advantage over gacha‑first competitors, not just an ethical choice.

---

## 4. Experiences studied (55)

CCU = concurrent users. Dates are snapshot dates where known.

### 4a. Collection / "steal" / idle (the 2025–26 mega‑hit wave)

| # | Experience | Key data | Tag | Core loop / notes |
|---|---|---|---|---|
| 1 | **Steal a Brainrot** | Peak 25.4M CCU (Oct 2025); 7B visits (Jul 2025); est. US$64M player spend; #1 mobile grossing early 2026 | [W]/[S] | Buy/steal meme characters off a conveyor, passive income, base shields, rebirth. **Criticised as pay‑to‑win** (Polygon); dev is suing clones |
| 2 | **Steal an Egg** | Peak ~14.25–14.3M CCU (19 Sep 2026); visits 6B (Q3) → ~11.3B (mid‑Nov 2026); ~480K–1.1M CCU mid‑Nov | [C] | Steal eggs from biomes past guardians, hatch with **Luck**, base and treadmill upgrades. Briefly removed Aug 2026 over a doomscroll mechanic |
| 3 | **Grow a Garden** | Peak 22.3M CCU (23 Aug 2025); 35.3B visits (May 2026); fastest to 1B visits (33 days) | [W] | Plant/harvest offline, rotating seed stock, pets from loot boxes. **Criticised for excessive monetisation** (Business Insider) |
| 4 | **Escape Tsunami For Brainrots!** | "frequently surpassing 600K CCU" (2026) | [S] | Brainrot‑themed escape/collection |
| 5 | **Pet Simulator 99** | ~35 min average session (Mar 2026 chart); Pet Simulator X peak 1.48M CCU (2023) | [S]/[W] | Pet collection, zones, trading |
| 6 | **Adopt Me!** | #1 at 562,101 CCU (7 Dec 2026 leaderboard snapshot) | [S] | Pet raising, trading, roleplay; huge longevity |
| 7 | **Anime Pixel Legends** | ~680K CCU, launched 2 Dec 2026 | [S] | New pixel‑art anime collection title |
| 8 | **Snipe For Animals** | #1 on Trendoday trending, 4–5 Dec 2026; ~2.6M players (RBLXSTAT) | [S] | Trending new release (details not found) |
| 9 | **untitled monkey game** | Top‑3 trending Dec 2026 | [Q] | — |
| 10 | **Silent Killer Simulator** | Top‑3 trending Dec 2026 | [Q] | — |
| 11 | **Toilet Pixel Legends** | Released 8 Dec 2026 | [Q] | Fast‑follow of Anime Pixel Legends (an example of the clone cycle) |
| 12 | **Plants vs Brainrots** | 3.6K CCU (undated); "brief surge" | [S] | Tower‑defence/brainrot hybrid |
| 13 | **Bee Swarm Simulator** | 115.8K (older list); +5% typical weekly gain (Jul 2026) | [C] | Long‑lived collection sim |
| 14 | **Fisch** | Growth ended after acquisition and "aggressive microtransactions" (opinion piece) | [Q] | Fishing collection |
| 15 | **Fish It!** | ~110K+ CCU, +55% (Mar 2026) | [S] | Fishing collection; gained players as Fisch declined |
| 16 | **The Forge [BETA]** | Named among top earners Dec 2025 | [S] | Crafting/combat |
| 17 | **Realistic Bike Crashes** | ~19K CCU, released 24 Nov 2026 | [S] | Physics comedy |

### 4b. Social / roleplay

| # | Experience | Key data | Tag | Notes |
|---|---|---|---|---|
| 18 | **Brookhaven RP** | Most‑visited ever: 78.2B (Jan 2026) → 86.8–89.9B (Aug–Dec 2026); all‑time CCU peak 1,296,208 (Dec 2025, Rolimons); ~338K–665K CCU 2026 | [C] | Free‑form town roleplay |
| 19 | **Dress to Impress** | 49K–279K CCU depending on snapshot (2026); 2.7B visits | [C] | Themed dress‑up competitions; spiky |
| 20 | **Berry Avenue** | 15K–67K CCU; 7.9B visits | [C] | Roleplay; **longer sessions than Brookhaven** |
| 21 | **Welcome to Bloxburg** | ~14K CCU (2026); ~5% of Brookhaven's daily players | [S] | Building/life sim in decline |
| 22 | **LifeTogether** | Named as a Brookhaven challenger (2026) | [Q] | Roleplay |
| 23 | **Royale High** | 8.2B visits (Oct 2022) | [W] | Fantasy school RP |
| 24 | **MeepCity** | First game to pass 1B visits (undated) | [W] | Social hangout |
| 25 | **Work at a Pizza Place** | 5B plays (Feb 2025) | [W] | Co‑op job roleplay; **evergreen proof that co‑op jobs retain** |

### 4c. Fighting / RPG / anime

| # | Experience | Key data | Tag | Notes |
|---|---|---|---|---|
| 26 | **Blox Fruits** | 52.95–58.49B visits; ~228K–279K CCU (mid‑2026) | [C] | Anime RPG; #2–3 most visited |
| 27 | **The Strongest Battlegrounds** | 33K–324K CCU depending on source (2026); trending down | [C] | Anime PvP brawler |
| 28 | **Jujutsu Shenanigans** | "Most popular in its genre" (2026 list) | [Q] | Anime PvP |
| 29 | **Deepwoken** | (PCGamesN coverage; no CCU found) | [Q] | Hardcore permadeath RPG |
| 30 | **Anime Vanguards** | 1.25M Discord, 3.2M group members; "reshaped revenue hierarchy" | [S] | Anime tower defence plus RPG |
| 31 | **King Legacy** | No 2026 data found | [Q] | Anime RPG |
| 32 | **Sorcerer / Ability Arena / Knockout battlegrounds** | Appear in 2026 comparisons; no CCU | [Q] | Battlegrounds clone wave |

### 4d. Competitive multiplayer

| # | Experience | Key data | Tag | Notes |
|---|---|---|---|---|
| 33 | **RIVALS** | 170K–291K CCU (2026); topped PC and mobile revenue Jan 2026 (device‑tailored chart); 10.8B sessions | [C] | Duel FPS with ELO ranked; **skins are the revenue engine** |
| 34 | **Murder Mystery 2** | ~221K CCU snapshot; 344.7K 2026 average (Statroblox via search); 21.56B visits (2025) | [C] | Social deduction |
| 35 | **Arsenal** | ~4K CCU (Feb 2026), down from #1 FPS; 6.3B visits | [S] | Decline: no ranked mode, stale |
| 36 | **BedWars** | ~100K+ CCU, +22% (Mar 2026) | [S] | Team PvP |
| 37 | **Blade Ball** | 13.5K CCU (undated) | [S] | Reflex PvP |
| 38 | **Flee the Facility** | >3B visits (Apr 2022) | [W] | Asymmetric escape |
| 39 | **Rift Royale** | 29M visits at shutdown (Aug 2022) | [W] | **Failure case:** battle royale that couldn't keep players |

### 4e. Survival / horror / co‑op

| # | Experience | Key data | Tag | Notes |
|---|---|---|---|---|
| 40 | **99 Nights in the Forest** | Peak 14.2M CCU; 26B visits (Apr 2026); 226K–303K CCU (Apr 2026); ~273K median (Aug 2026); #9 at 117,207 (7 Dec 2026, −13% in 24h) | [C] | **Co‑op survival**; the strongest co‑op success of the period |
| 41 | **Forsaken** | 6.2B visits; peak 866,577 CCU | [S] | Asymmetric horror |
| 42 | **DOORS** | In every 2026 "best horror" list; no CCU found | [Q] | Co‑op horror roguelite |
| 43 | **Dandy's World** | >6B visits (2026); peak ~238.9K (Oct 2025) | [W] | Co‑op survival horror |
| 44 | **Piggy** | 12B plays (Nov 2023) | [W] | Episodic horror |
| 45 | **Dead Rails** | 21.7K CCU (undated) | [S] | Co‑op train survival |
| 46 | **Grace** | No data found | [Q] | Horror |
| 47 | **Animal Daycare** | Exists (co‑op survival horror, up to 25 players); no CCU | [Q] | Babysitter horror (**not** creature care) |

### 4f. Tycoon / simulation / tower defence / other

| # | Experience | Key data | Tag | Notes |
|---|---|---|---|---|
| 48 | **Restaurant Tycoon 2** | ~41 min average session (Mar 2026 chart) | [S] | Tycoons hold long sessions |
| 49 | **Retail Tycoon 2** | No 2026 data found | [Q] | — |
| 50 | **Cook Burgers** | ~495 CCU, 2K peak (26 Apr 2026), −22.8%/30d; 656.4M visits | [S] | **Co‑op time management alone stays niche** |
| 51 | **All Star Tower Defense** | ~22.9K CCU; 7.67B visits | [S] | TD veteran |
| 52 | **SpongeBob Tower Defense** | >113K CCU, #12 on platform (Dec 2025) | [S] | Branded TD |
| 53 | **Retro Tower Defense** | Peak 36K (Aug 2026) | [S] | — |
| 54 | **Jailbreak** | 8B plays (Oct 2026) | [W] | Cops and robbers; evergreen |
| 55 | **Sonic Speed Simulator** | 275K CCU launch week (Apr 2022); first branded game to 1B visits | [W] | Branded sim |

Also checked for concept overlap (see §7): **Starfall** (Darkcrest Games; star catching), **Star Catchers** (Spoonful Studio), **Star Catchers RNG**, **Surf And Rescue** (Ruster Games; sea‑creature rescue), **Animal Rescue Island**, **Lifeguard Sim**, **FIRESTORM 2** (wildfire co‑op), **Monster Life Adventure** (solo monster pet), **Twisted** (storm chasing).

---

## 5. Patterns

1. **Collection plus a base plus passive income** drove every 10M+ CCU hit of 2025–26 (Grow a Garden, Steal a Brainrot, Steal an Egg). The loop works. The harm comes from the monetisation bolted onto it (pay‑to‑win, paid luck, paid loot boxes).
2. **Hits are spiky; evergreen titles are social.** Brookhaven, Adopt Me, MM2, Jailbreak and Work at a Pizza Place keep going for years because people play them *with other people*. Discovery now explicitly rewards co‑play.
3. **Co‑op survival is the strongest non‑"steal" growth story** (99 Nights, Forsaken, DOORS, Dandy's World): chaotic group moments get clipped on TikTok and YouTube, and the creator flywheel follows.
4. **Clone cycles are days long.** Toilet Pixel Legends followed Anime Pixel Legends within a week. A concept needs a **distinct identity and craft quality** that are hard to clone quickly, plus speed to iterate.
5. **Skill plus cosmetics can top revenue** (RIVALS). Fair monetisation doesn't block commercial success.
6. **Decline follows monetisation and staleness** (Fisch after aggressive MTX; Arsenal without ranked; Bloxburg). Retention comes from content cadence and goodwill.
7. **Co‑op time management (Cook Burgers) is niche on its own.** It needs a collection or progression meta to retain.

## 6. Competitor weaknesses we can exploit

| Weakness | Where seen | Our answer |
|---|---|---|
| Pay‑to‑win and paid luck | Steal a Brainrot, Grow a Garden, Fisch | Rarity comes from free play only; no paid random items; no paid power |
| Toxic stealing and griefing frustration | "Steal a" genre | Positive‑sum co‑op: helping strangers helps you |
| Thin "slop" clones with meme IP | Brainrot wave | Original characters with personality; IP we own outright |
| Low skill depth leads to churn | Idle sims | Routing and prioritisation skill (Overcooked‑style) under a collection meta |
| Solo‑only collection | Most sims | Shared daycare: every session is social by default |
| Hostile to parents | Press coverage of Roblox | Wholesome, brand‑safe premise (caring for babies), parent‑friendly |

## 7. Research gaps (honest list)

- No live CCU, visits or like ratios from Roblox itself (hosts blocked here). **Before greenlight, the founder should spend 30 minutes on Roblox Charts and RoMonitor** to confirm the "no direct competitor" finding for co‑op monster daycare, and check title availability.
- No demographic split per game (not publicly reliable).
- Revenue per game is estimates only.
- Some search summaries contained dating errors (for example, one search tool described Q2 2026 as "in the future"). Those figures were kept as [S] and not relied on.

## Sources

- Roblox newsroom: [Optimizing Discovery (Jun 2026)](https://about.roblox.com/newsroom/2026/06/optimizing-discovery-great-games-reach-millions-players-roblox), [Moving beyond self‑reported age (Feb 2026)](https://about.roblox.com/newsroom/2026/02/moving-beyond-self-reported-age), [DevEx +42% (Apr 2026)](https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42), [RDC 2026](https://about.roblox.com/newsroom/2026/09/rdc-2026-the-world-needs-more-play)
- Creator Docs: [Discovery](https://create.roblox.com/docs/discovery), [Discovery FAQ](https://create.roblox.com/docs/discovery-faq), [AnalyticsService](https://create.roblox.com/docs/reference/engine/classes/AnalyticsService), [Funnel events](https://create.roblox.com/docs/production/analytics/funnel-events), [Economy events](https://create.roblox.com/docs/production/analytics/economy-events), [Custom events](https://create.roblox.com/docs/production/analytics/custom-events)
- DevForum: [Clarifying Requirements for Paid Random Items](https://devforum.roblox.com/t/clarifying-requirements-for-paid-random-items/4654622), [RFY algorithm improvements (28‑day)](https://devforum.roblox.com/t/recommended-for-you-algorithm-improvements-that-better-value-long-term-retention/4684575), [Introducing Require‑by‑String](https://devforum.roblox.com/t/introducing-require-by-string/3405078), [Boost Your Discovery](https://devforum.roblox.com/t/boost-your-discovery-with-the-improved-recommended-for-you-algorithm-and-analytics-for-creators/3587441)
- Wikipedia: [List of Roblox games](https://en.wikipedia.org/wiki/List_of_Roblox_games), [Steal a Brainrot](https://en.wikipedia.org/wiki/Steal_a_Brainrot), [Grow a Garden](https://en.wikipedia.org/wiki/Grow_a_Garden), [Adopt Me!](https://en.wikipedia.org/wiki/Adopt_Me!)
- Press and trackers (secondary): [pocketgamer.biz revenue](https://www.pocketgamer.biz/roblox-revenue-up-36-yy-as-grow-a-garden-and-steal-a-brainrot-drive-multiple-milestones), [pocketgamer.biz 47.4M record](https://www.pocketgamer.biz/robloxs-peak-concurrent-user-count-hits-record-474m-as-steal-a-brainrot-and-grow-a-garden-compete), [ibtimes DevEx](https://www.ibtimes.co.uk/roblox-top-creators-devex-payouts-2026-1819403), [techspot](https://www.techspot.com/news/113855-roblox-top-creators-making-65-million-year-while.html), [pcgamesn Jan 2026 revenue](https://www.pcgamesn.com/roblox/highest-revenue-jan-2026), [thestar Steal a Brainrot imitators](https://www.thestar.com.my/tech/tech-news/2026/03/25/robloxs-hit-game-steal-a-brainrot-battles-its-many-imitators), [gamesradar doomscroll takedown](https://www.gamesradar.com/games/simulation/roblox-takes-down-controversial-doomscrolling-game-promises-to-remove-others-that-reward-watching-a-continuous-feed-of-content-as-theyre-not-appropriate-for-younger-users), [massivelyop clones](https://massivelyop.com/2026/10/28/roblox-users-have-wholesale-ripped-off-games-like-counter-strike-superhot-and-simpsons-hit-and-run/), [windowscentral clones](https://www.windowscentral.com/gaming/how-roblox-theft-is-becoming-a-big-problem), [datarefs](https://www.datarefs.com/statistics/gaming/most-played-roblox-games/), [statroblox top 100 (via search)](https://statroblox.com/top-100/2026), [rbxtcg (via search)](https://rbxtcg.com/en/classements/populaires), [rbxpedia Steal an Egg](https://rbxpedia.com/steal-an-egg/guides/player-count/), [trendoday](https://trendoday.com/roblox/trending/2026/12/05), [rblxstat trending](https://rblxstat.com/lists/trending-roblox-games), [newtoplay](https://newtoplay.com/new-roblox-games), [bloxism](https://bloxism.com/charts/new-games), [rowatcher Cook Burgers](https://rowatcher.com/games/1073273083/cook-burgers), [rowatcher roleplay](https://rowatcher.com/news/brookhaven-vs-berry-avenue-vs-lifetogether-the-2026-roleplay-showdown), [rowatcher RIVALS](https://rowatcher.com/news/rivals-season-3-can-roblox-s-top-shooter-sustain-300k-concurrent-players), [rowatcher TD](https://rowatcher.com/news/tower-defense-is-thriving-on-roblox-inside-the-genre-s-renaissance), [rolearn horror report](https://rolearn.dev/trend-reports/roblox-horror-genre-market-report-2026), [lootbar horror](https://www.lootbar.com/blog/en/best-horror-games-on-roblox-2026.html), [ejaw charts](https://ejaw.net/roblox-charts), [naavik](https://naavik.co/digest/predicting-the-next-big-hits-on-roblox/), [Surf And Rescue guide](https://allthings.how/surf-and-rescue-how-to-play-on-roblox-full-guide/), [Starfall codes](https://robloxden.com/game-codes/starfall), [FIRESTORM 2](https://www.roblox.com/games/18923383360/FIRESTORM-2)
