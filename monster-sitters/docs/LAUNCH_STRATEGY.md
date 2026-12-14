# Launch strategy

**Budget:** £0. No paid advertising, sponsored placements or paid creator deals. Anything that spends money **needs founder approval first**, and so does anything public: publishing the place, creating products, posting on social accounts and contacting creators.

> Nothing on this page has happened yet. It's a plan. The game hasn't been published, no products exist, and no accounts have been created.

## 1. What Roblox rewards

From the official Discovery FAQ and the June 2026 "Optimizing Discovery" post ([MARKET_RESEARCH.md](MARKET_RESEARCH.md) §2):

- Recommendations look at a **28‑day** retention window.
- The strongest signals are qualified play‑through rate, first‑play bounce rate, play days per user and playtime per user.
- **Intentional co‑play** (coming back to play with friends) is an important signal.
- Signals are per‑user averages, so a small game with great retention can beat a big one with poor retention.

**So the launch plan is mostly the game itself:** hook in 60 seconds, a reason to come back (daily treat, Monster of the Day, Journal, shinies), and a reason to bring friends (shared shifts, friends coin bonus, Party Treats).

## 2. Pre‑launch checklist (founder decisions marked 🔑)

- [ ] M1 and M2 gates in [ROADMAP.md](ROADMAP.md) passed (in‑engine checklist, friends‑and‑family playtest, private alpha).
- [ ] 🔑 Final title. Check that no Roblox experience or trademark already uses "Monster Sitters". Backup: "Babysit a Monster!".
- [ ] 🔑 Icon and thumbnails from **real in‑engine captures**. The Blender renders in `assets/renders` are concept art for direction only and must not be presented as gameplay.
- [ ] 🔑 Maturity and compliance questionnaire answered honestly (expected: minimal; cartoon slapstick only).
- [ ] 🔑 Publish the place (unlisted first, then public).
- [ ] 🔑 Create the Party Treats product and the Supporter game pass, set prices, and put the ids in `src/shared/Config/Products.luau`.
- [ ] 🔑 Private server price (suggest low or free).
- [ ] Description text (draft in §5), genre, devices: phone, tablet, computer, console.
- [ ] Turn on Roblox Analytics dashboards; confirm funnel events arrive.

## 3. Organic marketing (all free)

| Channel | What | Effort | Notes |
|---|---|---|---|
| **The game itself** | Shareable moments: Pebble's room‑shaking tantrum, shiny arrivals, Party Treats thank‑you | Built | Clip‑friendly chaos is the main marketing |
| **Roblox group** 🔑 | "Big Little Daycare" group; shout‑outs for updates | Low | Joining is free; group members see updates |
| **Short videos** 🔑 | TikTok, YouTube Shorts: 15–30 s in‑engine clips. Ideas: "Babysitting a monster that's 3× my size", "Rate my daycare (0 tantrums)", "Finding a shiny Glimmer" | Medium | One clip per update, captured in Studio or in game. No fake footage |
| **Update cadence** | Small update every 1–2 weeks with a clear name | Ongoing | Matches the 28‑day signal window |
| **Creators** 🔑 | Polite, unpaid invitations to small Roblox YouTubers who cover cosy or co‑op games; a private server for them | Low | No paid deals. Must follow each platform's disclosure rules |
| **Community feedback** | In‑game feedback through a group wall or Discord 🔑 | Low | Moderation needed; young audience. Discord is 13+ |
| **Events** | Earnable seasonal hats; Monster of the Day | Built (MotD) | Never sold with a countdown |

**Not doing:** paid ads or sponsors, view or visit buying, bots, fake reviews, misleading thumbnails, giveaways that require Robux, "like for reward" mechanics.

## 4. Monetisation (ethical)

Checked against the policy summary in [MARKET_RESEARCH.md](MARKET_RESEARCH.md) §3. **Re‑check the official Roblox policies on the launch date**, because they change.

| Allowed here | Not allowed here |
|---|---|
| Cosmetics (hats, outfits, crown) | Paid random items or loot boxes |
| Party Treats: server‑wide +50% coins for 3 min, a gift to everyone present | Paid luck (shiny or rare chance) |
| Supporter game pass (cosmetic) | Paid power (speed, carry, soothe) |
| Private servers | Selling coins at launch |
| | Energy timers, countdown offers, pop‑ups that pressure players |

Prices are suggestions only (Party Treats 49 R$, Supporter 99 R$). Purchase prompts only open when a player taps a buy button; there are no automatic prompts.

## 5. Store page draft

**Title:** Monster Sitters

**Short description:**
> 🍼 Babysit giant baby monsters with friends! Feed them, play with them, tuck them in… before the TANTRUMS start! 💢
>
> 🐟 Bring the right snack, toy, blanket or bath to each baby
> 💢 Ignore them and they stomp the whole room. Soothe tantrums together!
> 📖 Befriend 7 species and find rare shiny babies, just by playing
> 👟 Earn coins for upgrades: faster shoes, gentle hands, lullabies
> 🎁 Daily treats and a Monster of the Day
>
> No loot boxes. Rare monsters can't be bought: they're found by caring.

## 6. Metrics and decisions

| Week | Watch | Decide |
|---|---|---|
| 1 | Funnel steps 1→3, crashes, saves, bounce | Fix onboarding before anything else |
| 2 | D1, session length, ShiftStars by shift | Tune difficulty with the simulator |
| 3–4 | D7, co‑play share, economy sources and sinks | Pick the first content update |
| 5+ | D30, play days per user, revenue per DAU | Continue, change direction, or stop |

**Stop rule:** if D1 stays under 10% after two onboarding iterations, rethink the core loop rather than adding content (official advice: fix the gameplay first).
