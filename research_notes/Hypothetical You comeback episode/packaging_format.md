# Packaging and format playbook: animated second-person "What if you..." / "What if you were born as..." videos (as of 30 Nov 2026)

**How this was gathered.** All view counts, ages, lengths and titles marked YT were pulled live from YouTube on **30 Nov 2026**. I used the repo scraper (`/home/user/lm/whatif/tools/yt_search.py`) plus scratchpad variants for "this month, sorted by views" searches, Shorts searches, channel `/videos` and `/shorts` tabs, and subscriber counts from channel pages. Raw outputs are in the session scratchpad (`s1.txt`, `s2.txt`, `s3.txt`, `ch2.txt`, `subs.txt`, `shorts.txt`). "Ratio" means views ÷ *current* subscribers. That overstates a breakout when the channel grew because of the video. Ages are YouTube's own rounding.

**What I could not get (stated once, applies throughout):**
- **Thumbnails could not be viewed.** i.ytimg.com and img.youtube.com are blocked by the session proxy.
- **Watch pages return a Google "sorry" captcha.** So there are no descriptions, chapters, transcripts or exact publish dates. Video structure has to be inferred from titles, lengths, Shorts and the title variants YouTube serves.
- **tubefilter.com and recapio.com are not allowed** in this session's network, so those pages were read only through search-result summaries.
- **The vidIQ connector needs authorisation** and was not used.

The earlier file `research_notes/Next banger case file/competition_packaging.md` already covers the general thumbnail studies (vidIQ 500-breakout study, Eden, SEJ), "Test & Compare" mechanics and question-title data. I cite those below rather than repeating them.

**Which channel is "Hypothetical You"?** Two YouTube channels use the name:
- **@HypotheticalYouAnimated** has 32 subs. Its last 10 uploads ran 6:49-7:34 and got **5-75 views**. Most titles are third-person real-person stories, e.g. "He Can't Forget Anything. His Grandma Can't Remember Him." (75), "Michel Siffre's Cave Experiment: He Lost 25 Days" (18), and "What If You Had William James Sidis's Brain?" (28, 2 days). Search also surfaces "What If You Had Game Stats in Real Life" (61, 3 wk) under the name "Hypothetical You". — [YT @HypotheticalYouAnimated](https://www.youtube.com/@HypotheticalYouAnimated/videos)
- **@HypotheticalYou** has 97 subs and one visible upload, "Your LIFE as EVERY rank in the SECRET Service" (25 views, 6 mo). — [YT @HypotheticalYou](https://www.youtube.com/@HypotheticalYou/videos)

I assume the first is the project channel. The brief does not say which.

---

## 1. Breakout channels in this format: titles, length, thumbnails, pacing, "you" narration, cadence

### Takeaway
In Nov 2026 the format splits into **three clusters**, and each one wins for a different reason:
- **(A) "Born as [character]" life stories, 8-14 min.** Born in Lore (60.7K subs, 297K-5.8M per video, about 2 uploads/week) plus a swarm of copycats. All of them use copyrighted game/film characters.
- **(B) Real-history "Your Life as a…" / "You're 19 and…", 9-27 min.** Lost Legacy (241K subs) at about 10 min; Life on the Front (2.65K subs) at 20-27 min; POVrank (75.3K) at 22-26 min. Plus real-world "What If You Were Born in [Place]?" (¿Y si? 4.0M).
- **(C) Fantasy-power "What if you…" stories, 8-20 min.** IFNation, Real Aside, IfYou Films, ConChaser. Daily or near-daily uploads, 1-3M outliers on 5-37K-sub channels.

Every breakout pairs a **concrete, instantly picturable identity or situation** with "you". The 20-30 copycats using the same wording get 4-1,000 views, so the formula is necessary but not enough.

### Cited Findings

**Cluster A: "What If You Were Born as [Character]?" (life story, 2nd person)**
- **Born in Lore**: 60.7K subs, 12 videos, all published in about the last 5 weeks. Uploads (YT, 30 Nov):
  - Doom Slayer 297K (3 days, 10:58)
  - Tommy Vercetti 538K (8 days, 14:17)
  - John Marston 414K (9 days, 13:53)
  - **Ghost (Call of Duty) 5.79M** (12 days, 13:18, ~95x)
  - **CJ 2.41M** (2 wk, 11:14, ~40x)
  - **Master Chief 1.36M** (3 wk, 12:55)
  - Ezio 557K (3 wk, 11:50)
  - Arthur Morgan 610K (4 wk, 9:18)
  - **Kratos 1.48M** (1 mo, 8:06)
  - Geralt 53K (1 mo, 6:52; the first video)

  Cadence is about 10 long-form uploads in 5 weeks (about 2/week). It has only 2 Shorts (25K and 5.6K). — [YT @Borninlore videos](https://www.youtube.com/@Borninlore/videos); [YT search "born in lore"](https://www.youtube.com/results?search_query=born+in+lore); subs from [channel page](https://www.youtube.com/@Borninlore)
- **Born in Lore serves three title variants per video**, which is consistent with YouTube's title "Test & Compare" (up to 3 variants). The same video ID appeared under different titles in different fetches on the same day:
  - `pVUgJt1sDmI`: "What If You Were Born as Ghost? | Call of Duty" / "Live Ghost's Entire Life in 13 Minutes" / "Ghost's Whole Life, But It's Yours | Call of Duty"
  - `q8JM9uxkPFc`: "What If You Were Born as Master Chief? | Halo" / "Live Master Chief's Entire Life in 12 Minutes" / "Master Chief's Whole Life, But It's Yours"
  - CJ, Ezio and Kratos rotate the same way.

  The three formulas are a question ("What If You Were Born as X?"), a time-boxed command ("Live X's Entire Life in N Minutes") and a twist statement ("X's Whole Life, But It's Yours"). Which variant is winning cannot be seen from outside. — [YT channel](https://www.youtube.com/@Borninlore/videos); [YT search "whole life but it's yours", month by views](https://www.youtube.com/results?search_query=whole+life+but+it%27s+yours&sp=CAMSBAgEEAE%3D); [YouTube Help: test titles & thumbnails](https://support.google.com/youtube/answer/16391400) (cited in prior notes)
- **Copycats (all within the last month)** mostly get a small fraction of Born in Lore's numbers:
  - P1_Lore (1.75K subs; 23-35 min): Michael De Santa 248K, Franklin 87K, Dutch 53K; Leon Kennedy 116, Niko Bellic 549.
  - Age of Canon (509 subs): Trevor Philips 91K; Ellie 2K.
  - BornDark (25.4K; horror icons, 9-12 min): Michael Myers 88K, Chucky 30K.
  - Born in Kayfabe (660 subs; WWE): Roman Reigns 40K, Kane 38K.
  - Born Lore 80-2.3K; Born a Legend "Captain Price's Whole Life, But It's Yours" 186; Droid Stories "Wolverine's Whole 130-Year Life, But It's Yours" 100; Born in Canon "Your Life as Doctor Doom, From a Baby to a God" 3.4K.

  — [YT @player1_lore](https://www.youtube.com/@player1_lore/videos); [YT @AgeofCanon](https://www.youtube.com/@AgeofCanon/videos); [YT @BornDarkx](https://www.youtube.com/@BornDarkx/videos); [YT @BornInKayfabe](https://www.youtube.com/@BornInKayfabe/videos); [YT search](https://www.youtube.com/results?search_query=whole+life+but+it%27s+yours&sp=CAMSBAgEEAE%3D)
- **Public-domain / real-person "Born as" variants:**
  - Nightmare Wheel (8.62K subs; folklore, 3-9 min): "What If You Were Born as Hachishakusama? | Japanese Legend" 298K (10 days, 3:30, ~35x); El Silbón 149K; Teke Teke 52K; La Llorona 36K; Kuchisake-onna 34K (23 hr); Bigfoot 5.4K.
  - No Maybe so (40K): "What If You Were Born as Michael Jackson?" 302K (10 days, 8:36).

  — [YT @NightmareWheel](https://www.youtube.com/@NightmareWheel/videos); [YT @Nomaybeso1777](https://www.youtube.com/@Nomaybeso1777/videos)

**Cluster B: real history / real world in 2nd person**
- **Life on the Front** (2.65K subs, 21 videos in about 6 weeks, 19-27 min, near-daily):
  - "You're 19 and Drafted: Your Life as a Soldier in the Vietnam War" **468K** (3 wk, 20:35, ~177x)
  - "Your Life as a German POW in America (1943-1946)" 142K (24:13)
  - "You're 19 on Iwo Jima: Your Life as a Marine for 36 Days" 39K
  - "Your Life on a WW2 Submarine" 24K
  - "Your Life on Omaha Beach" 19K
  - "You're 19 at Stalingrad" 14K
  - The last 2 weeks: 848-5.7K (Dunkirk 848, Christmas Truce 867, Pearl Harbor battleship 1.9K)

  — [YT @LifeOnTheFrontHistory](https://www.youtube.com/@LifeOnTheFrontHistory/videos)
- **"You're 19 and…" copycats fail:**
  - Vietnam War Archives "You're 19 and Drafted: Your First Year as a Grunt in Vietnam" 957 (3 wk)
  - Lessons They Lived "You're 19 and Your Draft Number Is 12…" 57
  - Backpage History "You're 19 in 1862…" 787
  - Talons and Smoke "You're 19. The Iron Monster Is Coming." 71

  Related Vietnam draft wins, from the 28 Nov notes: Forgotten US Military (1.76K) "Drafted vs. Enlisted in Vietnam: 11 Differences That Decided Your Odds" 243K. — [YT search "you're 19 and"](https://www.youtube.com/results?search_query=you%27re+19+and); [YT search "what if you were drafted", month by views](https://www.youtube.com/results?search_query=what+if+you+were+drafted&sp=CAMSBAgEEAE%3D)
- **Lost Legacy** (241K subs; "Your Life as a [historical role]", 8-13 min, about 2-3 uploads/month):
  - All-time tops, all ~1 yr old: Concubine 4.6M, Medieval Torturer 3.6M, Geisha 2.6M, Oiran 1.7M, North Korean 1.75M (9 mo), Eunuch 1.1M, Vestal Virgin 938K (6 mo).
  - Last 2 months: 35K-258K (Heian Court Lady 258K, Kumari Goddess 253K, Flayed God Impersonator 179K, Corpse Washer 40K).
  - Titles are bare "Your Life as a [X]" with no subtitle or year. Clear decline from the 2025 peak (older evidence flagged).

  — [YT @LostLegacy-YT](https://www.youtube.com/@LostLegacy-YT/videos)
- **POVrank** (75.3K; "Your Life as Every Rank in [X]", 22-26 min). It published about 15 videos in the last month at 15K-223K (British Royal Household 223K, Imperial China 222K, Pentagon 142K). Earlier hits were 3-4 months old (Mafia 599K, Yakuza 506K, Egypt 356K). It recently posted "We have a problem......" and "POVrank update", reason unknown. Lower views per upload since it raised volume. — [YT @POVrank](https://www.youtube.com/@POVrank/videos)
- **¿Y si?** (1.34M subs; EN-titled real-world explainer): "What If You Were Born in North Korea?" **4.0M** (4 wk, 16:21, ~3x), plus "How Long Could You Survive Alone on a Deserted Island?" 3.3M (20:21). Copycats on the same title got 26-13.8K (Milo Whatsit 13.8K; Ifosmos 464; Unlikely Mind 26). — [YT @YsiOficial](https://www.youtube.com/@YsiOficial/videos); [YT search](https://www.youtube.com/results?search_query=what+if+you+were+born+in+north+korea)
- **Other "you" real-history formats:**
  - The Woodgrain Years (5.21K): "If You Were Born in 1956 — This Is the World You Grew Up In" 1.09M (2 wk, 21:18, ~210x). Copycats with the identical title got 96-445.
  - Hypothetically (344K): "POV: You're an 8 Year Old King in Medieval Times" 108K; "What It Was Like to be Every Roman Army Rank" 888K (9 mo).
  - Bernard (404K): "Why It Sucks to Be the Emperor's Daughter (in Ancient Rome)" 315K, about 20 min.
  - Jay Hona (266K): "Why It Sucks to Be Born as a Spinosaurus" 3.3M (1 yr).
  - Zoozle (36.1K): "Why It Sucks To Be Born As Turkey" 127K (9 days).

  — [YT search "if you were born in 1956"](https://www.youtube.com/results?search_query=if+you+were+born+in+1956); [YT search "your life as a roman soldier"](https://www.youtube.com/results?search_query=your+life+as+a+roman+soldier); [YT search "why it sucks to be born"](https://www.youtube.com/results?search_query=why+it+sucks+to+be+born); [YT search "what if you were born in ancient rome"](https://www.youtube.com/results?search_query=what+if+you+were+born+in+ancient+rome)
- **The "Your Life as a Medieval Peasant" glut:** 14 uploads from the last 2 weeks got **2-344 views** each (Yesterfolks 25, Born Too Early 34, Spark and Bolt 2, PASTBOUND TV 18). Generic historical roles are saturated with low-effort uploads. — [YT search](https://www.youtube.com/results?search_query=your+life+as+a+medieval+peasant)
- **Plain "What If You Were Born in Ancient Rome?"** uploads from the last week got 4-157 views (Version Earth 4; Projector Animation 87; Borrowed Lives "…as Julius Caesar?" 157). "What if you…?" (@WhatIfYouSeries) "What If You Were Born in Ancient Rome? ⚔️ | Your Life as a Roman" got 33. — [YT search](https://www.youtube.com/results?search_query=what+if+you+were+born+in+ancient+rome)

**Cluster C: fantasy-power "What if you…" (closest to Hypothetical You's original style)**
- **IFNation** (30.4K): uploads 2-3 times a day, 11-20 min, plus a 6-hour compilation. "What If You Had Infinite IQ in a Doomsday Bunker?" 1.5M (3 days, 20:04); "What If You Were Born With Infinite Aura?" 1.29M (7 days, 12:48); "Reborn as Your Ex's Baby" 782K. Most uploads get 14K-430K. — [YT @ifnation-f4z](https://www.youtube.com/@ifnation-f4z/videos)
- **Real Aside** (8.94K): daily, 9-11 min. "What If You Were Reborn as Your Little Sister's Baby?" 1.04M (~116x); "Reborn as Your Own Grandchild" 689K. Most uploads get 34K-548K. Titles almost all follow "[Reborn/baby premise] but Understood Everything?" — [YT @RealAside](https://www.youtube.com/@RealAside/videos)
- **IfYou Films** (9.47K): serialised "Zombie Outbreak: What If YOU Were Patient Zero?" Parts 2-3 got 131K-230K. The stitched "(Full Story)" at 23:36 got **2.49M**. — [YT @IfYouFilms](https://www.youtube.com/@IfYouFilms/videos)
- **Other one-off spikes:**
  - What If Effect (5.73K): "What If You Were Born With Infinite IQ?" 1.78M (~310x), but its other uploads get 1-23K.
  - Would You Have Lived? (1.58K): "What If You Trained Under 100x Gravity for a Year?" 726K (~460x); other uploads 1-93K.
  - ConChaser (36.9K): "What If You Could See Everyone's IQ?" 3.38M.
  - DOOMPERK (26.8K): "Infinite IQ in PRISON" 1.69M.

  — [YT @What_If_Effect](https://www.youtube.com/@What_If_Effect/videos); [YT @WouldYouHaveLivedTV](https://www.youtube.com/@WouldYouHaveLivedTV/videos); [YT search "what if you", month by views](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D)
- **What If** (@whatifscienceshow, 9M subs): now posts 21-32 min science scenarios, 80K-1.6M. A second-person *statement* title, "You Are Alive to Watch the Space Station Fall From the Sky", got 1.6M. Its old 6-7 min "you in history" videos are **6-7 years old**: "What If You Lived During the Middle Ages?" 2.96M; "…Ancient Egypt and Spent 30 Years Building a Pyramid?" 2.24M; "…Ancient Rome?" 1.09M. — [YT @whatifscienceshow](https://www.youtube.com/@whatifscienceshow/videos); [YT search "what if you lived"](https://www.youtube.com/results?search_query=what+if+you+lived)
- **Zack D. Films** (29.9M): a Shorts-native 3D studio. Shorts get 179K-8.7M (e.g. "Trapped In A Car With No Brakes 😱" 8.7M; "How Far Could Your DNA Stretch? 🤯" 4.6M), with a 3-5 word title plus an emoji. Long-form is rare and compilation-based: "13 Unreleased Videos I Thought Would Go Viral" 12M; "5 Unreleased…" 6.5M. Third-party descriptions say "the camera is almost always moving" and "every moment should either raise a question, reveal something, or move the story forward" (tutorial sources, not Zack D. himself). — [YT @zackdfilms shorts](https://www.youtube.com/@zackdfilms/shorts); [YT @zackdfilms videos](https://www.youtube.com/@zackdfilms/videos); [Snaplama](https://www.snaplama.com/blog/how-to-create-animation-videos-like-zack-d-films-in-2026); [youtubesummary.com](https://youtubesummary.com/summary/m2t0HTKdIl8)

### Inferences
- **Concreteness of the identity drives the click.** "Ghost", "CJ", "Vietnam draftee aged 19", "born in North Korea", "born in 1956" and "Hachishakusama" each give one instantly picturable person in one world. Vague roles ("medieval peasant", "ancient Rome") are saturated by AI-slop uploads getting single or double-digit views.
- **The specific *person* is the topic, not the wording.** Life on the Front's own repeat ("You're 19 at Stalingrad", 14K) and outside copies (57-957 views) show that "You're 19 and…" works only when the topic is hot (Vietnam draft during the *Sunrise on the Reaping*/draft-lottery wave, see 28 Nov notes).
- **The fastest small-channel breakouts upload very often** (Born in Lore about 2/week; Real Aside and IFNation daily or more; Life on the Front near-daily) and still get many duds. A ~1/week channel will need fewer, better-aimed shots.
- **Hypothetical You's recent third-person titles left the format.** "He Can't Forget Anything…", "Dean Karnazes Ran 350 Miles…" are not "you" titles. Every breakout above puts "You/Your" or "X's life, but it's yours" in the title.

### Gaps
- **No thumbnail inspection** (i.ytimg blocked). Thumbnail composition, text count, colours and expressions for Born in Lore, Life on the Front, Lost Legacy etc. are unverified. IDs to check by hand: Born in Lore `pVUgJt1sDmI`, `vZ2eX-tIBDI`, `cB5AnPSKXr8`, `q8JM9uxkPFc`, `yLXdl9RUwPI`; Life on the Front `KRUhY-Mm0c8`, `ABdRzk9Bgi4`; Lost Legacy `nGKMxj_Pq5s`, `hUfg-mDiEsE`; ¿Y si? `cA2reqjJwfY`; The Woodgrain Years `vrOrEASYSkY`; Nightmare Wheel `lVwh3Tcj1jQ`; Real Aside `GNYhvomRrAs`; What If Effect `_4UaoCZFXsQ`. View them at `https://i.ytimg.com/vi/<ID>/hq720.jpg`.
- No transcripts or audio, so narration style and pacing (cuts per minute, VO speed) could not be measured.
- Subscriber counts at breakout time are unknown. Ratios use current subs.
- No 2025-26 Paddy Galloway or Film Booth breakdown of these specific channels turned up. Web searches for "Born in Lore" found nothing; the channel is too new for coverage. — [web search result](https://www.nexlev.io/youtube-stats/@thelorelodge) (irrelevant matches only)

---

## 2. What Born in Lore-type videos do structurally, and what can be copied with original characters and real history

### Takeaway
From the outside, Born in Lore's structure is a **birth-to-death (or birth-to-iconic-moment) chronological life story in second person, compressed into a stated runtime** ("Live X's Entire Life in 11/12/13 Minutes"). Its Shorts and titles show it uses **dramatic "you" turning points** as hooks ("If You Were Born as Ghost, You'd Be Buried Alive 💀"; "You Walk Out of Hell Alive. Then Go Back In"). Chapters, labels, maps and case files could not be verified because watch pages and thumbnails were blocked. Every element that *is* visible can be rebuilt with an original "you" hero and a real historical person or role, as Life on the Front, Lost Legacy and The Woodgrain Years already do.

### Cited Findings
- **Life-span compression is in the titles:** "Live Ghost's Entire Life in 13 Minutes", "Live CJ's Entire Life in 11 Minutes", "Live the Doom Slayer's Entire Life in 10 Minutes", "Master Chief's Whole Life, But It's Yours". Imitators spell out the arc: Born in Canon "Your Life as Doctor Doom, From a Baby to a God"; Life on the Front "Your Life as a Knights Templar, From Novice to Grand Master"; Droid Stories "Wolverine's Whole 130-Year Life, But It's Yours". — [YT @Borninlore](https://www.youtube.com/@Borninlore/videos); [YT search](https://www.youtube.com/results?search_query=whole+life+but+it%27s+yours&sp=CAMSBAgEEAE%3D); [YT @LifeOnTheFrontHistory](https://www.youtube.com/@LifeOnTheFrontHistory/videos)
- **Hook moments become Shorts:** Born in Lore's Shorts are "If You Were Born as Ghost, You'd Be Buried Alive 💀 #shorts" (25K) and "Doom Slayer: You Walk Out of Hell Alive. Then Go Back In 🔥 #shorts" (5.6K). Each Short is one shocking life event told to "you". — [YT @Borninlore shorts](https://www.youtube.com/@Borninlore/shorts)
- **Runtime grew as the channel scaled:** 6:52 (Geralt, 53K), 8:06 (Kratos, 1.48M), 9:18, 11:14-14:17 for the later hits (Ghost 13:18 = 5.79M). — [YT @Borninlore](https://www.youtube.com/@Borninlore/videos)
- **Real-history versions of the same life-arc structure exist and work:**
  - Life on the Front, "You're 19 and Drafted…" (468K): induction, then a tour of fixed length (e.g. "…a Marine for 36 Days").
  - Lost Legacy "Your Life as a [role]" (Vestal Virgin 938K): a role from selection to end of service.
  - The Woodgrain Years "If You Were Born in 1956 — This Is the World You Grew Up In" (1.09M): a life lived through real decades.
  - Nightmare Wheel uses public-domain folklore beings as "Born as" subjects (298K).

  — [YT @LifeOnTheFrontHistory](https://www.youtube.com/@LifeOnTheFrontHistory/videos); [YT @LostLegacy-YT](https://www.youtube.com/@LostLegacy-YT/videos); [YT search](https://www.youtube.com/results?search_query=if+you+were+born+in+1956); [YT @NightmareWheel](https://www.youtube.com/@NightmareWheel/videos)
- **Hypothetical You's own production kit** already has labels, speech bubbles, bars and big numbers (`components/ui.tsx`), about 20 cuts a minute, and "a real number in every scene". The Fiction Files kit has a series opener, exhibits, an evidence board and a score meter. — `/home/user/lm/whatif/README.md`; prior task list (Case 003 series signature kit)
- **Serialisation into a "Full Story":** IfYou Films' 23:36 compilation (2.49M) out-pulled each of its individual parts (60K-230K). — [YT @IfYouFilms](https://www.youtube.com/@IfYouFilms/videos)

### Inferences
- **Replicable structure for Hypothetical You (inference, untested).** "[Real person/role]'s whole life, but it's yours":
  1. Cold open on the most extreme moment, framed as "you".
  2. Birth/origin, with a year and place label on screen.
  3. 4-6 life-stage chapters, each with an on-screen age or date stamp ("Age 7 · 1904").
  4. One real number or fact per scene.
  5. A mid-video escalation or reversal.
  6. A climax at the historically famous moment.
  7. An aftermath "what happened to the real person" beat with a real photo or document card.
  8. A "would you?" comment prompt.

  Visual devices that suit the existing kit: age/year stamps, a map pin for each move, a "life stats" bar (money, health, fame), and a case-file card for the real person at the end. None of these needs third-party IP.
- **Best real-history analogues to Born in Lore's "iconic character" pull** are real people with game-character energy. Examples: a WWII commando, a samurai, a Viking, a gladiator, an astronaut, a Titanic stoker, a Vietnam draftee, William James Sidis.
  - The *specific named person* or *specific role plus moment* beats the generic era. "Your life as a medieval peasant" gets 2-344 views; "You're 19 and Drafted" got 468K.
- **The safest public-domain "Born as" subjects** are folklore beings (Nightmare Wheel's legends) and long-dead historical figures. Living celebrities (Michael Jackson, WWE) carry likeness and defamation risk.

### Gaps
- Actual chapter markers, use of maps/speech bubbles/case files, VO pacing and the retention curve inside Born in Lore videos are **unverified**. Watch pages are captcha'd here. Watching 2-3 of the IDs above by hand (or allowing the vidIQ connector's transcript tool) would close this.

---

## 3. Does a recurring original character help or hurt?

### Takeaway
There is no controlled evidence. What exists suggests that **the identity in the title (who "you" become) drives clicks, not a mascot**. Born in Lore's breakouts borrow famous characters' recognisability. The original-character "what if you" channels (IFNation, Real Aside, IfYou Films, Would You Have Lived?) still get 1-3M outliers on 1.6-37K-sub channels, so a recurring stand-in "you" hero does not *hurt* where the premise is strong. The proven role for an original character is as the **viewer's avatar who can be dressed into any role**, not as a personality viewers come for.

### Cited Findings
- **Born in Lore and its clones rely on third-party IP.** Ghost (Activision), CJ/Tommy Vercetti/Trevor (Rockstar), Kratos (Sony), Master Chief (Microsoft), Ezio (Ubisoft), Arthur/John Marston (Rockstar), Geralt (CD Projekt), Doom Slayer (id/Bethesda), Michael Myers/Freddy/Chucky (film studios), WWE wrestlers (living people plus WWE trademarks), Warhammer 40k (Games Workshop; game.mp4, 204K subs, 407K-1.8M). — [YT @Borninlore](https://www.youtube.com/@Borninlore/videos); [YT @BornDarkx](https://www.youtube.com/@BornDarkx/videos); [YT @BornInKayfabe](https://www.youtube.com/@BornInKayfabe/videos); [YT @game.mp4](https://www.youtube.com/@game.mp4/videos)
- **Original-character "what if you" channels still break out:**
  - IFNation (30.4K): 1.5M and 1.29M within a week.
  - Real Aside (8.94K): 1.04M.
  - IfYou Films (9.47K): 2.49M.
  - What If Effect (5.73K): 1.78M.
  - Would You Have Lived? (1.58K): 726K.
  - ConChaser (36.9K): 3.38M.

  These channels' outliers are premise-led ("Infinite IQ", "Reborn as your sister's baby"), and each channel's other uploads get 1-100K. — [YT search "what if you", month by views](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D); channel pages above
- **Zack D. Films** (29.9M) is a faceless 3D studio. Its recurring generic 3D people are a *house style*, not a named mascot. Third-party claims of a 50-person team with 30 animators are unverified. — [Snaplama](https://www.snaplama.com/blog/how-to-create-animation-videos-like-zack-d-films-in-2026); [YT @zackdfilms](https://www.youtube.com/@zackdfilms/shorts)
- **Practitioner opinion only:** a recognisable mascot or theme can act as branding for faceless channels. A video digest says one "what if" channel's surge followed a switch to "What if…" titles and "more cartoonish, easily understandable thumbnails" (title and thumbnail, not mascot). Secondhand summary; the page could not be opened. — [Web search summary of recapio digest](https://recapio.com/digest/this-ai-niche-is-quietly-trending-on-youtube-copy-before-it-blows-up-by-danny-why)
- From the prior study (28 Nov notes): faces are in 69% of vidIQ's 500 breakouts but also in 82% of Eden's underperformers. A face, cartoon or not, is common rather than decisive. — [vidIQ thumbnail study](https://vidiq.com/research/youtube-thumbnail-study/); [Eden](https://eden.so/blog/what-makes-a-good-youtube-thumbnail/) (via `competition_packaging.md`)

### Inferences
- Keep the glossy "?" hero as the **viewer-avatar**, but **costume it as the role** (draftee helmet, samurai armour, astronaut suit) so the thumbnail reads "you as X" instantly. That gives the "born as" pull without borrowing a copyrighted face.
- **IP risk for copying Born in Lore literally.** Video-game characters invite Content ID claims, trademark complaints and demonetisation risk, especially if game footage or official art is used. Born in Lore appears to use animation, but likeness risk remains.
  - The original-character + real-history route avoids this. Real people who died long ago (e.g. Sidis, d. 1944) carry minimal risk; living people do not.

### Gaps
- No A/B or survey data isolates the effect of a recurring mascot in this niche.
- I could not view thumbnails, so I can't confirm whether Born in Lore draws its characters in a uniform house style.

---

## 4. Length sweet spot (8 vs 12 vs 15+ min) and Shorts strategy

### Takeaway
In this exact format, the **character-life-story cluster wins at 9-14 minutes**. Born in Lore's hits run 8:06-13:18; Real Aside and Lost Legacy run ~10 min. The **documentary "your life as" cluster runs 20-27 min** (Life on the Front, POVrank, Bernard, ANIMATED LIFE LINES). Industry data says long videos earn far more watch time and revenue, but popular-video length fell in 2025, and nobody publishes an 8-vs-12 split. For Hypothetical You, **~10-13 min** fits the animated-character cluster better than the current ~7 min. On Shorts, the breakout channels are long-form-led. Born in Lore posts very few Shorts (25K and 5.6K) and gets 300K-5.8M on long-form. Standalone real-history hook Shorts ("What if you sold ice cream in Ancient Rome?") do pull large numbers.

### Cited Findings
- **Born in Lore lengths:** 6:52 (53K) → 8:06 (1.48M) → 9:18 (610K) → 11:14 (2.41M) → 11:50 (557K) → 12:55 (1.36M) → 13:18 (5.79M) → 13:53 (414K) → 14:17 (538K) → 10:58 (297K, 3 days). — [YT](https://www.youtube.com/@Borninlore/videos)
- **Other clusters:**
  - About 10 min: Real Aside 9-11 min; Lost Legacy 8-13 min; Nightmare Wheel 3-9 min.
  - About 12-20 min: IFNation 11-20 min (its 20:04 is its 1.5M hit).
  - 19-27 min: Life on the Front 19-27; POVrank 22-26; What If 21-32 (moved from 6-7 min in 2019-20).
  - P1_Lore runs 23-35 min but gets far less than Born in Lore on the same topics: Trevor 14K vs Age of Canon's 9-min Trevor 91K.

  — channel pages above
- **Little Dot Studios whitepaper** (Feb 2026; 800+ channels, 11.2B monthly views):
  - Videos over 30 min were 39% of uploads but 82% of watch time and 70% of revenue.
  - The average length of the most popular videos fell 21% (~35 to ~28 min) from Dec 2024 to May 2025, partly tied to a Jan 2025 algorithm update.
  - "Format advantage is not constant."

  — [Tubefilter](https://tubefilter.com/2026/02/12/little-dot-youtube-video-length-whitepaper-viewer-habits-2026) (via search summary; host blocked); [Quasa](https://quasa.io/media/insights-from-little-dot-studios-2026-youtube-viewing-whitepaper-evolving-trends-in-content-and-consumption)
- **Metricool 2026** (799,718 videos, 71,177 accounts):
  - 2-4 long-form videos a week is the "sweet spot" for views.
  - Long-form engagement is down 45% year on year.
  - 61% of measured views come from the Shorts feed.
  - Channels posting about 5 Shorts a month average 8,789 views per long-form video, about 46% above typical. The lift disappears past about 35 Shorts a month.
  - Vendor data; correlational.

  — [Metricool YouTube study](https://metricool.com/youtube-study/); [Metricool press release](https://metricool.com/press-release-youtube-study-2026/); [Social Media Today](https://www.socialmediatoday.com/press-release/20260727-metricools-2026-youtube-study-reveals-a-slow-burn-effect-more-views-less/)
- **AIR (18,000 channels):** Shorts + long-form channels have more subscribers in most niches. The pattern flips in gaming, science and entertainment at scale. Correlational. Shorts were under 2% of revenue for most channels. — [AIR Media-Tech](https://air.io/en/audience-growth/do-youtube-shorts-help-your-long-form-videos-grow-data-from-18000-channels)
- **vidIQ first-10-videos study (2025 cohort):** 48.0% of Shorts-first channels hit a 10K-view video within their first 10 uploads, against 30.8% for long-form. This is the best of ten, not a typical video. — [vidIQ Research](https://vidiq.com/research/youtube-first-10-videos-study/) (via search summary)
- **Shorts in the format (YT Shorts search):**
  - Real-history hooks: "What if you sold BBQ Ribs in Ancient Egypt" 1.7M (8 mo); "What If You Brought Toothbrushes To Ancient Rome?" 599K; "What if you Sold Ice Cream in Ancient Rome?" 457K. Channel names not shown.
  - Country variants: "What If You Were Born in Bangladesh? 🇧🇩" 420K; "What if you were Born in… Nigeria…" 281K; "What If You Were Born As A Cat?" 241K.
  - "What If You Were Born as Ghost? | Call of Duty" (Short) 35K.

  — [YT Shorts search "what if you"](https://www.youtube.com/results?search_query=what+if+you&sp=EgIQCQ%3D%3D); [YT Shorts search "what if you were born as"](https://www.youtube.com/results?search_query=what+if+you+were+born+as&sp=EgIQCQ%3D%3D)
- **James Toland** (386K) pairs a 25:23 "Your Life as a Grizzly Bear" (305K) with a 2:49 "Choose Your Life as a Grizzly Bear" (113K), a cut-down/interactive companion. — [YT @Jamestoland](https://www.youtube.com/@Jamestoland/videos)
- **Born in Lore's Shorts** are two standalone single-moment hooks, not trailers: 25K and 5.6K. — [YT](https://www.youtube.com/@Borninlore/shorts)

### Inferences
- **Length:** target **10-13 min** for the comeback (about 1,500-1,900 words of VO at a brisk pace). The current ~7 min sits below every breakout in cluster A or C except Nightmare Wheel's folklore pieces. Going to 20+ min is the documentary cluster's game; at Hypothetical You's production cost per minute (bespoke 3D), it isn't justified yet. The "Live X's Entire Life in N Minutes" title also turns a stated runtime into a promise.
- **Shorts:** treat them as **standalone single-moment hooks** written for vertical, not trailers: "If you were born as X, you'd [shocking real event] 💀". The aim is about 4-8 a month, not daily (Metricool's lift band, correlational). The real-history "What if you [did modern thing] in Ancient Rome?" Shorts pattern (457K-1.7M) is a cheap feeder that suits the glossy hero.

### Gaps
- No public dataset splits retention or views at 8 vs 12 vs 15 min for animated storytelling specifically.
- Tubefilter's full Little Dot and Metricool articles could not be opened (host not allowed in this session).

---

## 5. Title formulas with evidence, question vs statement, thumbnail text

### Takeaway
Live evidence favours five 2nd-person templates:
1. **"What If You Were Born as [specific person] ? | [World/Franchise]"**
2. **"[Person]'s Whole Life, But It's Yours"**
3. **"Live [Person]'s Entire Life in [N] Minutes"**
4. **"You're [age] and [situation]: Your Life as a [role] in [event]"**
5. **"Your Life as a [specific, unusual real role]"**

Born in Lore A/B-tests a question, a command and a statement on every video, so the question form is not penalised here the way vidIQ's cross-niche data (question-ending titles ≈0.82x) suggests. The common thread is **a named, picturable identity plus a world tag**. Thumbnail-text evidence is cross-niche only (0-3 words dominate) because the niche's thumbnails could not be viewed.

### Cited Findings
- **"What If You Were Born as [X]? | [World]"**:
  - Born in Lore Ghost 5.79M; CJ 2.41M.
  - Nightmare Wheel "…Hachishakusama? | Japanese Legend" 298K.
  - No Maybe so "…Michael Jackson?" 302K.
  - Real-world variant: ¿Y si? "What If You Were Born in North Korea?" 4.0M.
  - The pipe-plus-world tag ("| Call of Duty", "| Japanese Legend", "| WWE") is near-universal in cluster A.

  — [YT search "what if you were born as", month by views](https://www.youtube.com/results?search_query=what+if+you+were+born+as&sp=CAMSBAgEEAE%3D)
- **"[X]'s Whole Life, But It's Yours"** and **"Live [X]'s Entire Life in N Minutes"**: served by Born in Lore as alternates. Copied by small channels with poor results (100-186 views), which shows the template does not carry a video alone. — [YT search](https://www.youtube.com/results?search_query=whole+life+but+it%27s+yours&sp=CAMSBAgEEAE%3D)
- **"You're 19 and Drafted: Your Life as a Soldier in the Vietnam War"** 468K, on a 2.65K channel. Statement form, with age, situation, role and war. — [YT](https://www.youtube.com/@LifeOnTheFrontHistory/videos)
- **"If You Were Born in [year] — This Is the World You Grew Up In"** 1.09M (5.21K channel). Britain's Forgotten Footprints "If You Were Born in Britain in 1955, This Is What Your Life Actually…" 341K. — [YT search](https://www.youtube.com/results?search_query=if+you+were+born+in+1956)
- **"Your Life as a [role]"**: Lost Legacy 35K-4.6M. "Your Life as Every Rank in [X]": POVrank 15K-599K; Hypothetically 888K. "Why It Sucks to Be Born as [X]": Jay Hona 3.3M (1 yr); Zoozle 127K. — channel and search pages above
- **Fantasy cluster:** "What If You Had Infinite IQ in [place]?", "What If You Were Reborn as Your [relative]'s Baby?" and "[premise] but Understood Everything?" are 2026's dominant fantasy-premise series. The 1-3M hits sit on 5-37K channels. — [YT search "what if you", month by views](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D)
- **Cross-niche (prior notes):**
  - vidIQ 2026 title study: question-ending titles ≈0.82x baseline; specific story-led titles do best.
  - vidIQ thumbnail study: no text was the most common breakout pattern (28%), then 1-3 words (24%); about 5% used shock faces.
  - YouTube's Test & Compare picks winners by watch-time share and now covers titles.

  — [vidIQ title study](https://vidiq.com/research/youtube-title-formulas-study/); [vidIQ thumbnail study](https://vidiq.com/research/youtube-thumbnail-study/); [YouTube Help](https://support.google.com/youtube/answer/16391400) (all via `competition_packaging.md`)
- **Hypothetical You's recent titles** are third-person cliffhanger statements ("She Can't Feel Fear. Her Best Friend Paid for It.") at 5-75 views. "What If You Had William James Sidis's Brain?" got 28 in 2 days. Tiny sample on a 32-sub channel, so this mostly reflects lack of distribution. — [YT @HypotheticalYouAnimated](https://www.youtube.com/@HypotheticalYouAnimated/videos)

### Inferences
- **Recommended title set for the comeback** (load all three into Test & Compare, as Born in Lore does):
  - A: "What If You Were Born as [Real Person]? | [Era/Event]"
  - B: "[Real Person]'s Whole Life, But It's Yours"
  - C: "Live [Real Person]'s Entire Life in 12 Minutes"
  - For a role rather than a person: "You're 19 and [situation]: Your Life as a [role] in [event]".
  - The person or role must be famous or vivid enough to picture without the thumbnail (e.g. "a Titanic stoker", "a Vietnam draftee", "the smartest man who ever lived").
- **Question vs statement:** no clear winner in-niche. The question form ("What If You Were Born as…?") is the searchable phrase; statements ("…But It's Yours", "You're 19 and Drafted") are the browse/curiosity form. Testing both is the evidence-based move.
- **Thumbnail (inference from cross-niche studies, not niche coding):**
  - The hero, costumed as the role, in close-up with a clear emotion, set in one iconic real setting (trench, Titanic boiler room).
  - 0-3 words, or a single age/year stamp ("AGE 19", "1969").
  - High legibility on mobile.
  - Verify against the IDs listed in section 1.

### Gaps
- No impressions or CTR data per title variant. Born in Lore's winning variant is not visible from outside.
- Thumbnail text, colour and expression patterns for the niche are uncoded (thumbnails blocked).
- Search volumes for "what if you were born as", "your life as a" etc. were not retrieved (vidIQ connector not authorised; vidiq.com blocked).
