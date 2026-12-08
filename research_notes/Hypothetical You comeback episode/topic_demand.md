# Demand vs competition for second-person "What if you..." topics (Hypothetical You comeback episode), pulled 30 Nov 2026

**When and how the data was pulled**
- **YouTube autocomplete:** pulled 30 Nov 2026, 16:40–16:41 UTC. Source was YouTube's own suggest endpoint (`www.youtube.com/complete/search?client=youtube&ds=yt`), called once with `gl=us` and once with `gl=gb`. This is the same method as `research_notes/Next banger case file/youtube_trending_search.md`.
- **YouTube search results:** pulled 30 Nov 2026, 16:41–16:49 UTC, using the repo scraper's extended copy (`yts2.py` + `batch.py`; `gl=US&hl=en`). Two kinds of filter were used:
  - "This month + sort by popularity" (`sp=CAMSBAgEEAE%3D`, written as **mo/pop** below).
  - "This year + popularity" (`sp=CAMSBAgFEAE%3D`, **yr/pop**) or plain relevance (`sp=EgIQAQ%3D%3D`, **rel**), used to see all-time ceilings.
- **Subscriber counts** come from each channel's own page header.
- **Channel upload lists** (to check whether a breakout repeats) were pulled at 16:47 UTC.
- **Raw dumps** are in the session scratchpad: `/tmp/claude-0/-home-user-lm/651a2114-acd8-5895-8c7f-3010ce029196/scratchpad/hy/` (`ac1.txt`, `ac2.txt`, `qa.out` to `qk.out`, `chv1.out`).

**Measured vs estimated**
- **Measured** (YouTube's own figures at pull time): view counts, rounded upload ages, video lengths, rounded subscriber counts, and autocomplete lists.
- **Estimated, marked "est.":** views/day = views ÷ nominal age (1w = 7 d, 2w = 14, 3w = 21, 4w = 28, 1mo = 30). YouTube rounds ages down, so these are upper bounds.
- **"x subs"** = views ÷ current subscribers. It's a rough outlier signal, not vidIQ's "vs channel average".
- **Demand and competition scores** (1–5) are my judgement from these numbers.

**Caveats**
- The egress IP looks non-US/UK, so the results include some Spanish, Russian, Turkish and Indian channels. They are kept only where the title is English.
- YouTube's Trending page is retired, and Google Trends and vidIQ were not available (vidIQ needs authorisation in this session). So there are **no search-volume numbers**. Demand is inferred from autocomplete plus views on what ranks.
- A few searches returned empty pages on the first try (throttling) and were re-run. "what if the sun disappeared" stayed empty.
- The prior case-file note already covers Pearl Harbor, the Vietnam draft lottery, Zack D. Films and similar topics. Those findings are referenced, not repeated.

---

## 1. Which second-person formats are getting outsized views right now (last ~30 days) on channels under ~100K subscribers?

### Takeaway
Six second-person families are producing 100x+ outliers on channels under 15K subs right now:

1. **"What If You Woke Up [N years ago / in (era)]"**: The Hidden Why's Ice Age video got 2.06M on 4.91K subs.
2. **"What If You Were the Last Person on Earth"**: IMAGINE 1.36M, Ifora 600K in 5 days, IFBEYOND 375K on 812 subs.
3. **"What If It Was [extreme] for 10 Years / You Spent 10 Years in a Bunker"**: Your Other Life, 0.3–1.4M every time.
4. **"What If You Were Born With Infinite IQ / Aura"** and **"Reborn as your X's baby"** meme waves: 0.7–1.8M.
5. **Nostalgia "If You Were Born in 1955/1956"**: 0.34–1.09M on 4–5K subs.
6. **"You're 19 and Drafted"**: 469K on 2.65K subs.

The original-historical-role "born as" format (Viking, samurai, legionary, peasant, Titanic passenger, WWII sailor) produces **mid-size** hits on small channels (25K–270K). The giant "born as" numbers belong to **Born in Lore**, and every one of its hits is a copyrighted game character, so that is not a usable model.

### Cited findings: recent outliers (≤ ~1 month old, channel < 100K subs; mo/pop unless noted)
| Views | Age | Length | Channel (subs) | x subs | est. views/day | Title |
|---|---|---|---|---|---|---|
| 2,064,657 | 4w | 11:16 | The Hidden Why (4.91K) | ~420x | ~74K | [What If You Woke Up 20,000 Years Ago?](https://www.youtube.com/watch?v=myAGmeMR_vQ) |
| 1,781,756 | 2w | 9:57 | What If Effect (5.73K) | ~311x | ~127K | [What If You Were Born With Infinite IQ?](https://www.youtube.com/watch?v=_4UaoCZFXsQ) |
| 1,817,736 | 2w | 14:33 | DOOMPERK (26.8K) | ~68x | ~130K | What If You Had Infinite IQ on a Deserted ISLAND? (same channel: "…in PRISON?" 1.69M/3w; "…in the Army?" 735K/4w) |
| 1,589,634 | 10d | 16:38 | Peasant Tales (2.71K) | ~587x | ~159K | [Why Medieval Society Was Built For Alcoholics](https://www.youtube.com/watch?v=iLSY4z-f-6w) (not second person; shows medieval-life demand) |
| 1,431,391 | 2w | 30:03 | Your Other Life (13.2K) | ~108x | ~102K | [What If It Never Stopped Raining for 10 Years?](https://www.youtube.com/watch?v=JzFisAkHx1k) |
| 1,358,026 | 3w | 7:49 | IMAGINE (7.65K) | ~177x | ~65K | [What If You Were the Only Man Left on Earth](https://www.youtube.com/watch?v=fkK2fRRMNVE) |
| 1,087,867 | 2w | 21:18 | The Woodgrain Years (5.21K) | ~209x | ~78K | [If You Were Born in 1956 — This Is the World You Grew Up In](https://www.youtube.com/watch?v=vrOrEASYSkY) |
| 1,041,582 | 11d | 9:50 | Real Aside (8.94K) | ~116x | ~95K | What If You Were Reborn as Your Little Sister's Baby? (same channel: "…Your Own Grandchild?" 689K/2w; "…Your Biggest Hater's Baby?" 548K/4d) |
| 965,104 | 3w | 21:48 | Your Other Life (13.2K) | ~73x | ~46K | [You Spent 10 Years in a Bunker. You Only Needed 5.](https://www.youtube.com/watch?v=f5SN1UFS6VA) |
| 922,362 | 4w | 8:09 | Awaken (26.1K) | ~35x | ~33K | What if You Were The Last Girl On Earth? |
| 858,800 | 2w | 13:54 | Era Swap (3.47K) | ~247x | ~61K | [How Long Would Ice Age Giants Survive in Today's World](https://www.youtube.com/watch?v=g0KyIyw2anA) |
| 726,492 | 5d | 7:48 | Would You Have Lived? (1.58K) | ~460x | ~145K | [What If You Trained Under 100x Gravity for a Year?](https://www.youtube.com/watch?v=tVv7Umimg6Q) |
| 599,927 | 5d | 10:22 | Ifora (3.21K) | ~187x | ~120K | [What If You Were the Last Kid on Earth?](https://www.youtube.com/watch?v=tX7kSvxN0BI) |
| 514,293 | 12d | 36:24 | Your Other Life (13.2K) | ~39x | ~43K | [What If It Was -100°C for 10 Years?](https://www.youtube.com/watch?v=cXqWcScqpqc) |
| 493,935 | 3w | 9:46 | Hypo Room (37.4K) | ~13x | ~24K | [What If You Were Frozen for 1,000 Years?](https://www.youtube.com/watch?v=yvBNf4jZ-44) |
| 468,853 | 3w | 20:35 | Life on the Front (2.65K) | ~177x | ~22K | [You're 19 and Drafted: Your Life as a Soldier in the Vietnam War](https://www.youtube.com/watch?v=KRUhY-Mm0c8) |
| 461,526 | 2w | 8:12 | What If Jar (collab) | n/a | ~33K | [What If You Woke Up 20,000 Years in the Future?](https://www.youtube.com/watch?v=Mbf7EdduVCQ) |
| 441,511 | 12d | 7:25 | Not an Extra (1.94K) | ~228x | ~37K | [What If You Woke Up in a Zoo in the Year 3026?](https://www.youtube.com/watch?v=XsGxLAZHxaU) |
| 374,738 | 3w | 9:05 | IFBEYOND (812) | ~461x | ~18K | [What If You Were the Last Man on Earth?](https://www.youtube.com/watch?v=Yg_mebAr8tk) |
| 348,116 | 2w | 14:29 | Suddenly You (6.69K) | ~52x | ~25K | [What If You Knew the Titanic Would Sink and Nobody Believed You?](https://www.youtube.com/watch?v=QD8LHfn2pto) |
| 340,827 | 2w | 18:38 | Britain's Forgotten Footprints (4.02K) | ~85x | ~24K | [If You Were Born in Britain in 1955, This Is What Your Life…](https://www.youtube.com/watch?v=LNiQnGy6Xs8) (UK) |
| 297,121 | 2w | 7:44 | Doll Theory (5.25K) | ~57x | ~21K | [Your Life as a REAL 1950s Housewife](https://www.youtube.com/watch?v=ju-PDcyMr3o) |
| 266,093 | 3w | 20:14 | Behind The Armor (1.65K) | ~161x | ~13K | [Every Compartment Inside a WW2 U-Boat Ranked From Safest to Deadliest](https://www.youtube.com/watch?v=aMM_Ph_tO-w) |
| 242,773 | 2w | 12:06 | Forgotten US Military (1.76K) | ~138x | ~17K | [Drafted vs. Enlisted in Vietnam: 11 Differences…](https://www.youtube.com/watch?v=MsT5_-wcrqk) |
| 228,633 | 13d | 22:50 | Lived Inside (12.8K) | ~18x | ~18K | [How 8 Men Really Lived Inside a PBY Catalina](https://www.youtube.com/watch?v=nbff-66F33I) |
| 223,507 | 3w | 10:24 | MostlyTeeth & Depth Theory (collab) | n/a | ~11K | [What If You Sank to the Bottom of the Mariana Trench](https://www.youtube.com/watch?v=JmNRWOsTeBk) |
| 177,064 | 12d | 8:16 | Glowing Hoodie (649) | ~273x | ~15K | [What If You Were Frozen For 1000 Years?](https://www.youtube.com/watch?v=Ms6N3xTs6xQ) |
| 168,904 | 13d | 37:11 | Roman Notebook (2.5K) | ~68x | ~13K | [10 Roman Army Punishments Soldiers Feared More Than Death](https://www.youtube.com/watch?v=ntEbqIWKUB8) |
| 152,035 | 3w | 14:09 | The Hidden Why (4.91K) | ~31x | ~7K | [What If You Woke Up in Ancient Rome?](https://www.youtube.com/watch?v=JkcGyVpw2vk) |
| 142,601 | 3w | 24:13 | Life on the Front (2.65K) | ~54x | ~7K | [Your Life as a German POW in America (1943-1946)](https://www.youtube.com/watch?v=XVGNm4C4kVY) |
| 93,860 | 2w | 20:41 | The Hidden Why (4.91K) | ~19x | ~7K | [What If You Woke Up in the Aztec Empire?](https://www.youtube.com/watch?v=CPthOUHE1W8) |
| 81,738 | 12d | 11:32 | Doll Theory (5.25K) | ~16x | ~7K | [What If You Were a Girl in Ancient Greece?](https://www.youtube.com/watch?v=AQGCnD9COdg) |
| 71,359 | 2w | 2:46 | IFINITY (2.63K) | ~27x | ~5K | [What If You Never Slept? (Hour 0 → Day 11)](https://www.youtube.com/watch?v=ke8YqJR_0cY) |
| 52,002 | 7d | 13:46 | The Hidden Why (4.91K) | ~11x | ~7K | [What If You Woke Up in the Viking Age?](https://www.youtube.com/watch?v=sYpqGX5nzPA) |
| 42,172 | 3w | 8:17 | Tough Little Tardi (332) | ~127x | ~2K | [What If Tardi Fell Into Every Planet?](https://www.youtube.com/watch?v=5uGwbx8ZeQo) |
| 41,148 | 10d | 26:33 | Before 2000s (10.5K) | ~4x | ~4K | [What Would Happen If You Spent Christmas Day in Medieval England? (1412)](https://www.youtube.com/watch?v=zmzpSy-8-Sw) |
| 24,751 | 7d | 17:32 | Veil. (433) | ~57x | ~3.5K | [Your Life as a Samurai Warlord's Wife](https://www.youtube.com/watch?v=BH1ff_UZao8) |

Search pages: [mo/pop "what if you were born as"](https://www.youtube.com/results?search_query=what+if+you+were+born+as&sp=CAMSBAgEEAE%3D); [mo/pop "what if you"](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D); [mo/pop "what if you were the last person on earth"](https://www.youtube.com/results?search_query=what+if+you+were+the+last+person+on+earth&sp=CAMSBAgEEAE%3D); [mo/pop "how long would you survive"](https://www.youtube.com/results?search_query=how+long+would+you+survive&sp=CAMSBAgEEAE%3D); [mo/pop "you're 19 and drafted"](https://www.youtube.com/results?search_query=you%27re+19+and+drafted&sp=CAMSBAgEEAE%3D); [mo/pop "what if you were frozen for 1000 years"](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=CAMSBAgEEAE%3D); [mo/pop "your life as a 1950s"](https://www.youtube.com/results?search_query=your+life+as+a+1950s&sp=CAMSBAgEEAE%3D); [mo/pop "life on a ww2 submarine"](https://www.youtube.com/results?search_query=life+on+a+ww2+submarine&sp=CAMSBAgEEAE%3D); [mo/pop "what if you lived through"](https://www.youtube.com/results?search_query=what+if+you+lived+through&sp=CAMSBAgEEAE%3D).

### Cited findings: does the breakout repeat on the same channel? (channel /videos pages, 16:47 UTC)
- **The Hidden Why (4.91K): the "What If You Woke Up in [era]" series repeats, but with a 100x spread.** 20,000 Years Ago 2M (4w); Ancient Rome 152K (3w); Aztec Empire 93K (2w); Viking Age 52K (7d); Japan in 1750 14K (3d); 66 Million Years Ago 3K (2w); "in the Middle of the Black Death" 1.1K (8d). Its non-"what if" science explainers get 0.6K–21K. — [The Hidden Why videos](https://www.youtube.com/@HiddenWhyProject/videos)
- **Your Other Life (13.2K): the "What If It Was [X] for 10 Years" series repeats.** Rain 1.4M; bunker 965K; -100°C 514K; 200°F 301K (in 3d); "Last Human on Earth for 10 Years" 96K; "30 Days Before Nuclear War" 128K. Only 10 uploads, all from the last ~5 weeks. — [Your Other Life videos](https://www.youtube.com/@Alex-PMR1/videos)
- **Life on the Front (2.65K): the drafted video was a one-off.** "You're 19 and Drafted" 468K; follow-ups "You're 19 on Iwo Jima" 39.9K, "You're 19 at Stalingrad" 14.8K, "Your Life on a WW2 Submarine" 24K, "Life Aboard a 1941 Battleship: Pearl Harbor, December 7" 1.9K, "Your Christmas in the Trenches, 1914" 867, "Your Life Waiting on the Beach at Dunkirk" 848. — [Life on the Front videos](https://www.youtube.com/@LifeOnTheFrontHistory/videos)
- **What If Effect (5.73K): the infinite-IQ video was a one-off.** Infinite IQ 1.78M; its 12 most recent uploads are at 1.1K–23K. — [What If Effect videos](https://www.youtube.com/@What_If_Effect/videos)
- **Era Swap (3.47K): the series repeats.** 13 uploads, nearly all at 70K–858K ("How Long Would [prehistoric group] Survive in Today's World"). — [Era Swap videos](https://www.youtube.com/@Era-Swap/videos)
- **Doll Theory (5.25K): history-of-women second-person, mixed results.** "Born a Girl in Afghanistan" 311K; "REAL 1950s Housewife" 297K; Ancient Greece 81K; WWII Poland 42K; "Woke Up in 1348 With Your 2026 Memories" 33K; "Every Rank of the Ottoman Harem" 18K. — [Doll Theory videos](https://www.youtube.com/@DollTheory8/videos)
- **IMAGINE (7.65K): the last-man video was a one-off; the crush/body-swap genre is dominant.** Last Man 1.36M; recent uploads 1.8K–151K, mostly "you and your crush…" premises. — [IMAGINE videos](https://www.youtube.com/@ImagineThatThing/videos)
- **Peasant Tales (2.71K): a single breakout.** 1.5M versus 1.9K–16K for its other seven uploads. — [Peasant Tales videos](https://www.youtube.com/@pEasanttales-24/videos)
- **Big "born as" / "your life as" players (for scale, not models):**
  - Born in Lore (60.7K): "What If You Were Born as Ghost? | Call of Duty" 5.79M (12d); CJ (GTA SA) 2.41M; Kratos 1.48M; Master Chief 1.36M; Arthur Morgan 610K. All copyrighted game characters.
  - ¿Y si? (1.34M): [What If You Were Born in North Korea?](https://www.youtube.com/watch?v=cA2reqjJwfY) 4.02M (4w).
  - Hypothetically (344K): [What It Was Like to be Every Samurai Rank](https://www.youtube.com/watch?v=yQlup2BIMZA) 1.32M (10mo); [Every Roman Army Rank](https://www.youtube.com/watch?v=0n5xG4epnY0) 888K (9mo).
  - POVrank (75.3K): Every Rank in a Viking Warband 116K (4mo); Samurai Clan 325K; Ancient Egypt 356K.
  - Sources: [mo/pop "what if you were born in"](https://www.youtube.com/results?search_query=what+if+you+were+born+in&sp=CAMSBAgEEAE%3D); [yr/pop "your life as a samurai"](https://www.youtube.com/results?search_query=your+life+as+a+samurai&sp=CAMSBAgFEAE%3D); [yr/pop "your life as every viking rank"](https://www.youtube.com/results?search_query=your+life+as+every+viking+rank&sp=CAMSBAgFEAE%3D)

### Inferences
- The highest-ceiling second-person premises this month are **"you, displaced in time"** (wake up 20,000 years ago, frozen 1,000 years, wake up in 3026) and **"you, alone or in an extreme environment"** (last person on Earth, -100°C, bunker). Both are science-explainable, which matches Hypothetical You's "real science" promise better than straight history roles.
- Specific historical roles work on small channels, but at a lower ceiling (25K–470K), and usually as a one-off per channel. The repeatable winners use a **fixed frame with a changing variable** (Hidden Why's era, Your Other Life's condition, Era Swap's creature group).
- The biggest "born as" numbers are copyrighted characters (Born in Lore) or meme frames (infinite IQ, "reborn as your ex's baby"). Neither is usable under the brief's exclusions. The meme frames also show one-hit behaviour (What If Effect's other uploads are at 1–23K).

### Gaps
- Exact upload dates and traffic sources are not public, so whether these broke through browse or search is unknown.
- Ratios use current subs, so channels that grew from the hit look less extreme than they were at upload.
- Hypothetical You's own current numbers were not pulled in this pass. Its repo context gives about 18% APV ([retention.md](/home/user/lm/research_notes/Hypothetical%20You%20comeback%20episode/retention.md)).

---

## 2. What does YouTube autocomplete suggest for the seed phrases (US and UK)?

### Takeaway
- Autocomplete for every "what if you…" seed is dominated by three things: **meme premises** (infinite IQ, crush scenarios, "reborn as your X's baby"), **copyrighted game and anime characters** (Kratos, Arthur Morgan, Warhammer factions), and **body/science questions**.
- **Original, non-copyrighted second-person seeds that autocomplete strongly:**
  - "what if you were born in north korea / ancient egypt / ancient greece / ancient rome / space / on mars"
  - "what if you were born as a spartan / roman executioner / wet nurse / concubine"
  - "what if you lived in ancient egypt / the stone age / the middle ages / the wild west (GB)"
  - "what if you were the last man/person on earth"
  - "what if you fell into jupiter / a black hole / every planet / a volcano"
  - "what would happen if you didn't sleep / got swallowed by a whale / dug a hole through the earth"
  - "you're 19 and drafted" (the #1 completion of "you're 19 and")
  - "your life as a roman soldier / medieval knight / medieval peasant / viking berserker / samurai / soldier in vietnam / ww2 soldier / soldier on d day"
  - "could you survive as a victorian factory worker / napoleonic soldier / redcoat"
  - "could you survive in napoleon's / wellington's army / lord nelson's navy" (GB)
  - "you wake up in the black plague / 1800 (GB) / the 80s / 90s"
  - "life on a ww2 submarine / destroyer / battleship / aircraft carrier"
- **No suggestions came back** for "what if you were born as a samurai / medieval / peasant / pharaoh / knight". "…as a viking" returned only itself. Demand for those exact phrases sits under "your life as a…" instead.

### Cited findings (verbatim; pulled 30 Nov 2026 16:40–16:41 UTC; "GB-only" = extra suggestions under gl=gb) — [YouTube autocomplete endpoint](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you+were+born)

**Seeds requested in the brief**
- **what if you were born**: with infinite iq | as | as kratos | as trevor phillips | as ghost | as your biggest haters baby | as zeus | as arthur morgan | **in north korea** | **in space** | in the backrooms | **on mars** | **on the moon** | as a concubine. *GB-only:* as a dinosaur | as a spinosaurus | on other planets | as john marston.
- **what if you were**: born with infinite iq | reborn | reborn as your biggest haters baby | **the last man on earth** | stuck with your crush | born as | reborn as your little sister's baby | reborn as your ex baby | born as kratos | **the last person on earth** | **patient zero** | **reborn in the stone age** | gojo. *GB-only:* stuck at a sleepover with your crush | 10x faster.
- **what if you**: (crush variants ×6) | had infinite iq | had infinite iq in the hunger games | turned into a girl | had infinite iq in a doomsday bunker. *GB-only:* had infinite iq on a hijacked plane | **could breathe underwater** | **shrunk**.
- **your life as a**: blood angel | salamander | concubine | space marine | **north korean** | necron | concubine in the ottoman empire | grey knight | casino owner | dreadnought | **yakuza** | imperial assassin | cursed spirit. *GB-only:* football club owner | kpop idol | king predator | tyranid. (Mostly Warhammer 40K, which is copyrighted.)
- **your life as**: a | every level of | **every rank** | a blood angel | a salamander | **miyamoto musashi** | a concubine | a space marine | a north korean | …
- **you're 19 and**: **drafted** | (then unrelated Judge Judy / song / meme completions). GB is the same.
- **could you survive**: a zombie apocalypse | … | **the cretaceous period** | a springlock failure | **as a victorian factory worker** | … | the backrooms | … | **in napoleon's army**. *GB-only:* **waterloo** | **ww1** | **a ww1 tank** | **in lord nelson's navy** | **being swallowed by a whale** | **in wellington's army** | **the jurassic period**.
- **what would happen if you**: **fell into a black hole** | could freeze time | did 100 pushups a day | tried to eat an entire violin | **were the last man on earth** | didn't drink water | got rabies | **lived for 1 trillion years** | **didn't sleep** | got sucked into a black hole | **fell into jupiter** | did 100 sit ups a day | **got swallowed by a whale** | were swallowed by a whale. *GB-only:* went in a black hole | had infinite iq | never stopped farting | **dug a hole all the way through the earth** | **fell into a volcano** | stopped blinking.
- **what happens if you**: dominated by GTA 6 mission choices (halifax, lucia, mattia, yago) plus "drink too much water", "don't sleep", "abuse a robot". *GB-only:* don't brush your teeth | look at a solar eclipse without glasses | swallow gum | do 100 pushups a day.
- **life as a**: house | mommy | slime | concubine | truck driver | space marine | firefighter | electrician | pilot | … *GB-only:* british teen | prison officer uk | **north korean**.
- **a day in the life of a**: homeschooler | fool | firefighter | police officer | tree | d class in scp foundation | electrician | teacher | software engineer | nurse | … *GB-only:* pilot | **buddhist monk** | train driver. (Mostly modern careers; weak for this channel.)

**Extension seeds**
- **what if you were born as a**: arthur morgan | concubine | lion | spinosaurus | dinosaur | **wet nurse** | **spartan** | t-rex | super saiyan | megalodon | wild boar | **roman executioner** | komodo dragon.
- **what if you were born in**: north korea | space | the backrooms | 2016 | **ancient egypt** | 2017 | house targaryen | **ancient greece** | mars | russia | south korea | **ancient rome**. *GB-only:* india | bangladesh | japan | pakistan | usa.
- **what if you were born in the**: backrooms | **stone age** | … | "born a roman executioner". *GB-only:* "born a human test subject" | "born a kumari" | "born a concubine".
- **what if you lived in**: minecraft | **ancient egypt** | **the stone age** | a cyberpunk city | roblox | ancient greece | ancient rome | **the middle ages** | every dimension | the paleozoic era | medieval times | the prehistoric era | the cretaceous period | the jurassic period. *GB-only:* **the wild west** | the lost civilization of atlantis era | the backrooms.
- **what if you lived**: for 1 trillion years | from the dinosaurs to today | a googolplex years | … | during the middle ages. *GB-only:* on mars 1 billion years ago | in the wild west.
- **what if you were stranded**: on an island with your crush | on an island with infinite iq | trapped in your school during a zombie outbreak | trapped in a sewer | … *GB-only:* trapped in a zombie apocalypse | **what to do if you are stranded in the ocean**. (Crush-dominated.)
- **what if you fell into**: **jupiter | a black hole | saturn | neptune | uranus | venus | the sun | mercury | mars | a volcano | pluto | every planet** | niagara falls. *GB-only:* jupiter's red spot | quicksand.
- **what happens to your body if**: you only eat one meal a day | don't drink water | do 100 pushups a day | don't sleep | run a mile everyday | … (health/fitness-dominated).
- **what if you were a**: … trillionaire | **giant** | baby but could understand everything | girl | super saiyan | **vestal virgin** | **roman executioner** | **greek concubine** | jyp trainee.
- **what if you were the last**: man on earth | person on earth | woman on earth | boy on earth | guy on earth | human with a job | male on earth | human without a brain chip | two people on earth | man alive | person alive | human alive | boy alive. *GB-only:* "**…last man on earth zack d films**" | last person with a job. (A 13-deep tree, the deepest original premise found.)
- **you wake up in**: 2005 | the 90s | 2016 | the afterlife poem | 2022 | 2000 | 2006 | 1999 | 2007. *GB-only:* the 80s | **1800** | **the black plague**.
- **you wake up in the**: 90s | 80s | early 2000s | **year 2526** | 2000s | **black plague**. *GB-only:* **plague** | **future**.
- **your life as a roman**: **soldier** | (bare) | slave | gladiator | executioner | emperor | boy | concubine | slave was brutal | tax collector. *GB-only:* every roman rank | every roman gladiator rank.
- **your life as a medieval**: knight | (bare) | nun | … | **peasant** | princess | doctor | assassin | criminal | food taster | king | jester | blacksmith | knight at every level. *GB-only:* torturer | woman.
- **your life as a viking**: berserker | (bare) | shieldmaiden and more | shield maiden | captive | woman | bride | slave | every viking rank | every rank in a viking warband.
- **your life as a samurai**: (bare) | swordsmith | wife | executioner | at every level | predator | in sengoku japan | female samurai | every samurai rank. *GB-only:* samurai's wife | living as a samurai.
- **your life as a soldier**: (bare) | **in vietnam** | in ww3 | **on d day** | **in ww2** | in world war 2 | the unkillable soldier | **ww1 soldier** | german soldier | japanese soldier in ww2 | roman soldier | trench soldier in ww1 | russian soldier. *GB-only:* soviet soldier.
- **your life as a ww2**: soldier | … | polish soldier | **tank operator** | japanese soldier | every ww2 rank | female prisoner in ww2.
- **life as a ww2**: soldier | … | **on a ww2 submarine | destroyer | inside a ww2 tank | aircraft carrier | battleship**.
- **your life as a sailor**: (bare) | navy sailor | seaman. (Thin.)
- **could you survive as a**: **victorian factory worker** | girl | **napoleonic soldier** | man | kit | **redcoat** | mom | **ww1 german soldier** | queen | warrior cat | … *GB-only:* german soldier in world war one | woman | british soldier in the first world war.
- **could you survive in**: … | **the duke of wellington's army** | **napoleon's army** | gensokyo | **george washington's army** | **a ww1 tank** | … | **lord nelson's navy** | **the dinosaur era**. *GB-only:* **industrial revolution** | skyrim.
- **could you survive the**: **cretaceous period** | backrooms | the last of us | walking dead | **american revolution** | **jurassic period** | zombie apocalypse | scp foundation | movies | **battle of waterloo** | **cambrian** | **french and indian war** | **jacobite rebellion** | the long walk. *GB-only:* **living conditions of victorian workers** | **middle ages**.
- **what it was like to be a**: concubine | **pirate** | **ww1 soldier** | **knight during medieval times** | mental patient in the 1900s | **prehistoric human** | … | roman slave | pirate during the golden age | roman gladiator | **plague doctor**. *GB-only:* soldier in ww1 | caveman | … trench soldier in ww1.
- **titanic passenger**: passengers | documentary | interview | hitting propeller | **brought to life** | stories | in water | list | artifacts | mansions | last words | food | in real life | ai. **what if you were on the titanic**: (bare) | "what would happen if you were on the titanic" | "if i were on the titanic".
- **you're 18 and / you're 17 and / you're a**: no historical completions (memes, songs). **you're a soldier**: now (song) | **in the vietnam war** | … | **on day 1 of ww3**.
- **your life in**: warhammer 40k | **every branch of the military** | bunker survival | jelly beans | **a supermax prison** | demon slayer | **north korea** | … | adx florence | cecot | prison | **a cartel at every rank** | **a bunker**.
- **what if you had infinite iq**: … in the hunger games | doomsday bunker | hijacked plane | deserted island | at school | military. **what if you were reborn as**: your biggest haters baby | little sister's baby | ex baby | girlfriend's son | a baby | principal's baby.
- Empty or no historical results: "what if you were born as a samurai / medieval / peasant / pharaoh / knight / slave / soldier".

Raw lists: `ac1.txt`, `ac2.txt` in the scratchpad folder above.

### Inferences
- **Second-person demand clusters into three search shapes:** "what if you were born in [place/era]", "your life as a [role]" and "could you survive [era/army]". "what if you were born as a [historical role]" has thin autocomplete; Spartan and roman executioner are the exceptions. Title the episode in the shape people actually type: a Viking topic should be "Your Life as a Viking…", not "What If You Were Born as a Viking?". Recent results back this up (see Q3).
- "what if you were the last man/person on earth" has the deepest original (non-IP, non-meme) autocomplete tree. "what if you fell into [planet]" has a complete planet list, which signals a kid/teen science audience close to Hypothetical You's existing episodes.
- UK-specific demand shows in "could you survive waterloo / in wellington's army / in lord nelson's navy / industrial revolution / living conditions of victorian workers". It is a Napoleonic/British-military and Victorian cluster with almost no fresh supply (see Q3).

### Gaps
- Autocomplete gives order, not volume. Google Trends and vidIQ keyword scores were unavailable.
- The `gl` parameter visibly changes lists, but the egress IP may also shape them. Treat the US/GB split as indicative.

---

## 3. For each candidate: how saturated is it, and is there a gap a small channel can win? (ranked list)

### Takeaway
Weighing live demand against fresh competition, and fit with Hypothetical You's science-led animated "you" stories, these rank best:
1. **What If You Were Frozen for 1,000 Years (and woke up in 3026)?** Winter plus New Year timing; three small-channel wins this month; cryonics is real science.
2. **What If You Were the Last Person on Earth?** The deepest autocomplete tree; four small-channel wins at 375K–1.36M in 30 days.
3. **What If You Woke Up 20,000 Years Ago / survived an Ice Age winter?** Proven 2M ceiling, but now copy-flooded. It needs a different angle.
4. **What If You Trained in 100x Gravity?** One fresh 726K data point; little supply.
5. **"You're 19 and…" war-life stories.** Strong single hit, weak follow-ups.

The historical "born as" roles in the brief (Viking, samurai, legionary, peasant, Titanic passenger, WWII sailor) rank mid-table. Each has real demand, but either the ceiling for small channels is about 25K–270K or the "every rank" farm clones crowd the results. Black holes, prehistoric eras, North Korea and infinite IQ are high-demand but saturated.

### Cited findings: competition snapshots per candidate (beyond the Q1 table)
- **Frozen 1,000 years / far-future wake-up.** Hypo Room (37.4K) 494K (3w); Glowing Hoodie (649) 177K (12d); What if U click (7.06K) "Frozen for 100 Years?" 54K (3w); IfLoop (738) "What If Everyone on Earth Slept for 1000 Years?" 275K (4w); Yonderly (567) "Woke Up 1,000 Years Later and You Were the Last Man" 70K (2w); Not an Extra (1.94K) "Woke Up in a Zoo in the Year 3026" 442K (12d); What If Jar "20,000 Years in the Future" 462K (2w). Seven uploads in about 4 weeks, all from 54K to 494K, with no flops visible in the top 10. — [mo/pop "what if you were frozen for 1000 years"](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=CAMSBAgEEAE%3D); [mo/pop "what if you woke up in the year"](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+the+year&sp=CAMSBAgEEAE%3D)
- **Last person on Earth.** IMAGINE 1.36M (3w); Ifora 600K (5d); Awaken "Last Girl" 922K (4w); IFBEYOND (812) 375K (3w); صوت الزمن القديم (10.9K) "What would you do if you were the last human on Earth?" 1.27M (1mo); Your Other Life "Last Human on Earth for 10 Years" 96K (3w); Kokishin (1.48K) "Last Woman on Earth?" 117K (4w); Stupid Dupid "You And Your Crush Were Alone On The Planet" 385K (3w). Supply is heavy, but **every visible upload in the top 10 cleared 96K**, so demand is absorbing supply. Many are crush or gender-swap variants. A science-led "what actually fails, hour by hour" version was not seen in the top results. — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+the+last+person+on+earth&sp=CAMSBAgEEAE%3D); [mo/pop "what if you were frozen"](https://www.youtube.com/results?search_query=what+if+you+were+frozen&sp=CAMSBAgEEAE%3D)
- **Woke up 20,000 years ago / Ice Age.** After the Hidden Why's 2.06M, at least nine same-title copies appeared within about 3 weeks: Ifosmos (45.4K subs) 1,745; Primal Past 9,101; The First Age 4,503; The Hunted Brain 11,254; Mind Void 11,494; Deep Time Files 2,053; Anthro Myst 40; Filmatic "…With 1000 IQ" 149; Telugulo Soodu 137K (3w). Hypo Room's "Reborn in the Stone Age, but Remembered Everything" got 115K (4d) and Mundo Curioso S2's "Lived 7 DAYS in the STONE AGE" 245K (7d). "Imagine If You Woke Up in the Ice Age" got 3,029 (6d). — [rel "what if you woke up 20000 years ago"](https://www.youtube.com/results?search_query=what+if+you+woke+up+20000+years+ago&sp=EgIQAQ%3D%3D); [mo/pop "what if you lived in the stone age"](https://www.youtube.com/results?search_query=what+if+you+lived+in+the+stone+age&sp=CAMSBAgEEAE%3D); [mo/pop "could you survive the ice age"](https://www.youtube.com/results?search_query=could+you+survive+the+ice+age&sp=CAMSBAgEEAE%3D)
- **Prehistoric eras ("how long would you survive in every era").** Saturated by big channels: Fossil (61.2K) [13.7M](https://www.youtube.com/watch?v=nAWpLtG-kNs) (3mo); Joe Bartolozzi (6.37M) 5.41M (1mo); Ink Explainer (184K) 1.62M (1mo); HermanoGabi (5.26K) 663K (3mo); reaction channels re-uploading. A tiny copy (Ink History, 10 subs) got 238. — [rel "how long would you survive in every era"](https://www.youtube.com/results?search_query=how+long+would+you+survive+in+every+era&sp=EgIQAQ%3D%3D); [yr/pop "could you survive the cretaceous period"](https://www.youtube.com/results?search_query=could+you+survive+the+cretaceous+period&sp=CAMSBAgFEAE%3D)
- **Extreme gravity / body physics.** Would You Have Lived? (1.58K) "Trained Under 100x Gravity for a Year?" 726K (5d). No other gravity-training title surfaced in the searches run. Demand rests on this single data point. — [mo/pop "what if you lived through"](https://www.youtube.com/results?search_query=what+if+you+lived+through&sp=CAMSBAgEEAE%3D)
- **"You're 19 and…" war-life.** Drafted 469K plus Forgotten US Military follow-ups 243K / 86K / 21K ("You're 19 and Volunteered for Vietnam", 7d). Every other "You're 19…" upload is small: Iwo Jima 39.9K, Stalingrad 14.8K, Backpage History "You're 19 in 1862: Surviving a Day as a Civil War Soldier" 787 (6d). A relevance search for "you're 19 and" returns almost nothing historical, so the phrase owns its niche only through the one video. — [mo/pop "you're 19 and drafted"](https://www.youtube.com/results?search_query=you%27re+19+and+drafted&sp=CAMSBAgEEAE%3D); [rel "you're 19 and"](https://www.youtube.com/results?search_query=you%27re+19+and&sp=EgIQAQ%3D%3D). The case-file note covers the Vietnam lottery detail — [youtube_trending_search.md](/home/user/lm/research_notes/Next%20banger%20case%20file/youtube_trending_search.md)
- **"What if it was [extreme] for 10 years" (world-scale survival).** Your Other Life holds this frame (rain 1.43M; -100°C 514K; 200°F 301K/3d). No second channel was seen copying it. — [Your Other Life videos](https://www.youtube.com/@Alex-PMR1/videos)
- **Titanic passenger.** Plain "What If You Were On The Titanic?" uploads are flooding in: The Ball Head 0 views (45 min); What If High "Infinite IQ on the Titanic" 0 (6 min); IFVOYAGE "…the Iceberg…" 0 (9 min); Pixel Ponder 73 (12h); Ifeight 65 (2w). The **twist** versions win: Suddenly You "Knew the Titanic Would Sink and Nobody Believed You" 348K (2w); Ifictional (3.12K) "Went Back In Time And Saved The Titanic" 108K (1mo). Old ceiling: Fuzzy & Nutz 2.2M (8y). — [rel "what if you were on the titanic"](https://www.youtube.com/results?search_query=what+if+you+were+on+the+titanic&sp=EgIQAQ%3D%3D); [mo/pop "titanic passenger"](https://www.youtube.com/results?search_query=titanic+passenger&sp=CAMSBAgEEAE%3D)
- **Viking.** Month searches are swamped by AI "Viking music" ("Mama, Don't Close Your Eyes – Bjorn Bonebreaker" covers at 0.2–2M). Second-person supply: Hidden Why "Woke Up in the Viking Age" 52K (7d); MI LOCO UNIVERSO "You Wake Up in the Viking Age" 1,251; Jame Why 2,654; Veltrum Tarih 895; "Your Life as a Viking" tiny uploads at 1–692 views (Your Life As, Frankie Was There, Dazumal). Ceilings: Te lo Pinto (616K) "Every Rank of a Viking Clan" 1.03M (6mo); Lost Legacy (241K) "Shieldmaiden" 298K (8mo); Weird History 3.29M (6y). — [mo/pop "your life as a viking"](https://www.youtube.com/results?search_query=your+life+as+a+viking&sp=CAMSBAgEEAE%3D); [rel "your life as a viking"](https://www.youtube.com/results?search_query=your+life+as+a+viking&sp=EgIQAQ%3D%3D); [mo/pop "what if you woke up in the viking age"](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+the+viking+age&sp=CAMSBAgEEAE%3D)
- **Samurai.** The month has almost no second-person supply: Veil. (433) "Samurai Warlord's Wife" 24.8K (7d); Mr. Stickles History (330) "Samurai's Wife in Edo Japan" 2.2K; Lore Of Life "Born as Jin Sakai (Ghost of Tsushima)" 13K (game IP). Year ceilings: Hypothetically 1.32M; Mr Wimpy (112K) "How Would Your Life Be as a Samurai in Ancient Japan?" 575K (8mo); POVrank 325K. — [mo/pop "your life as a samurai"](https://www.youtube.com/results?search_query=your+life+as+a+samurai&sp=CAMSBAgEEAE%3D); [yr/pop](https://www.youtube.com/results?search_query=your+life+as+a+samurai&sp=CAMSBAgFEAE%3D)
- **Roman legionary.** Month: Roman Notebook 169K (punishments); True Romans (1.35K) "Roman Soldier Came Home After 25 Years" 83K (4w); TimeWarp Cities and Legions "Your First 30 Days in a Roman Legion" 45.6K and "First Winter on the Frontier" 33.4K; Eternal Rome "First 24 Hours as a Roman Sailor on a Warship" 9.3K; The Odd Archives "Actual Chances of Surviving as a Gladiator" 6.6K. "Every rank" is heavily supplied: Hypothetically 888K, POVrank 373K, Baldy POV 147K, JakesEmpire 57K, Ranked Life (151) 15.7K, plus two brand-new uploads at 0 views. — [mo/pop "your life as a roman soldier"](https://www.youtube.com/results?search_query=your+life+as+a+roman+soldier&sp=CAMSBAgEEAE%3D); [rel "your life as a roman legionary"](https://www.youtube.com/results?search_query=your+life+as+a+roman+legionary&sp=EgIQAQ%3D%3D)
- **Woke up in ancient Rome / Egypt / Greece.** The Hidden Why Rome 152K; Homo Curioso (21.4K) "What Would Happen If You Woke Up in Ancient Rome?" 31.9K (2w); What If Jar (1.48K) "Woke Up in Ancient Egypt and the Pharaoh Was Your…" 52K (2w); Doll Theory Greece 81.7K; Elsewhen "Only Man in Ancient Greece" 27K; Ancient Egypt "infinite IQ" variants 34–58K. — [mo/pop "what if you woke up in ancient rome"](https://www.youtube.com/results?search_query=what+if+you+woke+up+in+ancient+rome&sp=CAMSBAgEEAE%3D); [mo/pop "what if you were born in ancient egypt"](https://www.youtube.com/results?search_query=what+if+you+were+born+in+ancient+egypt&sp=CAMSBAgEEAE%3D)
- **Medieval peasant.** Strong topic demand (Peasant Tales 1.59M/10d; Medieval Mindset 842K/2mo; Modern History TV 1.04M/1y), but second-person uploads flop: The Human Archive "Your Entire Life as a Medieval Peasant in England" 347; Had You Been There "Every Rank in Medieval England" 707; Oddly Explained "Woke Up in Medieval Europe?" 566; Medieval Me "Woke Up in 1350?" 328. "Boring history for sleep" channels flood the results. — [mo/pop "your life as a medieval peasant"](https://www.youtube.com/results?search_query=your+life+as+a+medieval+peasant&sp=CAMSBAgEEAE%3D); [rel "life of a medieval peasant"](https://www.youtube.com/results?search_query=life+of+a+medieval+peasant&sp=EgIQAQ%3D%3D); [mo/pop "what if you lived in the middle ages"](https://www.youtube.com/results?search_query=what+if+you+lived+in+the+middle+ages&sp=CAMSBAgEEAE%3D)
- **WWII sailor / submarine.** Behind The Armor U-boat compartments 266K; Lived Inside PBY 229K; Life on the Front submarine 24K. "Every rank in the US Navy in WW2" clones: What if 4k (1.52K) 59K (1mo), ONE RULE (95.6K) 26.7K, Simple POV 12K, POV History Files 10.5K, JourneyByRank 18K. Year ceiling: Hidden History (101K) "Being on a Battleship During WW2 was Hell" 423K (8mo). — [mo/pop "life on a ww2 submarine"](https://www.youtube.com/results?search_query=life+on+a+ww2+submarine&sp=CAMSBAgEEAE%3D); [yr/pop "your life as a sailor ww2"](https://www.youtube.com/results?search_query=your+life+as+a+sailor+ww2&sp=CAMSBAgFEAE%3D)
- **Fell into Jupiter / every planet.** What If (9M) streamed "What Every World in the Solar System Would Do to Your Body" 283K (3w); Tough Little Tardi (332) "Fell Into Every Planet" 42K (3w) and "Every Moon" 7.5K (4d). Plain "What If You Fell Into Jupiter?" uploads get 372–2,602 (Veyquanta, TheFactLabs, One Problem Later, wild, Gus, Fablix). — [mo/pop "what if you fell into jupiter"](https://www.youtube.com/results?search_query=what+if+you+fell+into+jupiter&sp=CAMSBAgEEAE%3D)
- **Black hole.** Owned by large evergreen videos: [Kurzgesagt 19.4M (5y)](https://www.youtube.com/watch?v=QqsLTNkzvaY); What If 13.8M (8y) and 1.86M (2y); Cleo Abram 4.31M (1y); ScienceClic 7.47M; Vsauce 33.9M. This month's new ones are 752–20K (1Dot "Largest Black Hole" 12.7K; Загадки Мира 2.3K; Fun4Sci (131K) 934). — [rel](https://www.youtube.com/results?search_query=what+if+you+fell+into+a+black+hole&sp=EgIQAQ%3D%3D); [mo/pop](https://www.youtube.com/results?search_query=what+if+you+fell+into+a+black+hole&sp=CAMSBAgEEAE%3D)
- **Never slept.** IFINITY (2.63K) timeline Short-length 71K (2w); THE HIDDEN HOW (528) 24K (1d); Ifinite (19.4K) "NEVER Needed to SLEEP Again?" 19K (4w); Benscaqe 19K. Moderate, with no dominant fresh long-form. — [mo/pop "what if you never slept"](https://www.youtube.com/results?search_query=what+if+you+never+slept&sp=CAMSBAgEEAE%3D)
- **Bottom of the ocean / Mariana Trench.** One collab hit at 224K; at least seven copies at 122–1,515 views in the last 3 weeks. — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+went+to+the+bottom+of+the+ocean&sp=CAMSBAgEEAE%3D)
- **Volcano / lightning.** Autocomplete is present, but there are no small-channel winners this month: volcano titles 85–5.5K; lightning titles 700–9.7K, with Mark Rober's "I Caught Lightning in a Bottle" 16.4M (3d) dominating attention. — [mo/pop "what if you fell into a volcano"](https://www.youtube.com/results?search_query=what+if+you+fell+into+a+volcano&sp=CAMSBAgEEAE%3D); [mo/pop "what if you were struck by lightning"](https://www.youtube.com/results?search_query=what+if+you+were+struck+by+lightning&sp=CAMSBAgEEAE%3D)
- **Born in North Korea.** ¿Y si? 4.02M (4w), then many follow-ons: Daftar5 TV 191K, UVE's 265K, ANTONIO SIN FILTROS 160K, Ahmad Omar (6.01K) 34.9K, Kırmızı Çizgi (1.74K) 37.9K, Entropi "Leader of North Korea" 34.2K; Baldy POV "Every Rank in North Korea" 235K (9mo). — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+born+in+north+korea&sp=CAMSBAgEEAE%3D)
- **Black Death wake-up.** Saturated by tiny copies with no demand payoff. Doll Theory 33K is the best result; ten others are at 82–1,116 views (Mr. Iffy, Stillsee, Deadly Eras, How We Lasted, The Unburned, Hidden Why). — [mo/pop "you wake up in the black plague"](https://www.youtube.com/results?search_query=you+wake+up+in+the+black+plague&sp=CAMSBAgEEAE%3D)
- **Victorian worker (UK).** History Hit (2.03M) "Could You Survive a Victorian Workhouse?" 200K (13d). Small channels: 12–2,025 views (Sucked to Be, The Documentary Room "Why You Wouldn't Survive a Week as a Victorian Factory Child" 140, curiousplot 124). Chloe VS History (437K) "I spent Christmas in Victorian London" 592K (2d). — [mo/pop](https://www.youtube.com/results?search_query=could+you+survive+as+a+victorian+factory+worker&sp=CAMSBAgEEAE%3D); [mo/pop "what if you lived in victorian london"](https://www.youtube.com/results?search_query=what+if+you+lived+in+victorian+london&sp=CAMSBAgEEAE%3D)
- **Napoleonic / redcoat (UK).** Autocomplete is strong (Q2), but recent supply is microscopic: Ink Island "Napoleon's Retreat From Russia at −30°" 1,176; Unseen Protocol "Every Rank in Napoleon's Empire" 780; BOOT CAMP HISTORY "Could You Survive as a Soldier in Every Era?" 54. Big ceilings were not checked in this pass. — [mo/pop "could you survive napoleon's army"](https://www.youtube.com/results?search_query=could+you+survive+napoleon%27s+army&sp=CAMSBAgEEAE%3D)
- **"Your life as every rank" (any subject).** Flooded with near-identical uploads from new channels at 15–2K views: Report For Duty 2,267; Past Your POV 405; WAR BLUEPRINTS 106; Stagecraft POV 59; Smart Glass POV 155; Private to Four Stars 33; Second Skin 148. Established players are POVrank, Baldy POV, Hypothetically and RankAnime (6.09K; anime). — [mo/pop "your life as every rank"](https://www.youtube.com/results?search_query=your+life+as+every+rank&sp=CAMSBAgEEAE%3D); [mo/pop "your life as a soldier battle of the bulge"](https://www.youtube.com/results?search_query=your+life+as+a+soldier+battle+of+the+bulge&sp=CAMSBAgEEAE%3D)
- **Policy risk for templated "every rank" clones.** YouTube renamed its "repetitious content" monetisation policy "inauthentic content" on 15 July 2025, citing "narrated stories with only superficial differences" as an example. Per search summaries of Tubefilter and TechCrunch, a July 2026 clarification groups it into "generic or repetitive", "unsatisfying or off-putting" and "AI personas discussing sensitive topics". Not fetched in full. — [YouTube Help: channel monetization policies](https://support.google.com/youtube/answer/1311392?hl=en); [Tubefilter, 13 Jul 2026](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/); [TechCrunch, 20 Jul 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)

### Inferences: ranked candidate list (my scoring; D = demand 1–5, C = competition 1–5 where 5 = most crowded; "fit" = fit with Hypothetical You's science-led, animated "you" hero)
| # | Working title (second person) | D | C | Best evidence (measured) | Gap a small channel can win | Fit | Timely? |
|---|---|---|---|---|---|---|---|
| 1 | **What If You Were Frozen for 1,000 Years?** (wake up in 3026) | 4 | 3 | 7 uploads in ~4 weeks all 54K–494K; Glowing Hoodie 177K on 649 subs | Real cryonics science (ice crystals, vitrification, what 3026 Earth looks like) versus the shallow versions | High (science, sci-fi-like, Ep 1 "stop time" family) | **Yes**: winter plus New Year 2027 |
| 2 | **What If You Were the Last Person on Earth?** | 5 | 4 | 13-deep autocomplete tree; IMAGINE 1.36M, Ifora 600K/5d, IFBEYOND 375K on 812 subs | Most competitors do crush or gender-swap versions; "what fails first, hour by hour" (power grid, nuclear plants, dogs, cities) with real science is open | High | Evergreen (a winter/Christmas-alone framing is possible) |
| 3 | **What If You Woke Up in the Ice Age?** (reframe: survive one Ice Age winter) | 5 | 4 | Hidden Why 2.06M on 4.91K; Era Swap Ice Age 859K; Fossil 13.7M | The exact "20,000 years ago" title is copy-flooded (9 copies, mostly <12K). Needs a new hook (cold physiology, mammoths, one winter night) | High | **Yes**: winter |
| 4 | **What If You Trained Under 100x Gravity?** / extreme-physics body | 4 | 2 | 726K in 5d on 1.58K subs (single data point) | Little supply seen | Very high (Ep 8 "100 m tall" family) | Evergreen |
| 5 | **What If It Was -100°C (a Winter That Never Ended)?** told as *you* | 4 | 3 | Your Other Life -100°C 514K, rain 1.43M, 200°F 301K/3d | Only one channel owns the frame; a personal "you" survival story with real cold science is open | High | **Yes**: winter |
| 6 | **You're 19 and Drafted** (or another "You're 19 and…" WWII/Vietnam role) | 4 | 3 | 469K on 2.65K; autocomplete #1 for "you're 19 and" | Direct follow-ups underperform (Iwo Jima 40K, Stalingrad 15K) | Low (war history, not science-hero) | 1 Dec = 57th anniversary of the 1969 lottery (too soon to produce for) |
| 7 | **What If You Woke Up in Ancient Rome?** (era-wake series) | 3 | 3 | Hidden Why 152K; Egypt 52K; Greece 82K | Hidden Why owns "woke up in"; "born in ancient rome/egypt/greece" autocomplete is under-served | Medium | No |
| 8 | **What If You Knew the Titanic Would Sink?** (twist, not plain) | 3 | 4 | Suddenly You 348K; plain copies 0–73 | Only twist framings win | Medium | No (April anniversary) |
| 9 | **Your Life on a WWII Submarine / Every Compartment Ranked** | 3 | 3 | Behind The Armor 266K on 1.65K; Lived Inside 229K | Ranking/survival framing beats "your life as" (24K) | Medium (engineering angle) | Weakly (Pearl Harbor 85th, 7 Dec) |
| 10 | **Your Life as a Samurai** (a non-warlord role: swordsmith, wife, peasant) | 3 | 2 | Year ceilings 0.58–1.32M; month supply about 25K max | Fresh supply is thin; avoid any Ghost of Tsushima tie | Medium | No |
| 11 | **What If You Fell Into Every Planet?** | 3 | 3 | Full planet autocomplete; Tardi 42K on 332 subs; What If stream 283K | Plain single-planet uploads flop; an "every planet" tour by a small animated hero is half-open | Very high | Evergreen |
| 12 | **What If You Never Slept?** | 3 | 3 | IFINITY 71K; "didn't sleep" in three autocomplete lists | No dominant fresh long-form | High | Evergreen |
| 13 | **Your Life as a Viking (Berserker / Shieldmaiden)** | 3 | 3 | Autocomplete 10 deep; Hidden Why 52K; Te lo Pinto 1.03M (6mo) | Month results swamped by Viking music; tiny "your life as" copies at 1–692 | Medium | No |
| 14 | **Your Life as a Roman Legionary** | 3 | 4 | Autocomplete #1 "roman soldier"; small hits 33–169K | "Every rank" crowded; "First Winter on the Frontier" angle exists (33K) | Medium | Weakly (winter) |
| 15 | **Could You Survive in Nelson's Navy / Wellington's Army?** (UK) | 2–3 | 1 | GB autocomplete only; recent supply under 1.2K | Open, but unproven demand on YouTube right now | Medium-low | No |
| 16 | **Could You Survive a Victorian Winter / Workhouse?** | 3 | 3 | History Hit 200K; Chloe VS History Victorian Christmas 592K; small tries 12–2K | Big channels own it; small attempts flop | Medium-low | **Yes**: Christmas Carol season |
| 17 | **What If You Spent Christmas in Medieval England?** | 2–3 | 2 | Before 2000s 41K (10d) | Thin supply, modest demand | Medium-low | **Yes**: Christmas |
| 18 | **If You Were Born in 1955 (UK/US nostalgia)** | 4 | 3 | Woodgrain 1.09M; UK version 341K; 1950s housewife 297K | Older audience; not science | Low | **Yes**: nostalgia Christmas content (see the case-file note) |
| 19 | **Your Life as a Medieval Peasant** | 4 | 4 | Topic demand huge, but second-person copies get 328–707 views | Packaging must be a verdict ("built for alcoholics"), not POV | Medium-low | No |
| 20 | **What If You Sank to the Bottom of the Mariana Trench?** | 3 | 3 | 224K hit; 7 copies under 1.5K | The channel already did "swallowed by a whale" | High | No |
| 21 | **What If You Were Born in North Korea?** | 5 | 5 | 4.02M (¿Y si?) plus 6+ follow-ons | Saturated this month | Low (political) | No |
| 22 | **What If You Fell Into a Black Hole?** | 4 | 5 | Kurzgesagt 19.4M, What If 13.8M; new uploads under 20K | Very hard | High | No |
| 23 | **How Long Would You Survive in Every Prehistoric Era?** | 5 | 5 | Fossil 13.7M, Bartolozzi 5.4M, Ink Explainer 1.6M | Saturated by large channels | High | No |
| 24 | **What If You Were Born With Infinite IQ?** | 5 | 5 | 1.78M / 1.82M / 1.69M; one-hit pattern | Meme fad, not science | Low | No |
| 25 | **What If You Woke Up in the Black Death?** | 2 | 4 | 10+ copies at 82–1.1K | No | Medium | No |

- **Ratio winners** (high D, C ≤ 3, high fit): #1 Frozen 1,000 years, #4 100x gravity, #5 never-ending winter as "you", #11 every planet. #2 Last person on Earth has the highest raw demand, and its crowding is offset by every visible upload clearing about 100K.
- The original historical roles named in the brief cluster at ranks 6–19. For a small channel, their realistic ceiling this month is about 25K–470K, and the copy-flood pattern (Black Death, Titanic plain, "every rank") shows they attract low-effort clones quickly.

### Gaps
- No search-volume figures. Demand scores blend autocomplete position with views on ranking videos, which include browse/suggested traffic.
- Big-channel ceilings for the Napoleonic and Nelson's-navy topics, and for "frozen 1,000 years" before this month, were not pulled.
- The 100x gravity demand rests on one video. Treat #4 as a hypothesis.
- Born in Lore's rapid rise (60.7K subs, 5.8M on one video) suggests the "live X's entire life" format is hot, but every example is IP-dependent. No original-role "born as" video from a sub-100K channel above about 50K was found this month, except Doll Theory's women's-history titles (82K–311K).

---

## 4. Which candidates are timely for December 2026 – January 2027?

### Takeaway
Winter and cold is the live seasonal angle that already pays small channels:
- frozen for 1,000 years (494K, 177K)
- -100°C (514K)
- Ice Age (2.06M, 859K)
- the "snowed in with your crush" wave (647K, 198K, 136K)

New Year/"year 3026" premises also overperform (442K). Christmas-history second-person attempts are thin: medieval Christmas 41K, Life on the Front's trench Christmas 867, Your POV's Christmas Truce Day 18. Anniversary hooks (Pearl Harbor 85th, Bulge, Apollo 8) show **weak demand for second-person framing**, even though Pearl Harbor documentaries are hot (see the case-file note).

### Cited findings
- **Winter/cold (this month):**
  - Your Other Life -100°C 514K (12d) — [video](https://www.youtube.com/watch?v=cXqWcScqpqc)
  - Hypo Room "Frozen for 1,000 Years" 494K (3w) and "You and Your Crush Got Stuck in an Ice Cave" 136K (10d) — [video](https://www.youtube.com/watch?v=yvBNf4jZ-44)
  - Ifvincible (13.4K) "You and Your Crush Got Snowed In With Only ONE BED?" 647K (10d)
  - Sketch Of Mind (2.76K) "Snowed In With Your Crush for 30 Days?" 198K (2w)
  - Peasant Tales "How did MEDIEVAL peasants SURVIVE a HARSH WINTER??" 16K (1mo)
  - Timebound (5.18K) "How a Human Body Freezes in Extreme Cold" 10.9K (8d)
  - Search pages: [mo/pop "what if you were in an avalanche"](https://www.youtube.com/results?search_query=what+if+you+were+in+an+avalanche&sp=CAMSBAgEEAE%3D); [mo/pop "what if you were caught in a blizzard"](https://www.youtube.com/results?search_query=what+if+you+were+caught+in+a+blizzard&sp=CAMSBAgEEAE%3D); [mo/pop "what happens to your body in extreme cold"](https://www.youtube.com/results?search_query=what+happens+to+your+body+in+extreme+cold&sp=CAMSBAgEEAE%3D)
- **Antarctica "stranded"** (a winter-adjacent idea) shows no demand: ten uploads in a month, all at 84–5,232 views (e.g. "What If You Were Shipwrecked With Shackleton?" 115). — [mo/pop "what if you were stranded in antarctica"](https://www.youtube.com/results?search_query=what+if+you+were+stranded+in+antarctica&sp=CAMSBAgEEAE%3D)
- **Year-change/future:** Not an Extra "Woke Up in a Zoo in the Year 3026?" 442K (12d); What If Jar "20,000 Years in the Future?" 462K (2w); autocomplete "you wake up in the year 2526" and "you wake up in the future" (GB). — [mo/pop "what if you were frozen for 1000 years"](https://www.youtube.com/results?search_query=what+if+you+were+frozen+for+1000+years&sp=CAMSBAgEEAE%3D)
- **Christmas history, second person:**
  - Before 2000s "Spent Christmas Day in Medieval England? (1412)" 41K (10d)
  - Chloe VS History "I spent Christmas in Victorian London" 592K (2d), a presenter vlog
  - History Restored "What Christmas Was REALLY Like for the Poor in Victorian England (1843)" 427 (3d)
  - Life on the Front "Your Christmas in the Trenches, 1914" 866 (2w); Your POV "Your Day During the Christmas Truce" 18 (6d)
  - Search pages: [mo/pop "what if you spent christmas"](https://www.youtube.com/results?search_query=what+if+you+spent+christmas&sp=CAMSBAgEEAE%3D); [mo/pop "your life as a ww1 soldier"](https://www.youtube.com/results?search_query=your+life+as+a+ww1+soldier&sp=CAMSBAgEEAE%3D)
- **Anniversary hooks, second person:**
  - **Pearl Harbor 85th (7 Dec):** "what if you were at pearl harbor" returns alternate-history "What if Japan…" videos (5K–36K) plus Where They Stood 337K. Life on the Front's "Life Aboard a 1941 Battleship: Pearl Harbor" got 1.9K. — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+at+pearl+harbor&sp=CAMSBAgEEAE%3D)
  - **Battle of the Bulge (16 Dec 1944):** "Your Life Surrounded at Bastogne" 870; "Your Life Inside Bastogne" 24. — [mo/pop](https://www.youtube.com/results?search_query=your+life+as+a+soldier+battle+of+the+bulge&sp=CAMSBAgEEAE%3D)
  - **Apollo 8 (24 Dec 1968):** no relevant demand; top results at 6–162 views. — [mo/pop "what if you were on apollo 8"](https://www.youtube.com/results?search_query=what+if+you+were+on+apollo+8&sp=CAMSBAgEEAE%3D)
- **Nostalgia Christmas:** see the case-file note ("Walking Through a 1966 Woolworth at Christmas" 201K; "Christmas in 1926" 81K on 480 subs). This pass: "1950s Christmas Oldies" ambience 138K; "New York Walk In 1959 – When Winter Arrived" 183K. — [youtube_trending_search.md](/home/user/lm/research_notes/Next%20banger%20case%20file/youtube_trending_search.md); [mo/pop "your life as a 1950s"](https://www.youtube.com/results?search_query=your+life+as+a+1950s&sp=CAMSBAgEEAE%3D)

### Inferences
- The most timely comeback options are **cold-science "you" stories**, available as premises today: "What If You Were Frozen for 1,000 Years?" (publish around the New Year, wake up in 3026/3027), "What If Winter Never Ended?", or "What If You Woke Up in the Ice Age?". They ride a live winter wave, and the channel's science framing would differentiate them.
- Christmas-history second-person stories don't break out for small channels this month. A Christmas-themed second-person episode would likely land in the 0.5K–40K band unless it has a strong twist (inference from the measured results above).
- Anniversary-pegged second-person war stories underperform documentaries on the same events. Pearl Harbor demand is real but goes to "what's at the bottom / footage" documentaries (case-file note).

### Gaps
- No Google Trends seasonality curves, so whether "frozen" or "ice age" searches rise every December can't be confirmed.
- I did not check January-specific hooks (e.g. 28 Jan Challenger anniversary) or the status of any 2026–27 crewed lunar mission.

---

## 5. Which topics must be excluded (copyright, advertiser-friendliness)?

### Takeaway
Exclude:
- Every Born in Lore-style game or film character ("born as" Ghost, Kratos, Arthur Morgan, CJ, Master Chief, John Marston, Trevor Phillips, Jin Sakai, Niko Bellic, Michael De Santa).
- Warhammer 40K "your life as a" factions, anime ("Your Life at Every Akatsuki Rank", Sukuna, Gojo, Super Saiyan) and SCP or Backrooms premises (community-licensed fiction).

Flag as advertiser risks: concubine, vestal virgin, wet nurse, "comfort women", executioner/torturer roles, cartel/supermax/CECOT, and zombie "patient zero" if it is gory. These autocomplete strongly but rely on sexual-exploitation or violent themes.

### Cited findings
- IP-dependent "born as" hits in this pull: Born in Lore (60.7K) Ghost (Call of Duty) 5.79M, CJ (GTA SA) 2.41M, Kratos (God of War) 1.48M, Master Chief 1.36M, Arthur Morgan (RDR2) 610K; P1_Lore "Born as Michael De Santa GTA V" 249K; Lore Of Life "Born as Jin Sakai (Ghost of Tsushima)" 13K; Born Instead "Born as Niko Bellic" 1.9K; Born in Kayfabe "Born as John Cena / Kane" 28K/38K. — [mo/pop "what if you were born as"](https://www.youtube.com/results?search_query=what+if+you+were+born+as&sp=CAMSBAgEEAE%3D); [mo/pop "if you were born in 19"](https://www.youtube.com/results?search_query=if+you+were+born+in+19&sp=CAMSBAgEEAE%3D)
- Autocomplete dominated by IP: "your life as a" → blood angel, salamander, space marine, necron, grey knight, dreadnought, tyranid (Warhammer 40K); "what if you were" → gojo, super saiyan. — [autocomplete endpoint](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=your+life+as+a)
- Adult or sensitive-role autocomplete: "your life as a concubine (in the ottoman empire)", "what if you were born as a concubine / wet nurse", "what if you were a vestal virgin / greek concubine", "your life as a ww2 comfort women", "what it was like to be a pleasure slave", "your life in cecot / adx florence / a cartel at every rank". Demand evidence: Lost Legacy "Your Life as a Vestal Virgin" 939K (6mo); EMPOWERMENT FILMS "Your Life as a Male Concubine In Ancient Greece" 1.28M (9mo); Bernard (404K) "Why It Sucks to Be Raised as Your Husband's Little Sister (in Qing Taiwan)" 773K (2w). — [yr/pop "what if you were a vestal virgin"](https://www.youtube.com/results?search_query=what+if+you+were+a+vestal+virgin&sp=CAMSBAgFEAE%3D); [mo/pop "your life as a concubine"](https://www.youtube.com/results?search_query=your+life+as+a+concubine&sp=CAMSBAgEEAE%3D)
- "Patient zero" search is split with Taylor Swift's "Patient Zero" (33M official video). The zombie version (IfYou Films 2.49M + 829K) is original fiction but horror-adjacent. — [yr/pop "what if you were patient zero"](https://www.youtube.com/results?search_query=what+if+you+were+patient+zero&sp=CAMSBAgFEAE%3D)

### Inferences
- After exclusions, the highest-demand **clean** premises are science and survival ones (frozen 1,000 years, last person on Earth, Ice Age, extreme cold, gravity, planets, sleep). That conveniently matches the channel's existing identity: stop time, read minds, invisible, ant-sized, fly, whale, 100 m tall.
- Historical roles that stay clean and still have demand: samurai (non-violent roles), Viking (shieldmaiden/raider without gore), Roman legionary (camp life, first winter), WWII submarine (engineering/survival), Titanic (twist framing).

### Gaps
- I did not check YouTube's advertiser-friendly guidelines for how "historical violence" or "historical sexual themes" in animation are treated. The flags above are judgement calls.
