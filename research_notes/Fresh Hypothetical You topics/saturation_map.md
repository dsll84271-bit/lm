# Saturation map: "What if you..." animated-explainer niche, June to early December 2026 (pulled 2 Dec 2026)

**When and how the data was pulled**
- **Date:** all YouTube data was pulled live on **2 Dec 2026**, roughly 01:45–02:30 UTC.
- **Search scraper:** a scratchpad extension of the repo scraper `/home/user/lm/whatif/tools/yt_search.py`. The scripts are in `/tmp/claude-0/-home-user-lm/651a2114-acd8-5895-8c7f-3010ce029196/scratchpad/sat/` (`ys.py` for search, `chv.py` for channel `/videos` tabs, `an.py` for the summary). Raw outputs are `b1–b3.txt`, `g1–g3.txt`, `m1.txt` and `c1–c5.txt` in the same folder.
- **Search filters used:**

  | Label | Filter | `sp=` code |
  |---|---|---|
  | **yr** | This year, videos, relevance | `EgQIBRAB` |
  | **mov** | This month, videos, sorted by view count | `CAMSBAgEEAE%3D` |
  | **all** | All time, videos, sorted by view count | `CAMSAhAB` |

  Each premise query took the top 15–20 results.
- **Measured vs estimated:**
  - Views, YouTube's rounded ages ("3w ago") and lengths are as YouTube displayed them. Subscriber counts come from channel headers.
  - **Calendar dates are estimates.** I converted from YouTube's rounded age, with today = 2 Dec 2026. "1w" is about 25 Nov–1 Dec, "2w" about 18–24 Nov, "3w" about 11–17 Nov, "4w" about 4–10 Nov, and "1mo" covers roughly 2 Oct–3 Nov.
  - Exact publish dates were **not** retrievable. Earlier sessions found that watch pages return a captcha, so I did not retry them.
- **Caveats:**
  - YouTube search returns at most about 20 results per query. Real counts of recent uploads are therefore **at least** what is shown. For the busiest premises the true number is higher, because the first page is full.
  - **"This year" relevance results skew heavily to the last 30–45 days.** For most premises, nearly every result is from October–November 2026. I read this as a real signal: the lookalike-channel flood took off in about Oct–Nov 2026. It may also partly be YouTube's recency weighting.
  - The **vidIQ connector needs authorisation** in this session and was not used. There are no search-volume numbers.
- **Corrections to the brief's figures, as of 2 Dec:**
  - Hypo Room "Frozen for 1,000 Years" = **497,262 views, 9:46, "3w ago"**.
  - Glowing Hoodie = **177,955, 8:16, "2w ago"**.
  - Stick Story = **2,611, 7:01, "8d ago"**.
  - Overly Hypothetical = **134, 8:58, "9d ago"**. — [YT search "what if you were frozen for 1000 years", this year](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=EgQIBRAB)
- **Our Ep10 didn't show up.** Hypothetical You's own "Frozen" upload does not appear in that top-20. The channel I could see (@hypotheticalyouanimated, 35 subs) does not list it among its 10 latest uploads either. The latest there is "What If You Had William James Sidis's Brain?" (31 views, 3d). — [YT @hypotheticalyouanimated/videos](https://www.youtube.com/@hypotheticalyouanimated/videos)

---

## 1. Which channels make this format, and what have they uploaded recently?

### Takeaway
The format is now a swarm. The core players are:
- **Big incumbents with the general format:** What If (9M), Life Noggin, now dormant.
- **Fast-rising daily-upload "what if YOU" channels (5K–64K subs):** Hypo Room, IFNation, IFOLOGY, One Small If, Real Aside, ConChaser, Questionverse, DOOMPERK, The Hidden Why, Oddly Elsewhere, Iflord, Suddenly You, What if U click.
- **A long tail of very new, apparently automated clones** (Glowing Hoodie, Overly Hypothetical, Ifcognito, IFinity, Yonderly, Just Imagine if, Not an Extra, and dozens of one-off "If___" names). These post 1–3 videos a day.

Most uploads are from the last 2–6 weeks. Several channels post daily or more often.

### Cited Findings

**Incumbents**
- **What If (@whatifscienceshow), 9M subs:** uploads 20–32 min videos about every 4–7 days. Most are planet/space or society-scale, not second-person. Recent uploads:
  - "What If Your Reaction Time Got 10x Faster?" (94K, 4d). The same slot showed as "What If You Became Superhuman, One Power at a Time" on a second pull, which suggests an A/B title test.
  - "What If Gravity Got 1% Stronger Every Second?" (344K, 1mo)
  - "What If all Glaciers Melted, INSTANTLY (Hour by Hour)" (1M, 1mo)
  - "You Are Alive to Watch the Space Station Fall From the Sky" (1.6M, 2mo)
  - "What if you walked the solar system?" (585K, 2mo)
  - "What If We Moved All 8 Billion People To Mars?" (364K, 3mo)
  - "What If NASA Built a Moon City by 2032?" (298K, 6mo)
  - A livestream, "What If You Woke Up 5 Billion Years in the Future?" (241K, streamed 3w). — [YT @whatifscienceshow/videos](https://www.youtube.com/@whatifscienceshow/videos); [YT search "woke up 1000 years in the future"](https://www.youtube.com/results?search_query=what+if+you+woke+up+1000+years+in+the+future&sp=EgQIBRAB)
- **Life Noggin, 3.12M subs:** effectively dormant. The latest upload is 8 months old, and the last "what if" was "What If All Satellites Exploded?" (11mo). — [YT @lifenoggin/videos](https://www.youtube.com/@lifenoggin/videos)
- **"What If Science":** a search returned only a 19-sub channel (@WhatIfSciencePlus) with no visible uploads. I found no active channel by that name. — [YT channel search](https://www.youtube.com/results?search_query=What+If+Science&sp=EgIQAg%3D%3D)
- **Hypothetically (@HypotheticallyHQ), 344K subs:** POV/"Could you survive" long-form, roughly monthly.
  - "Could You Survive Every Level of Hell? (No AI)" (36K, 6d). The "(No AI)" tag is itself a differentiation signal.
  - "POV: You're an 8 Year Old King in Medieval Times" (108K, 1mo)
  - "Could You Survive the Dinosaur Era?" (234K, 5mo)
  - "What Superpowers Would ACTUALLY Feel Like" (1M, 6mo)
  - "POV: You Wake Up in the Year 2526" (497K, 7mo). — [YT @HypotheticallyHQ/videos](https://www.youtube.com/@HypotheticallyHQ/videos)

**Daily-upload "what if YOU" channels (YouTube rounded figures)**
- **Hypo Room (@thehypotheticalroom), 38.5K subs:** 1 upload a day, 15–24 min.
  - "Reborn as Your Bully's Baby" (41K, 1d)
  - "Infinite IQ in a Mental Hospital" (161K, 3d)
  - "Reborn in the Stone Age, but Remembered Everything" (137K, 5d)
  - "You and Your Crush Got Stuck in a Pool" (87K, 7d)
  - "Infinite IQ on a Hijacked Plane" (407K, 9d)
  - "Your Dad Was Mike Tyson" (97K, 11d)
  - "Crush… Ice Cave" (137K, 12d)
  - "Most Famous GTA 6 Streamer" (15K, 13d)
  - "Humans Never Invented Toilets" (162K, 2w)
  - "Only Man on an Island of 100 Amazons" (997K, 3w)
  - "Men and Women Lived on Different Planets" (547K, 2w)
  - "Were Invisible?" (218K, 4w)
  - "Frozen for 1,000 Years" (497K, 3w). — [YT @thehypotheticalroom/videos](https://www.youtube.com/@thehypotheticalroom/videos); [YT search all-time "frozen 1000 years"](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=CAMSAhAB)
- **Glowing Hoodie (@GlowingHoodie), 686 subs as displayed (header count looks low against its views):** about 1 a day, 8–10 min.
  - "Woke Up When Your Parents Were Kids" (183K, 10d)
  - "Frozen For 1000 Years" (177K, 2w)
  - "Immortal" (12K, 2w)
  - "Future Daughter Called You" (13K, 1d)
  - "Infinite IQ in Prison" (813, 6d)
  - "See Through Walls" (579, 5d)
  - "Woke Up in 1999… Before You Were Born" (1.7K, 4d)
  - "Everyone Could Hear Your Thoughts" (5.4K, 11d)
  - "Nobody Could Lie To You" (2.5K, 2w). — [YT @GlowingHoodie/videos](https://www.youtube.com/@GlowingHoodie/videos)
- **Overly Hypothetical (@OverlyHypothetical), 4 subs:** about 1 a day, almost all under 300 views.
  - It uploaded **"What If You Could Read Minds?" twice** (2d and 6d) and two near-identical "Zero Pain Receptors/Sensitivity" videos (1d, 5d), which is typical of automated recycling.
  - Other titles: "Frozen For 1000 Years" (134), "Stop Time" (67), "Everyone Could Hear Your Thoughts" (836). — [YT @OverlyHypothetical/videos](https://www.youtube.com/@OverlyHypothetical/videos)
- **Stick Story, stickman style:** I couldn't resolve the channel page by handle. Search shows its recent uploads:
  - "Born With an Adult's Brain?" Parts 1–4 (277K / 43K / 20K / 4.1K, 3d to 4h)
  - "Could Breathe Underwater?" (285K, 11d)
  - "Frozen for 1,000 Years" (2.6K, 8d). — [YT search "stick story what if you"](https://www.youtube.com/results?search_query=stick+story+what+if+you&sp=EgQIBRAB)
  - Related: a tutorial titled "FREE & UNLIMITED | Make VIRAL Stick Animations With AI FREE FOREVER" (Jacksons AI, 140K, 1mo) appears in the same results. That is evidence that AI stickman production is being actively taught. — same source
- **IFOLOGY (@IFOLOGYFILMS), 63.9K subs:** 3–4 uploads a day, 9–13 min, including a "Zombie Apocalypse" serial (Parts 7–11 in 4 days).
  - Recent: "Became a Vampire", "Control Electricity", "Control the Weather", "Possess Anyone", "Breathe Underwater" (5.7K, 2d), "Live Forever" (7.8K), "Talk to Animals", "Last Kid on Earth", "Swapped Bodies With Your Dog".
  - Earlier hits found by search: "Stop Time?" (854K, 1mo), "Fly?" (269K, 1mo), "Control Gravity?" (279K), "Turn Invisible?" (189K), "Read Minds?" (105K), "Control Minds" (193K), "Clone Yourself?" (138K), "Shrink 100X?" (205K). — [YT @IFOLOGYFILMS/videos](https://www.youtube.com/@IFOLOGYFILMS/videos); [YT search "could stop time"](https://www.youtube.com/results?search_query=what+if+you+could+stop+time&sp=EgQIBRAB)
- **IFNation (@ifnation-f4z), 32.5K subs:** several a day.
  - "Infinite IQ in a Doomsday Bunker" (1.8M, 4d)
  - "Reborn as Your Ex's Baby" (850K, 6d)
  - "Breathe Underwater Forever" (503K, 3d)
  - "500 Charisma in Prison" (368K, 6d)
  - "Secretly Owned the Company You Work At" (199K, 15h)
  - "Grew 1 Inch Every Time You Said Sorry" (785K, 4w)
  - "500 Charisma" (1.7M, 2w)
  - "Born With Infinite Aura" (1.3M, 8d). — [YT @ifnation-f4z/videos](https://www.youtube.com/@ifnation-f4z/videos); [YT search "infinite iq", this month by views](https://www.youtube.com/results?search_query=what+if+you+had+infinite+iq&sp=CAMSBAgEEAE%3D)
- **One Small If (@onesmallif), 9.82K subs:**
  - "I Can Breathe Underwater. The Coast Guard Keeps Saving Me." (1.1M, 13d)
  - "What If You Could Only Breathe Underwater?" (505K, 9d)
  - "I Walk Through Walls. Only If I Hold My Breath." (53K)
  - "Doubled in Size Every Hour?" (387K, 1mo, plus Part 2 at 85K)
  - "Shrank by Half Every Hour?" (61K)
  - Most other uploads: 4K–35K. — [YT @onesmallif/videos](https://www.youtube.com/@onesmallif/videos)
- **The Hidden Why (@HiddenWhyProject), 5.04K subs:** specific-era time travel.
  - "Woke Up 20,000 Years Ago?" (2M, 1mo)
  - "Ancient Rome?" (158K, 3w)
  - "Aztec Empire?" (97K, 2w)
  - "Viking Age?" (55K, 8d)
  - "Japan in 1750?" (22K, 5d)
  - "Middle of the Black Death?" (1.2K, 10d)
  - "66 Million Years Ago?" (3K, 3w)
  - "Ancient Babylon?" (3.4K, 1d). — [YT @HiddenWhyProject/videos](https://www.youtube.com/@HiddenWhyProject/videos)
- **Real Aside (@RealAside), 9.27K subs:** "…but Could Hear / Understood Everything" and "Reborn as X's Baby" formula, every day. Views below are 4 days to 2 weeks old.
  - "Reborn as Your Little Sister's Baby" (1M)
  - "Biggest Hater's Baby" (617K)
  - "Richest Baby on Earth but Understood Everything" (378K)
  - "Own Little Brother" (368K)
  - "Stuck in the Past When Your Mom Was a Kid" (358K)
  - "Slept 100 Years but Could Hear Everything" (312K, 3w)
  - "Unborn but Could Hear Everything" (251K). — [YT @RealAside/videos](https://www.youtube.com/@RealAside/videos)
- **ConChaser (@ConChaser), 37.4K subs:**
  - "Infinite Luck in Prison" (506K, 5d)
  - "See Winning Lottery Tickets" (476K, 1mo)
  - "Everyone Could See Your Body Fat Percentage" (218K)
  - "Read Minds During a Job Interview" (18K, 4d)
  - "Infinite IQ in the Stone Age" (15K, 1d). — [YT @ConChaser/videos](https://www.youtube.com/@ConChaser/videos)
- **Questionverse (@Questionverse1), 15.5K subs:** "with your crush" formula, 20–23 min.
  - "Stuck in a Bunker With Your Crush" (1.3M, 3w)
  - "Strongest Person in the World" (579K)
  - "Crush… Desert Island" (526K)
  - "Walmart With Your Crush for 30 Days" (430K)
  - "Woke Up 10,000 Years Ago With Your Crush" (338K). — [YT @Questionverse1/videos](https://www.youtube.com/@Questionverse1/videos)
- **DOOMPERK, 27.3K subs:**
  - "Infinite IQ on a Deserted ISLAND" (1.85M, 2w)
  - "Infinite IQ in PRISON" (1.72M, 3w)
  - The rest of its uploads: 3K–51K. — [YT DOOMPERK/videos](https://www.youtube.com/results?search_query=what+if+you+had+infinite+iq&sp=CAMSBAgEEAE%3D)
- **Oddly Elsewhere (@oddlyelswhere), 23.6K subs:**
  - "Last Human on Earth?" (944K, 1mo)
  - "Humans Lived Underwater?" (980K, 1mo, plus Part 2 at 174K)
  - "Could You Survive a Zombie Apocalypse?" (247K)
  - "Could You Rebuild Civilization From Scratch?" (249K, 13d)
  - "Woke Up One Inch Tall?" (18K, 4w). — [YT @oddlyelswhere/videos](https://www.youtube.com/@oddlyelswhere/videos)
- **Iflord (@Iflord), 14.3K subs:**
  - "Immortal?" (1.39M, 1mo)
  - "IQ Doubled Every Day?" (318K, 4w)
  - "Indestructible?" (78K)
  - "Ran Faster Than Sound?" (51K)
  - "Invisible?" (44K)
  - Recent: "Teleport" (794), "Pause Time" (2.1K), "Read Every Mind on Earth" (1.6K), "Clone Yourself" (5.9K). — [YT @Iflord/videos](https://www.youtube.com/@Iflord/videos)
- **The If Lab (@TheIfLab07), 1.67K subs:**
  - "Read Minds?" (829K, 1mo), a one-off outlier
  - The rest: 164–2.6K, including "Woke Up Inside GTA 6?" (351, 5d). — [YT @TheIfLab07/videos](https://www.youtube.com/@TheIfLab07/videos)
- **What if U click (@WhatIfUClick), 7.08K subs:**
  - "Humans Lived for 1,000 Years?" (1M, 2w)
  - "Your Car Fell Into a River?" (274K, 2w)
  - "Whole Life Was Secretly a TV Show?" (86K)
  - "Everyone Slept for 1,000 Years?" (83K)
  - Copies of others' hits within 1–2 weeks: "Woke Up 20,000 Years Ago?" (7.6K, 10d), "66/67 Million Years Ago?" (32K/17K), "Frozen for 100 Years?" (55K, 4w). — [YT @WhatIfUClick/videos](https://www.youtube.com/@WhatIfUClick/videos)
- **Suddenly You (@SuddenlyYouTV), 6.85K subs:**
  - "Knew the Titanic Would Sink and Nobody Believed You?" (358K, 2w)
  - "Born With Infinite IQ?" (53K)
  - "Reborn as Your Teacher's Baby?" (45K)
  - "Infinite IQ on a … Volcano/Train/Submarine"
  - "Frozen for 1,000 Years With Your Crush?" (9.2K, 2w). — [YT @SuddenlyYouTV/videos](https://www.youtube.com/@SuddenlyYouTV/videos)
- **Smaller clones:** Ifcognito (1.72K subs; 3–4 min; its "Frozen for 1,000 Years?" is 408 views, 23h), IFinity (6.15K; crush formula), Yonderly (581; crush/"hot best friend"), Just Imagine if (2.28K; "Imagine If You Grew 1 Meter Every Day" 42K, "Woke Up 1 Millimeter Tall" 21K), Not an Extra (2.03K; "Woke Up in a Zoo in the Year 3026" 466K, 13d), Awaken (26.2K; "Can 2 People Really Restart Humanity?" 5.4M, 1mo; "Last Guy on Earth" 1M; "Last Girl on Earth" 928K), Kian Odyssey (5.06K; "Traveled at the Speed of Light?" 1.95M, 1mo, otherwise 150–900 views). — [YT @IfCognito](https://www.youtube.com/@IfCognito/videos); [YT @IFinity_What](https://www.youtube.com/@IFinity_What/videos); [YT @YonderlyVids](https://www.youtube.com/@YonderlyVids/videos); [YT @JustImagineEverything](https://www.youtube.com/@JustImagineEverything/videos); [YT @NotanExtrafilms](https://www.youtube.com/@NotanExtrafilms/videos); [YT @awaken.studios](https://www.youtube.com/@awaken.studios/videos); [YT @kianodyssey](https://www.youtube.com/@kianodyssey/videos)
- **Top of the wider "what if you" search this month (sorted by views):** game-character life stories from Born in Lore ("What If You Were Born as Ghost?", 6.0M, 13d) and IfYou Films ("Zombie Outbreak: What If YOU Were Patient Zero?", 2.5M, 2w). — [YT search "what if you", this month by views](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D)
- **Policy context (from search-result summaries):**
  - YouTube renamed its "repetitious content" monetisation policy to "inauthentic content" on 15 July 2025. It covers "mass-produced or repetitive" content and content made "with a template with little to no variation across videos". — [YouTube Help, channel monetisation policies](https://support.google.com/youtube/answer/1311392?hl=en)
  - A July 2026 clarification groups non-monetisable content into "generic or repetitive", "unsatisfying", and "AI personas on sensitive topics". It names near-identical videos built heavily on AI/reusable templates. — [TechCrunch, 20 Jul 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/); [Tubefilter, 13 Jul 2026](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/)
  - In January 2026 YouTube terminated or wiped 16 "AI slop" channels with a combined 35M subscribers. — [Tubefilter, 29 Jan 2026](https://tubefilter.com/2026/01/29/youtube-ai-slop-channel-crackdown-bans/)

### Inferences
- **A two-tier market.** A dozen formula-driven channels (Hypo Room, IFNation, Real Aside, Questionverse, DOOMPERK, One Small If, The Hidden Why, Iflord, IFOLOGY, ConChaser, Oddly Elsewhere, Awaken) produce the 100K–2M hits. Dozens of near-zero clones copy their titles within days.
- **The clones are what actually buried our upload.** In the frozen-1,000-years search, 13+ same-premise videos from the last month sit above or around ours.
- **Duplicate self-uploads point to automation.** Overly Hypothetical's double uploads and the 3–4-a-day cadence of IFOLOGY/Ifcognito strongly suggest automated pipelines. These are exactly the "template with little variation" content YouTube's policy targets.
- **This is a positioning opening.** An original, recognisable 3D hero and a "No AI"-style signal (as Hypothetically now uses) is a differentiator. Matching the clones' premises is not.

### Gaps
- No exact publish dates, and no data for videos ranked below the top 20 of each search.
- Subscriber counts for Stick Story, Glowing Hoodie (686 looks implausible against 177K+ views) and Imagine/IMAGINE couldn't be verified. "IMAGINE" ("What If You Were the Only Man Left on Earth", 1.36M, 4w) resolved to an unrelated Portuguese-language channel, so its handle is unknown.
- I found no Reddit thread, Social Blade page or article specifically about the "what if you" animated clone channels. Search returned only general AI-slop coverage.

---

## 2. Which premises recur across several channels in 2026? (ranked by saturation)

### Takeaway
**Almost every classic "what if you" premise has 10–20 second-person uploads from different channels in the last ~6 weeks.** Saturation is the default, not the exception.

Premises fall into three groups:
- **"Hot and flooded":** recent 300K–2M hits followed by a clone wave. Avoid.
- **"Dead":** 10–20 uploads, nobody above about 2K views. Low demand in this format. Avoid, or re-angle heavily.
- **"Gap":** few uploads, but proven demand elsewhere.

**The clone wave lags the original hit by about 1–3 weeks.**

### Cited Findings
Counting method: second-person titles on the same core premise, uploaded within about 6 months, within the top 15–20 "This year" results, from distinct channels. A full first page means the real count is higher. The "max" column is the biggest on-premise video in the window. All counts come from the "this year" relevance searches linked in each row (`sp=EgQIBRAB`). Raw data is in `scratchpad/sat/b1–b3.txt` and `g1–g3.txt`.

**Tier A: flooded AND recently hit (skip)**

| Premise | On-premise uploads (≤6 mo) / channels | Biggest recent (views, channel, age) |
|---|---|---|
| Last person / last human / last man/girl on Earth | 17 / 15 (7 over 100K) | IMAGINE "Only Man Left on Earth" 1.36M (4w); Oddly Elsewhere 944K (1mo); Awaken "Last Girl" 928K and "Last Guy" 1M (1mo); Hardy Humans 554K (10d); IFBEYOND 384K (3w); IfYou Films 199K (4w); IFOLOGY "Last Kid" (3d); IFNation "Infinite IQ as the Last Person" 36K (14h) — [YT](https://www.youtube.com/results?search_query=what+if+you+were+the+last+person+on+earth&sp=EgQIBRAB) |
| Woke up 1,000 years in the future / frozen 1,000 years | 19 / 18 (frozen exact-title alone: 13+ in about 4 weeks) | Hypo Room 497K (3w); Not an Extra "Zoo in the Year 3026" 466K (13d); Oddline 137K (3w); TIMEDROP 100K (2w); Glowing Hoodie 178K (2w); Yonderly 74K (2w) — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+1000+years+in+the+future&sp=EgQIBRAB) |
| Breathe underwater | 20 / 18 (6 over 100K, all ≤1 month) | One Small If 1.1M (13d) and 505K (9d); Ifvincible 506K (8d); IFNation 503K (3d); Simply Curious 287K (1mo); Stick Story 285K (11d); WHAT IF HAPPENED 150K (2d); Real Aside 91K (2d) — [YT](https://www.youtube.com/results?search_query=what+if+you+could+breathe+underwater&sp=EgQIBRAB) |
| Woke up in the Ice Age / Stone Age / "20,000 years ago" | 19 / 19 and 18 / 18 | The Hidden Why 2.08M (1mo), then copies: Hypo Room "Reborn in the Stone Age" 138K (5d), Ifique 19K, ConChaser 15K (1d), What if U click 7.6K (10d), Ifcognito 7.8K (5d), Just Imagine if 3.3K (7d) — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+the+ice+age&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+the+stone+age&sp=EgQIBRAB) |
| Read minds / hear thoughts | 15 / 14 (4 over 100K) | The If Lab 830K (1mo); Ifinite 205K (1mo); IFOLOGY 105K and "Control Minds" 193K; Ifverse "Mentalist" 98K; plus Glowing Hoodie, Overly Hypothetical (twice), Ifcognito "Everyone Could Hear Your Thoughts", IFNation "Mom Could Hear Your Thoughts" 89K — [YT](https://www.youtube.com/results?search_query=what+if+you+could+read+minds&sp=EgQIBRAB) |
| Invisible | 20 / 20 (3 over 100K) | IFinity 721K (1mo); Hypo Room 218K (4w); IFOLOGY 189K (1mo); What If Goggles 89K (3w); Chargd 67K; Gus Maybe 46K; Iflord 44K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+invisible&sp=EgQIBRAB) |
| Immortal / live forever | 18 / 18 | Iflord 1.39M (1mo); Ramy Rooma "Immortal Snail" 171K; Manifesting 112K; Glowing Hoodie 12K (2w); WhatIfVerse 10K; IFOLOGY "Live Forever" 7.8K (2d) — [YT](https://www.youtube.com/results?search_query=what+if+you+were+immortal&sp=EgQIBRAB) |
| Stop / pause / rewind time | 19 / 18 | IFOLOGY 854K (1mo); What If Logic 439K (3mo); LowPoly-whatifs 22K; Iflord "Pause Time" 2.1K (7d); Overly Hypothetical "Rewind 10 Seconds"; IFinity "Rewind 10 Seconds"; Not an Extra "Pause People" — [YT](https://www.youtube.com/results?search_query=what+if+you+could+stop+time&sp=EgQIBRAB) |
| Grow / shrink with a rule (1 inch per X, double every hour, grow 1 m a day) | 12–15 / 11–15 | IFNation "Grew 1 Inch Every Time You Said Sorry" 785K (4w); Just Imagine if "Every Human Woke Up 1 cm Tall" 560K; What1fy "Pick Your Height Every Morning" 457K (2w); One Small If "Doubled in Size Every Hour" 387K; InkEric 138K; Brain Cipher 120K; Benchmark Data 92K; Just Imagine if "Grew 1 Meter Every Day" 42K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+giant&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+1+inch+tall&sp=EgQIBRAB) |
| Deserted island (often "with your crush" or "infinite IQ") | 20 / 19 | DOOMPERK "Infinite IQ on a Deserted Island" 1.85M (2w); PlanetIF 369K; Questionverse 526K; others under 1.4K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+stranded+on+a+deserted+island&sp=EgQIBRAB) |

**Tier B: flooded, moderate hits (skip unless the angle is radically different)**

| Premise | Uploads / channels | Biggest recent |
|---|---|---|
| Shrank to ant size / 1 inch | 20 / 20 | Rudy Finch 123K (11d); IfLore "Shrunk to 1 Inch in Your Crush's Backpack" 80K; LegendBro 6.5K; Happens To You 4.8K; Oddly Elsewhere "One Inch Tall" 18K; Just Imagine if "1 Millimeter Tall" 22K (3d) — [YT](https://www.youtube.com/results?search_query=what+if+you+shrank+to+the+size+of+an+ant&sp=EgQIBRAB) |
| Swallowed by a whale | 16 / 16 | LivingZoo (science, not second-person animation) 1.38M (3mo); DJLovesEverything 123K (1mo); Ifarious 14K (4w); 13 more under 2K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+swallowed+by+a+whale&sp=EgQIBRAB) |
| Could fly / fly faster than a jet | 13 / 13 | IFOLOGY 269K (1mo) and "Control Gravity" 279K; Ifinite 28K; Ifsphere 6.2K — [YT](https://www.youtube.com/results?search_query=what+if+you+could+fly&sp=EgQIBRAB) |
| Titanic | 18 / 18 | Suddenly You 358K (2w); Ifictional "Saved the Titanic" 108K (1mo); "Infinite IQ on the Titanic" (What If, But Worse; The What If Files); about 15 under 400 — [YT](https://www.youtube.com/results?search_query=what+if+you+were+on+the+titanic&sp=EgQIBRAB) |
| Dinosaur era / 66 million years ago | 20 / 20 | Hypothetically 234K (5mo); What if U click 32K and 18K (2w); The Hidden Why 3K; WHAT "Day the Dinosaurs Died" (1d) — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+the+age+of+dinosaurs&sp=EgQIBRAB) |
| Clone yourself | 13 / 13 | IFOLOGY 138K; Jeremy Bearimy 39K; The Spiral Card 34K; StewyVerse 29K; Iflord 5.9K — [YT](https://www.youtube.com/results?search_query=what+if+you+had+a+clone&sp=EgQIBRAB) |
| Lived 1,000 years / everyone slept 1,000 years / slept 100 years | 18 / 18 and 11 / 11 | What if U click "Humans Lived for 1,000 Years" 1.02M (2w); Real Aside "Slept 100 Years but Could Hear Everything" 312K (3w); IfLoop "Everyone on Earth Slept for 1000 Years" 277K (1mo) — [YT](https://www.youtube.com/results?search_query=what+if+you+lived+for+1000+years&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+slept+for+100+years&sp=EgQIBRAB) |
| Speed of light | 10 / 10 | Kian Odyssey 1.95M (1mo; a one-off outlier); Manifesting 412K — [YT](https://www.youtube.com/results?search_query=what+if+you+traveled+at+the+speed+of+light&sp=EgQIBRAB) |
| Woke up as / turn into an animal or cat | 12 / 12 | OnePowerAway "Woke Up as a CAT" 179K (2w); WhatIf "Turn Into ANY Animal" 172K (3w); Maybeverse 104K — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+as+an+animal&sp=EgQIBRAB) |
| Zombie apocalypse | 8 / 7 (plus IFOLOGY's 11-part serial) | IFOLOGY 280K; Stay Alive Stories 91K; IfYou Films "Patient Zero" 2.5M (2w) — [YT](https://www.youtube.com/results?search_query=what+if+you+survived+a+zombie+apocalypse&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D) |

**Tier C: "dead" premises (flooded with AI uploads, near-zero demand in this format)**

| Premise | Uploads / channels | Max views |
|---|---|---|
| Stranded on Mars | 18 / 18 | 213 — [YT](https://www.youtube.com/results?search_query=what+if+you+were+stranded+on+mars&sp=EgQIBRAB) |
| Struck by lightning | 20 / 20 | 170 — [YT](https://www.youtube.com/results?search_query=what+if+you+were+struck+by+lightning&sp=EgQIBRAB) |
| Fell into a volcano | 15 / 15 | 94 — [YT](https://www.youtube.com/results?search_query=what+if+you+fell+into+a+volcano&sp=EgQIBRAB) |
| Fell into the Sun | 13 / 13 | 2.6K — [YT](https://www.youtube.com/results?search_query=what+if+you+fell+into+the+sun&sp=EgQIBRAB) |
| Fell through the Earth | 14 / 14 | 1.6K — [YT](https://www.youtube.com/results?search_query=what+if+you+fell+through+the+earth&sp=EgQIBRAB) |
| Woke up 100 years in the future | 17 / 17 | 1K — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+100+years+in+the+future&sp=EgQIBRAB) |
| Woke up in Ancient Rome | 20 / 19 | 5K in search (The Hidden Why's Rome video, 158K, didn't rank in this query) — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+ancient+rome&sp=EgQIBRAB) |
| Black hole | 18 / 18 | 13K for animated second-person (BBC podcast 35K) — [YT](https://www.youtube.com/results?search_query=what+if+you+fell+into+a+black+hole&sp=EgQIBRAB) |
| Never slept | 19 / 19 | 92K (DJLovesEverything, 3mo); the rest under 28K — [YT](https://www.youtube.com/results?search_query=what+if+you+never+slept&sp=EgQIBRAB) |
| Mariana Trench | 20 / 20 | MostlyTeeth and Depth 227K (3w); the rest under 600. (The 2.57M xkcd "bowling ball" isn't second-person.) — [YT](https://www.youtube.com/results?search_query=what+if+you+fell+into+the+mariana+trench&sp=EgQIBRAB) |
| Woke up in medieval times | 17 / 17 | Doll Theory "Woke Up in 1348 With Your 2026 Memories" 43K (7d); the rest under 600 — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+medieval+times&sp=EgQIBRAB) |
| Woke up in Ancient Egypt | 18 / 18 | What If Jar 53K (2w); the rest under 7K — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+ancient+egypt&sp=EgQIBRAB) |
| Backrooms | 14 / 13 | IFOLOGY 38K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+trapped+in+the+backrooms&sp=EgQIBRAB) |

**The 2026 twist formulas are themselves saturating**
- **"Infinite IQ in [place]":** 20 results, 12 channels, all in the last 30 days. DOOMPERK ×2, IFNation, What If Effect, Hypo Room, Suddenly You ×4, ConChaser, Glowing Hoodie, Darkmere, What If, But Worse, What If You – Lives. — [YT](https://www.youtube.com/results?search_query=what+if+you+had+infinite+iq&sp=CAMSBAgEEAE%3D)
- **"Reborn as your [X]'s baby":** Real Aside ×4, IFNation ×2, Hypo Room, Suddenly You, Not an Extra ×2, Whiffle, GLITCHLUCK, One Small If, all within about 2 weeks. — [YT](https://www.youtube.com/results?search_query=what+if+you+were+reborn+as&sp=CAMSBAgEEAE%3D)
- **"…with your crush":** at least 10 channels. Questionverse, IFinity, Yonderly, Suddenly You, Hypo Room, DOOMPERK, Ifcognito, Curious Guy (3.39M), Zack Mils (1.33M), Miko (1.71M). — [YT](https://www.youtube.com/results?search_query=what+if+you+crush&sp=CAMSBAgEEAE%3D)
- **"…but could hear / understood everything":** 14 channels in the last month. — [YT](https://www.youtube.com/results?search_query=but+could+hear+everything&sp=CAMSBAgEEAE%3D)

**The clone lag is observable**
- Frozen 1,000 years: Hypo Room 497K at 3w, then Glowing Hoodie at 2w, Stick Story at 8d, Overly Hypothetical at 9d, Ifcognito at 23h.
- Breathe underwater: One Small If 1.1M at 13d, then Stick Story 11d, Ifvincible 8d, IFNation 3d, IFOLOGY 2d, Real Aside 2d.
- 20,000 years ago: The Hidden Why 2M at 1mo, then What if U click 10d, Ifcognito 5d, Hypo Room 5d. — sources as in the tables above

**Older mega-hits (pre-June 2026, evergreen ceilings)**
- What If "Swallowed by a Whale and Spent 24 Hours Inside?" 16.4M (7y)
- Meet Arnold "What If the Whale Swallowed You Alive?" 19.7M (9y)
- BRIGHT SIDE "What If Everyone Slept for 1000 Years And Then Woke Up" 23.6M (6y)
- What If "Everyone Froze for 1,000 Years?" 2.17M (6y)
- BRIGHT SIDE "Last Person on Earth" 7.5M (7y)
- What If "LAST Person on Earth for 10 Years?" 6.3M (7y)
- Kurzgesagt "The Last Human" 15.2M (4y)
- Infographics Show "1000 feet (300 m) Tall?" 1.41M (6y)
- Vsauce3 "What Would Happen if You Were Shrunk?" 3.46M (11y)
- What If "Shrunk 1cm Every Second?" 1.21M (1y)
- Meet Arnold "Invisible for 24 Hours?" 5.69M (5y) — [YT all-time searches, e.g. whale](https://www.youtube.com/results?search_query=what+if+you+were+swallowed+by+a+whale&sp=CAMSAhAB); [frozen](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=CAMSAhAB); [last person](https://www.youtube.com/results?search_query=what+if+you+were+the+last+person+on+earth&sp=CAMSAhAB); [100 m tall](https://www.youtube.com/results?search_query=what+if+you+were+100+meters+tall&sp=CAMSAhAB); [shrank](https://www.youtube.com/results?search_query=what+if+you+shrank+to+the+size+of+an+ant&sp=CAMSAhAB); [invisible](https://www.youtube.com/results?search_query=what+if+you+were+invisible&sp=CAMSAhAB)

### Inferences
**Saturation ranking, most to least saturated (my judgement from the counts and recency above):**
1. Last person on Earth
2. Frozen / woke up 1,000 years later
3. Breathe underwater
4. Infinite IQ in X (formula)
5. Reborn as X's baby (formula)
6. With your crush (formula)
7. Ice Age / Stone Age / 20,000 years ago
8. Read minds / hear thoughts
9. Invisible
10. Immortal
11. Stop / pause time
12. Grow / shrink by a rule
13. Deserted island
14. Shrink to ant size
15. Titanic
16. Swallowed by a whale
17. Could fly
18. Dinosaurs
19. Clone
20. Lived 1,000 years / slept 100 years

**The dead list** (Mars, lightning, volcano, Sun, through the Earth, 100 years in the future, generic Rome/Egypt/medieval, black hole, Mariana) shows AI channels mass-producing "science-y" premises that nobody is clicking in this format.

**Timing rule:** any premise that a top channel turned into a 300K+ hit in the last 3 weeks will have 5–15 copies within the following 3 weeks. Picking from "what's hot right now" guarantees we arrive in the middle of the clone wave. That is exactly what happened with Ep10.

### Gaps
- Counts are capped by YouTube's first page (about 20) and depend on query wording. Different phrasing ("got swallowed", "inside a whale") would surface more uploads, so the true supply is understated.
- I couldn't separate genuinely AI-generated from human-made channels. "Apparently AI-assisted" is an inference from cadence, duplicates and the stick-animation tutorial, not a verified fact.
- No search-volume data (vidIQ not authorised; Google Trends not used), so demand is inferred from views on what ranks.

---

## 3. Which of our own past topics are saturated?

### Takeaway
**All eight of our past premises are saturated right now.** Each has 12–20 recent second-person uploads from different channels. Six of the eight had a 100K+ video in the last ~2 months, and the other two (100 m tall, video game) have a dense crowd of rule-based or "inside GTA 6" variants. None of these should be re-done as a straight premise in the next few months.

### Cited Findings

| Our topic | Recent second-person uploads (≤6 mo, distinct channels, top-20 cap) | Recent big hits | Verdict |
|---|---|---|---|
| Read minds | 15 / 14 | The If Lab 830K (1mo); Ifinite 205K; IFOLOGY 105K; Overly Hypothetical posted it twice in Nov — [YT](https://www.youtube.com/results?search_query=what+if+you+could+read+minds&sp=EgQIBRAB) | Saturated (tier A) |
| Invisible | 20 / 20 | IFinity 721K; Hypo Room 218K; IFOLOGY 189K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+invisible&sp=EgQIBRAB) | Saturated (tier A) |
| Shrank to ant size | 20 / 20 | Rudy Finch 123K (11d); IfLore 80K (12d) — [YT](https://www.youtube.com/results?search_query=what+if+you+shrank+to+the+size+of+an+ant&sp=EgQIBRAB) | Saturated (tier B) |
| Could fly | 13 / 13 | IFOLOGY 269K (1mo) — [YT](https://www.youtube.com/results?search_query=what+if+you+could+fly&sp=EgQIBRAB) | Saturated (tier B) |
| Swallowed by a whale | 16 / 16 | DJLovesEverything 123K (1mo); LivingZoo science doc 1.38M (3mo); old ceilings 16–20M — [YT](https://www.youtube.com/results?search_query=what+if+you+were+swallowed+by+a+whale&sp=EgQIBRAB) | Saturated, and the evergreen ceiling is owned by What If / Meet Arnold |
| Woke up 100 m tall | 12 / 12 (mostly rule variants: "grow 1 m every day", "10x every night", "pick your height") | What1fy 457K; Benchmark Data 92K; Just Imagine if 42K; Alternate You 28K — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+100+meters+tall&sp=EgQIBRAB) | Saturated in variant form |
| Woke up inside a video game | 15 / 15, plus a GTA 6 cluster (The If Lab, Ifcognito, Just Imagine if, Hypo Room, Suddenly You) | His Story "I Got Sucked Into A Video Game" 2.26M (2mo); the rest mostly under 2K — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+inside+a+video+game&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+gta+6&sp=EgQIBRAB) | Saturated |
| Frozen 1,000 years | 13+ exact-title uploads in about 4 weeks | Hypo Room 497K; Glowing Hoodie 178K; Yonderly 74K; What if U click "100 Years" 55K — [YT](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=EgQIBRAB) | Most saturated of all |

### Inferences
- Our back catalogue is entirely "evergreen superpower/size/time" premises: the exact pool the clone channels draw from. Re-uploading or re-titling them is unlikely to help.
- Re-using them only makes sense as a **specific, real-world-anchored angle no clone has**, for example a real whale species and a real event, or a real person who was shrunk/frozen in fiction vs science. Even then, run the check in section 5 first.

### Gaps
- I didn't check whether our own older uploads (Ep3–Ep9) still get search traffic. That needs YouTube Studio access.

---

## 4. Are there premise TYPES that do well but are underserved?

### Takeaway
Gaps exist where **proven demand** (big views on adjacent, non-clone channels or one-off hits) meets **thin second-person animated supply**. The clearest are:
1. **Specific-era/specific-place time travel beyond Rome and Egypt.** The Hidden Why proves demand, but obscure eras still have few uploads.
2. **"Born in [specific country/system]".** One 4M hit and only about 4 English uploads.
3. **"Your life as [a specific job or rank]".** It does well as a separate format but is rarely done as a second-person animated story.
4. **Real historical disasters seen "from inside".** Documentary channels get millions; the what-if clones get under 2K, and there are few of them.
5. **Specific-animal life stories.** Strong in "every rank" form, thin in second-person animation.

News-driven hooks (GTA 6) are *not* a gap for this format: many channels jumped on them with tiny results.

### Cited Findings
- **Specific era / place time travel (demand proven, supply rising)**
  - The Hidden Why: "20,000 Years Ago" 2M, "Ancient Rome" 158K, "Aztec Empire" 97K, "Viking Age" 55K, "Japan in 1750" 22K. — [YT @HiddenWhyProject](https://www.youtube.com/@HiddenWhyProject/videos)
  - Doll Theory "Woke Up in 1348 With Your 2026 Memories" 43K (7d). — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+medieval+times&sp=EgQIBRAB)
  - Awaken "Woke Up in the 1500s With a Fully Charged iPhone" 10K (13d). — [YT @awaken.studios](https://www.youtube.com/@awaken.studios/videos)
  - The generic versions (Rome 20 uploads, Egypt 18, medieval 17, Black Death) are already crowded with near-zero clones. — [YT](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+ancient+rome&sp=EgQIBRAB)
- **"Born in [country]"**
  - ¿Y si? "What If You Were Born in North Korea?" 4.07M (1mo).
  - Only Milo Whatsit (14K), Ifosmos (468), Nine Lives Deep (58) and a 35-min Beyond The Border video (3.1K) are other recent English second-person uploads.
  - "Born in Weimar Germany" (CrashPoint, 351) and "Born in 1900" (Bygone America, 86K, 40 min) suggest the pattern extends to eras. — [YT](https://www.youtube.com/results?search_query=what+if+you+were+born+in+north+korea&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+born+in+1900&sp=EgQIBRAB)
- **Specific jobs**
  - "Your Life as Every Firefighter Rank" (The Ranks, 1.7K, 5mo) and "Your Life as a Medieval Knight" (POVrank, 124K, 4mo) show an adjacent "life as / every rank" format.
  - Second-person "what if you" job stories are almost absent:
    - firefighter: 13 results, max 1.7K
    - lighthouse keeper: one crush-formula video, 200 views; a real-person documentary "I Survived The Philippines' Loneliest Job" has 118K (2d)
    - oil rig: horror narrations and real-worker vlogs, 72K–279K, with no animated second-person version found. — [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+firefighter&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+lighthouse+keeper&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+worked+on+an+oil+rig&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+medieval+knight&sp=EgQIBRAB)
- **Specific animals**
  - The Animal Person "Your Life as Every Bee Hive Rank" 638K (6mo). OnePowerAway "Woke Up as a CAT" 179K (2w).
  - Second-person octopus, sloth and tardigrade uploads are few and small: octopus 389/347; sloth 241; tardigrade 152–3.96K, plus a mascot series "Tough Little Tardi" at 20K. — [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+bee&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+an+octopus&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+tardigrade&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+a+sloth&sp=EgQIBRAB)
- **Real disasters and events "from inside"**
  - Documentary demand is large: Deconstructed "What Actually Happened To The Hindenburg" 3.25M (5mo); Scary Interesting "Deadliest Stretch of Ice on Mount Everest" 1.12M (1mo); MrBeast "7 Days Stranded in The Arctic" 153M (6mo).
  - Second-person animated supply is thin and small:
    - Chernobyl: top 1.5K
    - Pompeii: top 160
    - Apollo 13: "4th Person on Apollo 13" 207
    - Hindenburg: no second-person what-if found
    - Black Death: about 4 uploads, top 1.2K
  - The exception is the Titanic, where twist angles hit: Suddenly You 358K, Ifictional 108K. — [YT](https://www.youtube.com/results?search_query=what+if+you+were+on+the+hindenburg&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+lived+in+chernobyl&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+at+pompeii&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+on+apollo+13&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+climbed+mount+everest&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+were+on+the+titanic&sp=EgQIBRAB)
- **News-driven, the counter-example**
  - GTA 6 is the biggest gaming story this month (MrBeast Gaming "If You Steal a Car in GTA 6, I'll Pay For It!" 44.3M, 10d).
  - What-if channels' GTA 6 tie-ins are small: Hypo Room "Most Famous GTA 6 Streamer" 15K; Just Imagine if "Only Person in the World With GTA 6" 4.5K; The If Lab "Woke Up Inside GTA 6" 351; Ifcognito "Became Jason in GTA 6" 320.
  - What If's news-anchored "You Are Alive to Watch the Space Station Fall From the Sky" got 1.6M, but on a 9M-sub channel. — [YT](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D); [YT @thehypotheticalroom](https://www.youtube.com/@thehypotheticalroom/videos); [YT @JustImagineEverything](https://www.youtube.com/@JustImagineEverything/videos); [YT @whatifscienceshow](https://www.youtube.com/@whatifscienceshow/videos)
- **Probes with no second-person supply found**
  - "what if you were on artemis 2" returned 0 results.
  - "lived on the moon" had 5 second-person uploads, max 101. — [YT](https://www.youtube.com/results?search_query=what+if+you+were+on+artemis+2&sp=EgQIBRAB); [YT](https://www.youtube.com/results?search_query=what+if+you+lived+on+the+moon&sp=EgQIBRAB)

### Inferences
- **The working formula among winners is "classic premise + rule/twist + specific setting".** Examples: "Infinite IQ in a Doomsday Bunker", "Breathe underwater but family lives on land", "Knew the Titanic would sink and nobody believed you". The clones copy the full title within days, so the defensible edge is *specificity that's expensive to copy*: real places, real dates, real people, a recurring original hero.
- **The best-fit gap for Hypothetical You** (original 3D hero, 7–9 min, and a channel already moving toward real-person stories) is **"YOU, inside a specific real event or place, minute by minute"**. Examples:
  - a real disaster or expedition: Hindenburg, Apollo 13, the 1888 Schoolhouse Blizzard, Shackleton's Endurance
  - a specific era-city pairing: Japan 1750, Tenochtitlan 1519, London 1666 fire
  - a specific real job: lighthouse keeper in 1900, smoke jumper, ISS crew

  Search shows demand for these subjects (documentaries with 1–3M views) and almost no animated second-person supply. This is an inference; demand in *this* format isn't proven except for The Hidden Why's era series and Suddenly You's Titanic.
- **Avoid "dead" science premises** (Mars, Sun, volcano, lightning) even though they look "unique": many channels have tried them and nobody watches.
- **Specific-animal "life as" stories** are a secondary gap, best as a ranked or lifecycle structure (the bee-hive-ranks pattern), not "woke up as".

### Gaps
- Underserved ≠ in demand. Low supply plus low views for Pompeii/Chernobyl/Apollo 13 could mean no demand in this format. I couldn't get search-volume data to separate those.
- I didn't test seasonal or holiday hooks (Christmas/New Year premises for December 2026).

---

## 5. A practical originality-check method before choosing each topic

### Takeaway
Run a **5-minute, 4-search check** on YouTube using fixed filter URLs. Do it twice: when choosing the topic, and again on upload day (because of the 1–3-week clone lag).

**Skip the topic if any one of these is true:**
- **(a)** 2+ same-premise uploads from different channels in the last 30 days.
- **(b)** Any same-premise upload with 100K+ views in the last 60 days.
- **(c)** 10+ same-premise uploads this year with none above about 5K (a dead premise).

**Go** when the last 30 days show 0–1 same-premise uploads, and there's evidence of demand somewhere: an older evergreen hit above 1M, or a documentary or adjacent-format hit.

These thresholds are my recommendation, derived from the data above. They are not an industry standard.

### Cited Findings
- **YouTube's own filters, reproducible as URLs** (all used in this research). Replace `QUERY` with `+`-joined words. Filters: Upload date (Today / This week / This month / This year); Sort by (Relevance / Upload date / View count).

  | Filter | URL |
  |---|---|
  | This month, relevance | `https://www.youtube.com/results?search_query=QUERY&sp=EgQIBBAB` |
  | This month, by views | `https://www.youtube.com/results?search_query=QUERY&sp=CAMSBAgEEAE%3D` |
  | This year, relevance | `https://www.youtube.com/results?search_query=QUERY&sp=EgQIBRAB` |
  | This year, by upload date | `https://www.youtube.com/results?search_query=QUERY&sp=CAISBAgFEAE%3D` |
  | All time, by views | `https://www.youtube.com/results?search_query=QUERY&sp=CAMSAhAB` |

  — e.g. [this-month-by-views "what if you"](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D)
- **Our repo already has a scraper** (`/home/user/lm/whatif/tools/yt_search.py`). The scratchpad extensions (`sat/ys.py` with `sp` presets yr/mo/mov/yrv/yrd/all; `sat/an.py`, which counts uploads ≤6 months and ≤30 days per query and lists the top 7 by views; `sat/chv.py`, which lists a channel's latest uploads with views and age) did the whole check for 60+ premises in a few minutes. Same session as this research.
- **Free outlier tools found (vendor descriptions, from search summaries only):**
  - "Outlier Finder by moreoften.io", a Chrome extension that scores each video's views against the channel's rolling median (updated 14 May 2026). — [Chrome Web Store](https://chromewebstore.google.com/detail/outlier-finder-by-moreoft/imgmnknjidpeobiendpcmemojjmmcich)
  - touhfa.art's free Outlier Finder: takes a channel URL and flags videos far above the channel's baseline across the last 100 uploads. — [touhfa.art tool](https://touhfa.art/tools/youtube-outlier-finder/)
  - Paid or usage-priced alternatives: OutlierKit, and Apify actors from about $2.40–$5.60 per 1,000 videos. — [OutlierKit comparison (vendor blog)](https://outlierkit.com/blog/best-youtube-outlier-finder-tools); [Apify actor](https://apify.com/datascoutlab/youtube-outlier-finder)
  - I found no free tool that directly checks "has this exact idea been done recently". Keyword search with date filters is the practical method. — same sources
- **vidIQ** (keyword research, outliers, competitor tracking) is connected to this workspace but **needs authorisation** before use.

### Inferences
**Recommended checklist, run when shortlisting and again on upload day:**
1. **Exact-title search, "This month, sort by View count"** (`sp=CAMSBAgEEAE%3D`). Use our planned title without the question mark. Then run **2–3 synonym variants**, for example:
   - frozen / cryo-sleep / "woke up 1,000 years later" / "slept 1,000 years"
   - shrank / shrunk / "1 inch tall" / "size of an ant"
   - swallowed / "inside a whale"

   Count same-premise uploads from different channels and note the top view count.
2. **Same queries, "This year, sort by Upload date"** (`sp=CAISBAgFEAE%3D`). This shows how fast new copies are arriving. Three or more in the last 7 days means a clone wave is underway: skip.
3. **"All time, sort by View count"** (`sp=CAMSAhAB`). Find the evergreen ceiling.
   - A 1M+ hit that's 1+ years old, with nothing recent, is the best signal: a proven premise not currently contested.
   - If the ceiling is owned by What If / Bright Side / Kurzgesagt, we need a clearly different angle.
4. **Watch-list scan**, about 1 minute. Open `/videos` for the clone leaders: Hypo Room, IFNation, One Small If, Real Aside, The Hidden Why, IFOLOGY, Questionverse, DOOMPERK, ConChaser, Iflord, Oddly Elsewhere, Awaken. Any premise on which one of them hit 300K+ in the last 3 weeks goes on a **6-week blackout list**: copies arrive within 1–3 weeks, and we need about a week to produce.
5. **Thresholds:**
   - Skip if (a) 2+ different-channel same-premise uploads in 30 days, (b) any 100K+ same-premise upload in 60 days, (c) 10+ uploads this year all under about 5K (a dead premise), or (d) the premise is on the blackout list.
   - Go if there are 0–1 same-premise uploads in 30 days *and* a demand signal: an all-time hit above 1M, a documentary or adjacent-format hit above 100K, or rising autocomplete.
6. **Title-uniqueness pass:** even on an open premise, make the title include a **specific noun the clones won't have**: a real place, year, person, number or species. For example "What If You Were Inside the Hindenburg's Last 34 Seconds?" rather than "What If You Were on a Burning Airship?". This also keeps us clear of the "template with little variation" monetisation risk.

**Tooling:**
- YouTube filter URLs (free)
- our `yt_search.py` and the `sat/` scripts (free; a cron-able weekly "premise radar" could run the same 60 queries and diff the counts)
- moreoften.io extension (free) for outlier spotting on the watch-list channels
- vidIQ once authorised, for search-volume numbers

### Gaps
- The thresholds aren't validated against our own channel's results. Revisit after 3–4 uploads chosen this way.
- There is no free source of YouTube search-volume numbers in this session, so step 5's "demand signal" relies on view counts, not query volume.
