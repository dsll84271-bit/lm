# YouTube trending and search demand right now for "real history / real story / real science behind fiction" (pulled 28 Nov 2026, 23:39-23:53 UTC)

**How this was gathered.** Everything marked **(YT)** was scraped live from youtube.com between **23:39 and 23:53 UTC on 28 Nov 2026**. I used an extended copy of the repo scraper (`/home/user/lm/whatif/tools/yt_search.py`) that adds YouTube's own filter codes ("This week"/"This month" + "Popularity", "Shorts") and reads subscriber counts from each channel page header. Raw dumps are in the session scratchpad (`/tmp/claude-0/-home-user-lm/651a2114-acd8-5895-8c7f-3010ce029196/scratchpad/yt/run1.txt` to `run5.txt`, `ac1.txt`, `ac2.txt`).

- **Measured:** view counts, YouTube's rounded upload ages ("3w ago" means 21-27 days), rounded subscriber counts, and autocomplete lists. All are YouTube's own figures at pull time.
- **Estimates (labelled "est."):** views/day = views ÷ the nominal age (3w = 21 d, 2w = 14 d, 4w = 28 d, 1mo = 30 d). Ages are rounded down, so views/day is an upper bound. "Ratio" = views ÷ current subscribers (a rough outlier signal, not vidIQ's "vs channel average").

**Caveats**
- **Geo skew.** I passed `gl=US&hl=en`, but popularity-sorted results still included many Indian, Indonesian and Latin American videos (the egress IP appears to be non-US/UK). Those are filtered out below, and the US/UK reading is approximate.
- **No Trending page or Trends data.** YouTube retired its Trending page and "Trending Now" list in July 2025. It was replaced by YouTube Charts (Trending Music Videos, Trending Movie Trailers, Top Podcasts) plus the Gaming Explore page ([TechCrunch](https://techcrunch.com/2025/07/10/youtube-is-getting-rid-of-its-trending-page-and-trending-now-list); [Tubefilter](https://www.tubefilter.com/2025/07/10/youtube-replacing-trending-tab-ranking-charts-popular-content/)). `youtube.com/feed/trending` now returns an empty feed. `charts.youtube.com`, `trends.google.com` and `suggestqueries.google.com` are all blocked by the session proxy, so **there are no Google Trends numbers**. "Trending" here means: "This week + Popularity" search results per category keyword, plus the live Gaming Explore page (which is reachable).
- **Autocomplete source.** `suggestqueries.google.com` was blocked, so suggestions came from YouTube's own endpoint (`www.youtube.com/complete/search?client=youtube&ds=yt`), called with `gl=us` and then `gl=gb`.
- **Watch pages** returned Google's "sorry"/captcha redirect, so exact publish dates and per-video categories could not be read. Ages are YouTube's rounded labels.
- **Subscriber-count bug and fix.** My first scraper pass read the *first* "subscribers" string on a channel page, which is often a *featured* channel. I fixed this to read the channel's own header (`metadataParts`) and re-ran everything; only fixed-pass numbers are used here. I spot-checked the subscriber counts in `competition_packaging.md` and they match the header values: History Buffs 1.82M, Kyle Hill 2.83M, Flare 16.8K, The Understory 51.6K, RoZoom Maps 1.29K, MovieFlame 1.91M.

---

## 1. What is trending on YouTube right now (US/UK) in Film & Animation, Entertainment, Education and Gaming that connects to films, shows, books or games?

### Takeaway
This week is dominated by four fiction properties: **GTA VI** (a week after launch, owning Gaming), the **Avengers: Doomsday final trailer** (72M in 5 days), **MrBeast's "Hunger Games in Real Life"** (110M in 2 weeks), and *Sunrise on the Reaping* reaction/breakdown content. Dune: Part Three and HBO Harry Potter are smaller, steady pre-release streams. Three trends sit inside Fiction Files' "is it real?" lane:
- **"Zack D. Films vs the original / vs real life"** fact-checks: tiny channels are getting 3-11M views.
- **The "2011 Jupiter Incident"** viral story: small explainers are getting 0.6-2M in 3-5 days.
- A **Pearl Harbor wave** ahead of the 85th anniversary: channels under 10K subs are getting 0.2-1.3M.

### Cited Findings

**Film trailers (YT, "trailer", this week, popularity, non-English filtered out)**
- "Avengers: Doomsday | Final Trailer", Marvel Entertainment (24.4M subs): 72,254,393 views, 5d. Est. about 14.4M/day. Dubbed versions add more: Latin America 10.1M, Korea 6.6M, Japan 4.4M, Spain 3.8M, Italy 3.2M, Germany 3.1M (all 5d). A fan "DESTINY" trailer concept from MovieTrailers Entertainment (579K) got 7.27M in 3d. — [YT search](https://www.youtube.com/results?search_query=trailer&sp=CAMSBAgDEAE%3D); [video](https://www.youtube.com/watch?v=Wb8Tq_HD4E8)
- "K-POP: THE DEBUT | Official Trailer (2027 Movie)", Paramount: 14,985,038 (5d). The Paramount UK cut has 2.20M (5d). — [YT](https://www.youtube.com/results?search_query=trailer&sp=CAMSBAgDEAE%3D)
- "TIMBERLAKE — Official Trailer", Apple TV (2.51M): 4,183,843 (5d). — [YT search "documentary"](https://www.youtube.com/results?search_query=documentary&sp=CAMSBAgDEAE%3D)
- "Dune: Part Three - Exclusive Teaser Trailer", IGN (20.1M): 2,237,044 (4d). Warner Bros. "Family" spot: 575,343 (4d). Entertainment Access "DUNE 3 Final Trailer": 2.19M (4w). TrailerSpot "Super Extended Trailer": 1.53M (1mo). — [YT search "dune part three"](https://www.youtube.com/results?search_query=dune+part+three&sp=CAMSBAgDEAE%3D)
- "WERWULF - Final Trailer (2026)", Wilson Cleveland (48.7K): 366,425 (3w). German "Trailer 2", The Upcoming: 501,606 (6d). "Robert Eggers' Werwulf First Reactions Are Extremely...", Marvelous Videos (1.61M): 293,403 (2w). — [YT search "werwulf"](https://www.youtube.com/results?search_query=werwulf&sp=CAMSBAgEEAE%3D)

**Gaming: GTA VI owns the category (YT, Gaming Explore page + "gta 6" this week)**
- The Gaming Explore page's top game shelf leads with Grand Theft Auto VI. "Grand Theft Auto VI Launch Trailer" (Rockstar Games): 88M views (1mo). Same-day uploads are almost all GTA 6: Caylus (21.8M) "I Busted 40 Myths in GTA 6!" 461K in 10h; Slogo "Testing If GTA 6 NPCs Actually Have Lives" 37K in 7h; Jelly "I Followed A COP In GTA 6 for 24 Hours" 6.4K in 2h. — [YouTube Gaming Explore](https://www.youtube.com/gaming)
- This week, popularity: MrBeast Gaming (63M) "If You Steal a Car in GTA 6, I'll Pay For It!" 41.6M (7d) and "Whatever You Steal in GTA 6, You Keep!" 64.5M (8d); CoryxKenshin (24.9M) "GTA 6" 14.1M (7d); IShowSpeed "EXPLORING VICE CITY - GTA 6 STREAM (EASTER EGGS)" 10.8M (6d); MeatCanyon "GTA 6 Is The Worst..." 6.0M (7d); Asmongold "The GTA 6 backlash is getting out of hand.." 5.3M (7d); CNN "$3.7B in day 1 sales: GTA 6 now one of history's biggest entertainment launches" 1.45M (7d). — [YT search "gta 6"](https://www.youtube.com/results?search_query=gta+6&sp=CAMSBAgDEAE%3D)
- **"Is it realistic?" GTA formats are winning:** Sonny Evans (559K) "Do GTA 6 NPCs Actually Have Lives?" 6.49M (9d, about 11.6x); Arean (265K) "Can You Live a Normal Life in GTA 6?" 4.31M (8d, about 16x); Any Austin (1.65M) "Grand Theft Auto VI is Full of Things You'd Never Notice" 3.49M (4d); FoltynGaming (297K) "Busting 33 MYTHS In GTA 6!" 2.0M (3d, about 6.7x); Unknown Player (798K) "GTA 6: What Actually Happens At IRREDEEMABLE?" 2.03M (6d); IGN "Los Santos vs Los Angeles: Visiting the Real Life Locations" 482K (3w); Joel Franco (56.7K) "How Accurate is GTA 6? Miami Local Plays!" 63K (8d, about 1.1x). — [YT search "gta 6 vs real life"](https://www.youtube.com/results?search_query=gta+6+vs+real+life&sp=CAMSBAgDEAE%3D); [YT search "gta 6 real life locations"](https://www.youtube.com/results?search_query=gta+6+real+life+locations&sp=CAMSBAgEEAE%3D); [YT search "how accurate is"](https://www.youtube.com/results?search_query=how+accurate+is&sp=CAMSBAgEEAE%3D)

**Entertainment: Hunger Games (YT)**
- MrBeast (528M) "$250,000 Hunger Games In Real Life": 109,629,130 views (2w), est. about 7.8M/day. MrBeast 2 (63.6M) "How I Recreated Hunger Games In Real Life": 12.78M (3d). Reaction spin-offs: Rebecca Zamolo "Hunger Games In Real Life" 1.91M (6d); Ludwin "MrBeast Has Actually Gone Insane" 1.27M (12d); FlightReacts 521K; Agent 00 466K. — [YT search "vs real life"](https://www.youtube.com/results?search_query=vs+real+life&sp=CAMSBAgEEAE%3D); [YT search "hunger games real life history"](https://www.youtube.com/results?search_query=hunger+games+real+life+history&sp=CAMSBAgEEAE%3D)
- *Sunrise on the Reaping* this week: penguinz0 (18.3M) "My Thoughts on the New Hunger Games Movie" 1.92M (7d); Teen Vogue cast "Truth or Dare" 801K (5d); The Film Theorists "How to Win EVERY Hunger Games" 459K (5d); New Rockstars "BREAKDOWN!" 302K (4d); MovieFlame "An Honest Review (As a Book Fan)" 249K (5d); Amanda the Jedi (680K) "SUNRISE ON THE REAPING is devastating | Hunger Games Explained" 195K (23h); Bryce Edward Brown "The History of Life in District 12" 194K (7d); Dieck Docs (4.71M) "How was the world of THE HUNGER GAMES created? | Documentary" 1.56M (6d). — [YT search](https://www.youtube.com/results?search_query=hunger+games+sunrise+on+the+reaping&sp=CAMSBAgDEAE%3D)

**Entertainment: HBO Harry Potter (YT, this week)**
- marcgallagher32 (484K) "HBO's Harry Potter Already Broke Its Biggest Rule" 1.02M (7d); Ei Nerd (14.7M) "DID HBO RUIN HARRY POTTER?" 1.06M (7d); MovieMaker "Don't Like the Black Snape? Don't Watch!..." 262K (6d); SuperCarlinBrothers (2.21M) "This WASN'T In The Books! First Harry Potter HBO Clip Breakdown" 136K (7d). The conversation is casting and controversy, not history. — [YT search "harry potter hbo"](https://www.youtube.com/results?search_query=harry+potter+hbo&sp=CAMSBAgDEAE%3D)

**Avengers: Doomsday explainers (YT)**
- ComicVerse (1.72M) "Every Universe That Will Appear in Avengers Doomsday!" 1.18M (7d). — [YT search "explained"](https://www.youtube.com/results?search_query=explained&sp=CAMSBAgDEAE%3D)

**Christmas films (YT, "christmas movie" this week)**
- Results are mostly full-length free movies (Nollywood, Hallmark-style, kids' compilations) such as Peppa Pig 2.03M and "A CHRISTMAS FAIRYTALE - Nigerian Movies" 885K (1d). No true-story or real-history piece reached this list. — [YT search](https://www.youtube.com/results?search_query=christmas+movie&sp=CAMSBAgDEAE%3D)
- Education-adjacent Christmas history that is trending: Tasting History with Max Miller (4.54M) "The History of Germany's Christmas Bread - Stollen" 727K (4d); CBS Sunday Morning "The story behind Jimmy Stewart's WWII service" 498K (3w); CBS "Macy's Thanksgiving Day Parade turns 100" 401K (13d). — [YT search "history"](https://www.youtube.com/results?search_query=history&sp=CAMSBAgDEAE%3D); [YT search "real story behind movie"](https://www.youtube.com/results?search_query=real+story+behind+movie&sp=CAMSBAgEEAE%3D)

**Trend 1 in the "is it real?" lane: "Zack D. Films vs the original / vs real life"** (Zack D. Films is a huge 3D-animated Shorts channel, 29.9M subs.)
- Sthenics Films (73.5K) "Zack D films Vs Original": 11.35M (3w, about 154x). Koko animation (10.6K) "Zack D. Films vs. The Original Version": 6.24M (3w, about 590x). Kamara Labs (36.3K): 4.16M (3w) and "Part 2" 2.24M (3w). IM Sports (7.86K): 3.22M (12d, about 410x). Jamstic (3.02K): 3.17M (2w, about 1,050x). Milo (2.98M) "EXPLAINING the Backstories behind ZACK D FILMS Shorts": 1.05M (6d). blue head media (3.14K) "The Truth Behind Zack D. Films Most Disturbing Video": 416K (6d, about 130x); same channel "Zack D. Films vs Original (Animals)" 874K (2w) and "(Medical Stories)" 464K (12d). Creatoras (86 subs) "Zack D. Films vs. Real Life": 178K (1d). — [YT search "zack d films vs real life"](https://www.youtube.com/results?search_query=zack+d+films+vs+real+life&sp=CAMSBAgEEAE%3D); [blue head media videos](https://www.youtube.com/channel/UCbqNBrLI-hX4E80PjSGq3zQ/videos); [YT search "real story behind" this week](https://www.youtube.com/results?search_query=real+story+behind&sp=CAMSBAgDEAE%3D)

**Trend 2 in the "is it real?" lane: the "2011 Jupiter Incident"**
- Ivan Kuria (12.9K) "The 2011 Jupiter Incident, Explained": 1.95M (5d, about 151x). Jynxzi Live "...*JYNXZI REACTS*": 2.27M (4d). Medieval History (2K subs) Short "2011 jupiter incident o algo key origin": 1.38M (4d). Emerika_96 (746) "2011 Jupiter Incident. Every entity explained.": 614K (3d). Tage Animations (5.09K) "The 2011 Jupiter Incident: The Full Story (Every Log)": 145K (3d). — [YT search "explained"](https://www.youtube.com/results?search_query=explained&sp=CAMSBAgDEAE%3D); [YT search "history"](https://www.youtube.com/results?search_query=history&sp=CAMSBAgDEAE%3D); [YT search "the odyssey real history"](https://www.youtube.com/results?search_query=the+odyssey+real+history&sp=CAMSBAgEEAE%3D)
- I found **no news or astronomy source for a real "2011 Jupiter incident"**. Web search turns up only real Jupiter impact flashes from 2009, 2010, 2012 and 2016. The "Every Log" and "Every entity explained" titles suggest a fictional, ARG or analog-horror story going viral, but its origin is **unverified**. — [Web search result: Planetary Society 2010 fireball](https://www.planetary.org/articles/2633); [Space.com 2012 flash](https://www.space.com/17534-jupiter-impact-explosion-amateur-astronomers.html)

**Trend 3: Pearl Harbor / WWII Pacific wave on long-form (YT, "pearl harbor", this month, popularity)**
- Yarnhub (3.46M) "When the US Hit Tokyo After Pearl Harbor": 19,285,944 (1mo). Est. about 320K-640K/day (age is 1-2 months).
- The War They Filmed (9.13K) "Pearl Harbor: The Film They Shot That Morning | WW2 Documentary": 1,301,438 (3w, about 143x, est. about 62K/day). Same channel "Midway 1942... Real Color Footage": 1,139,189 (3w, about 125x).
- The Concourse (1.25K) "We Drained Pearl Harbor. Here's What Was Hidden at the Bottom.": 937,102 (13d, about 750x, est. about 72K/day). Its Spanish copy (Dentro del Gigante, 382 subs) has 221K (10d).
- Where They Stood (4.47K) "What's Still at the Bottom of Pearl Harbor?": 327,802 (2w, about 73x). America Unbroken (322) "Japanese Records Show What They Actually Expected After Pearl Harbor": 216,562 (13d, about 670x). War Command Files (1.16K) "Why Roosevelt Fired Admiral Kimmel": 189,646 (2w, about 163x). The Steel Record (594) "We Watched the USS Arizona Explosion Film Backwards": 174,148 (3w, about 290x). Dark Seas (467K) "America's Accidental Payback for Pearl Harbor": 211K (3w).
- [YT search "pearl harbor"](https://www.youtube.com/results?search_query=pearl+harbor&sp=CAMSBAgEEAE%3D); [YT search "pearl harbor documentary"](https://www.youtube.com/results?search_query=pearl+harbor+documentary&sp=CAMSBAgEEAE%3D)

**Other fiction-adjacent items trending this week (YT)**
- Du Cinema (508K) "when a gangster film is too realistic": 2.87M (4d). fern (5.73M) "Why Would Apple Design It Like This?": 3.96M (6d). CinemaSins (9.14M) "Everything Wrong With The Odyssey In 33 Minutes Or Less": 536K (4d). Heavy Spoilers "THE ODYSSEY (2026) Breakdown | ... Differences To Homer": 231K (11d). Netflix "Cunk on Cinema | Official Trailer": 1.77M (4w). — [YT "documentary"](https://www.youtube.com/results?search_query=documentary&sp=CAMSBAgDEAE%3D); [YT "what the movie got wrong"](https://www.youtube.com/results?search_query=what+the+movie+got+wrong&sp=CAMSBAgEEAE%3D); [YT "christmas history documentary"](https://www.youtube.com/results?search_query=christmas+history+documentary&sp=CAMSBAgEEAE%3D)

### Inferences
- Raw demand ranks: GTA VI > Doomsday trailer > MrBeast Hunger Games > *Sunrise on the Reaping* > Dune 3 ≈ HBO Harry Potter. The "real-world" content that actually breaks out on these properties is **testing realism** (GTA NPCs, myths, "can you live a normal life") and **"in real life" stunts**. It is not historical sourcing.
- **Pearl Harbor is the hottest real-history topic on YouTube this week**, and channels under 10K subs are clearly being pushed by browse/suggested into a primed audience. The 7 Dec 85th anniversary is 9 days away. A Fiction Files angle that bridges the 2001 *Pearl Harbor* movie and the real event lands in a live wave, and the movie-accuracy supply is stale (see Q3).
- Zack D. Films fact-checks and the Jupiter Incident show the "is it real?" itch is huge, *when the subject is something viewers just watched*. Both are Shorts-native, viral-fiction subjects. A Fiction Files "Reality Score" Short on viral Zack D. Films claims fits the series frame (inference, untested).

### Gaps
- No official YouTube Trending or Charts data: the page is retired, and charts.youtube.com plus Google Trends are blocked here. "Trending" is inferred from popularity-sorted, date-filtered search plus Gaming Explore.
- Results skew non-US. I could not force a US/UK IP, so a UK-specific list was not possible.
- The "2011 Jupiter Incident" origin could not be identified.

---

## 2. What are people searching? (YouTube autocomplete, US and GB)

### Takeaway
Autocomplete points to search demand that is **film-title-first and horror/childhood-heavy** ("real story behind coraline / peter pan / the conjuring / teletubbies / 99 nights in the forest"). On Fiction Files' candidate topics, the clearest search hooks are:
- **"gta 6 vs real life"**: the deepest "real" tree, with 14 suggestions.
- **"pearl harbor real footage / movie vs reality / true story"**.
- **"vietnam draft lottery explained / numbers / televised"** and "1969 draft lottery full video".
- **"christmas truce 1914 real footage"**.
- **"dune real story / sandworm real life / is dune based on islam / what is dune really about"**.
- **"is hunger games based on a true story"** and **"is harry potter based on a true story"**.
- **Nolan's *The Odyssey*** accuracy ("how accurate is the odyssey", "historian reacts to the odyssey", "real history behind odyssey").

"sunrise on the reaping real" returns **nothing relevant**, and "nicolas flamel real life" appears only in GB.

### Cited Findings
All lists are verbatim YouTube autocomplete (`www.youtube.com/complete/search?client=youtube&ds=yt`), pulled 28 Nov 2026 about 23:37 UTC. "GB-only" = extra suggestions with `gl=gb`. — [YouTube autocomplete endpoint](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=real+story+behind)

**Generic niche seeds**
- **real story behind**: coraline | lone survivor | peter pan | 99 nights in the forest | jeepers creepers | teletubbies | the conjuring | alice in wonderland | thanksgiving | the titanic | chucky | wrong turn | the blind side | the exorcist. *GB-only:* masha and the bear | **nolan's the odyssey** | hamood habibi | fairy tales | hello kitty | five nights at freddy's | war dogs | project x | baby reindeer.
- **true story behind**: coraline | blippi | wrong turn | granny | 99 nights in the forest | the conjuring | peter pan | jeepers creepers | teletubbies | barney | stranger things | disney characters | candyman | ww2 brick throw. *GB-only:* masha and the bear | hacksaw ridge | lilo and stitch | legends | primetime | halloween | the watcher.
- **real history behind**: kcd2 | game of thrones | kcd | odyssey | outlander | ghosts | (then "real story behind" lone survivor / coraline / fairy tales / peter pan / teletubbies / team star / nolan's the odyssey). *GB-only:* the odyssey.
- **real history of**: thanksgiving | slavery | communism | communism matt walsh | the american indian | the crusades | christopher columbus | halloween | israel | kcd2 | africa | watergate | america | palestine. *GB-only:* kcd | assassin's creed | robin hood | jesus | vikings | hitler | vampires | ww2.
- **how accurate is**: red dead redemption 2 | the hume body pod | **the odyssey** | apple watch calorie counter | young washington | primetime | holodex ai grading | cal ai | hamilton | carbon dating | ancestry dna test | apocalypto | whoop | the rookie. *GB-only:* narcos | garmin… | troy | chernobyl hbo | kingdom of heaven.
- **historian reacts**: (bare) | to oversimplified | to matt walsh | to epic the musical | to erb | to assassin's creed | to hamilton | to the odyssey | to troy | to red dead redemption 2 | to downfall | to kingdom come deliverance 2 | to the king | to battlefield 1. *GB-only:* to philomena cunk | to napoleon | to movies.
- **what inspired**: … fnaf | the backrooms | stranger things | star wars | jeepers creepers | the matrix | verity | game of thrones. *GB-only:* tolkien | jaws | lord of the rings.
- **science behind**: muscle growth | **project hail mary** | manifestation | … | **interstellar** | … (the only fiction titles in the list).
- **is it real**: music and AI noise ("is it real or ai", "is it real or cake"). Not useful. **"vs real life"** returned no suggestions.
- **based on a true story**: mostly the Peacock series / songs. **"christmas movie real story"**: "christmas movie based on true story" | "christian christmas movies based on true story" | "christmas movies true stories". **"christmas movies based"**: "…on true story" | "…on true events" | "…faith based" | "…full movies based on true story".

**Candidate-topic seeds**
- **draft lottery**: (bare) | vietnam | reaction | nba 2026 | nhl | **1969** | sound | 2023 | reaction nhl | changes | reaction 2026 | 2025 reaction | 2k26 | wnba. Sports noise dominates.
- **vietnam draft lottery**: (bare) | **explained** | **full video** | 1970 | **numbers** | military draft lottery | … in thailand | vietnam war draft lottery reaction | vietnam war draft lottery | **televised**. GB is the same set.
- **1969 draft lottery**: (bare) | full video | full | almanac the 1969 draft lottery | 1969 vietnam war draft lottery.
- **hunger games real**: real or not real | real life | reaping | reaping scene | reaper | reaping trailer | real | real life theory | reality | real life edit | **real life parallels** | real life mrbeast | reality tv | reality show.
- **is hunger games based on**: "is hunger games based on a true story" | "is hunger games real" | "is hunger games good".
- **sunrise on the reaping**: trailer | interview | audiobook | clips | review | ending | trailer reaction | soundtrack | fan film | react | cast interview | cast | scene. **"sunrise on the reaping real"**: no relevant suggestions (only "sun rising free footage", "sunrise murnau").
- **panem**: anthem | **history** | (bare) | academy | explained | propaganda | **map** | national anthem | "panem today panem tomorrow" | theme | lore | **panem et circenses**.
- **pearl harbor**: memorial | attack scene | movie | attack | soundtrack | trailer | full movie | doolittle raid | scene | reaction | **footage** | ending | movie attack scene.
- **pearl harbor real**: **real footage** | real video | real life | real | **real story** | real film | **pearl harbor movie vs reality** | in real time | attack real video | **true story**.
- **pearl harbor movie**: attack scene | reaction | trailer | scenes | ending | doolittle raid | clips | review | bombing japan scene | soundtrack | danny and evelyn | 2001. *GB-only:* hospital scene | **recap** | plane scene.
- **dune real**: (bare) | reality to experience | real stars | **real story** | **real life** | realty | **what is dune really about** | ornithopter real life | **sandworm real life** | dune movie reality. *GB-only:* **dune movie real story**.
- **is dune based on**: **is dune based on islam** | **what is dune based on** | what is dune prophecy based on.
- **dune messiah**: audiobook | trailer | explained | summary | book | chant | review | audiobook full | analysis | book review | quinn | animatic | teaser.
- **dune part three**: trailer | trailer reaction | interview | chant | official trailer reaction | trailer music | official trailer | teaser | final trailer | final trailer reaction | prologue | discord | soundtrack.
- **frank herbert**: audiobook | interview | dune | children of dune | dune interview | … | **documentary** | dune messiah | **biography** | **charismatic leaders** | destination void | ucla. *GB-only:* **frank herbert islam** | star wars | other books.
- **harry potter real**: real scream | real wand | real life | realizes he's a horcrux | real name | … | real life couples | … *GB-only:* **real life locations** | real fx wand | **real locations** | real life duel.
- **is harry potter based on**: **"is harry potter based on a true story"** | "…based on real story" | "…based on star wars".
- **harry potter hbo**: trailer | (bare) | max series | clip | series trailer | trailer reaction | trailer 2 | … | snape | cast | trailer breakdown | behind the scenes.
- **nicolas flamel**: fantastic beasts | harry potter | scene | saves paris | crimes of grindelwald | … | philosopher's stone | ck3 | **documentary** | wand | death. *GB-only:* scene harry potter | magic | **nicolas flamel real life**. **the real nicolas flamel**: "the real nicolas flamel harry potter". *GB-only:* "the secrets of nicholas flamel" | **"who was nicolas flamel"**.
- **christmas truce**: sabaton | **1914** | commercial | reaction | sabaton reaction | **ww1** | movie | scene | "of 1914 band" | edit | 1914 reaction | song | countryballs. *GB-only:* **advert** | advert reaction | "of world war 1" | "1914 sainsbury's reaction". **christmas truce real**: **"christmas truce 1914 real footage"** | "the christmas truce what really happened in the trenches in 1914".
- **gta 6 real**: real dimez | **real life locations** | realism | … | **real life** | real estate | **real life comparison** | real cars | realistic gameplay | … *GB-only:* real actors | realistic driving | **real characters**.
- **gta 6 vs real life**: (bare) | **locations** | **comparison** | **miami** | trailer | cars | video | side by side | caylus | graphics | **map** | clip | footage | jelly. **vice city real**: real life | **real life locations** | … | real places | … | **real life miami** | real location | **real story**.
- **dexter real**: almost all in-show "dexter realizes…" moments plus "real knife", "real father". No real-world demand signal.
- **avengers doomsday real**: real trailer | real leak | … | **real story** | real movie | … | real life | … | real villain. Leak-hunting dominates.
- **werwulf**: trailer 2026 | trailer | trailer reaction | interview | final trailer | trailer 2 | robert eggers | 4k | reaction | … | breakdown | soundtrack | discord quest. **werewolf real**: real life | real | real footage | **real story** | real encounter | …
- **Christmas classics**: "is home alone" → **"is home alone based on a true story"**, "is home alone was realistic". "it's a wonderful life", "miracle on 34th street", "rudolph" and "the polar express" return only full movie / scene / song suggestions. Not one "true story" suggestion.

### Inferences
- **People don't search "Sunrise on the Reaping real history".** They search the film, its reactions and its scenes, plus generic "is hunger games based on a true story / real life parallels". A draft-lottery video should be titled for **"Vietnam draft lottery" / "1969 draft lottery"** searchers ("explained", "numbers", "televised" all autocomplete) and borrow the Hunger Games hook in the thumbnail and first lines, not rely on a Hunger Games keyword.
- **Pearl Harbor has the strongest movie-vs-reality search phrase** of all the candidates ("pearl harbor movie vs reality", "pearl harbor true story", "real footage").
- For Harry Potter, "real life locations" (GB) and "is harry potter based on a true story" are bigger hooks than Flamel. Flamel's autocomplete is mostly Fantastic Beasts scenes, so Flamel works better as a Short or as one segment.
- **Unplanned leads:** "real story behind nolan's the odyssey", "how accurate is the odyssey" and "historian reacts to the odyssey" all show up in autocomplete. "real history of kcd2", "how accurate is red dead redemption 2", "science behind project hail mary" and "real story behind 99 nights in the forest" are other active real-vs-fiction searches.

### Gaps
- YouTube autocomplete gives suggestion order only, no volumes. Google Trends (relative interest) was blocked. vidIQ keyword scores need MCP authorisation, which this session does not have.
- The `gl` parameter visibly changes the lists, but suggestions may also be shaped by the egress IP. Treat the US-vs-GB split as indicative.

---

## 3. Current YouTube search results for the top candidate topics: demand vs competition

### Takeaway
- **Pearl Harbor:** hot demand, weak movie-accuracy supply. Best risk/reward.
- **Vietnam draft:** a strong second-person "your life as a draftee" wave, but direct "1969 draft lottery" videos stall under 1.5K.
- **Hunger Games:** saturated by lore/MrBeast. Real-history Shorts barely register.
- **Dune:** lore is booming for tiny channels, but the real-sources angle is unproven (4.8K max).
- **Nicolas Flamel / HBO Potter:** almost no fresh real-history supply and modest demand. A real map format (RoZoom 226K) beats biography.
- **Christmas Truce:** long-form is held by old institutional videos; Shorts are flooded daily.
- **Christmas film true stories:** "true story" searches return free full movies. The working format is "[film] facts / the story behind [star]".

### Cited Findings (all YT, 28 Nov 2026; ratio = views ÷ subs; vpd = est. views/day)

**A. 1969 draft lottery / Vietnam draft (Sunrise on the Reaping tie-in)**
- Relevance search "1969 draft lottery" is held by old videos: Simple History "The Vietnam War Draft" 2.26M (9y); Ed Montgomery "GETTING DRAFTED IN 1969" 513K (12y); "CBS News Lottery Draft -1969" re-upload 305K (15y); Unstripped Voice 261K (6y); CBS Sunday Morning "Almanac: The 1969 draft lottery" 212K (6y). **Recent uploads flop:** Vietnam War Explained (18.3K) "What Was Your Number? The TERRIFYING Night of the 1969 Draft Lottery" 797 (4w); True Archives (287K) "The SHOCKING Truth About the Vietnam Lottery System | 1969" 1,408 (8mo); Last Post History 703 (1y); Whole List (11.1K) "1969 Vietnam Draft Lottery: The Night Every Birthday Got a Number" 11 (7h). — [YT search](https://www.youtube.com/results?search_query=1969+draft+lottery&sp=EgIQAQ%3D%3D)
- **The month's breakouts are second-person "you're drafted" stories, not the lottery itself:** Life on the Front (2.62K) "You're 19 and Drafted: Your Life as a Soldier in the Vietnam War" 462,702 (3w, about 177x, vpd about 22K); The Old Neighborhood (450) "What Army Basic Training Was REALLY Like in 1969" 264,781 (3w, about 590x); Forgotten US Military (1.66K) "Drafted vs. Enlisted in Vietnam: 11 Differences That Decided Your Odds" 237,555 (13d, about 143x, vpd about 18K) and "The BEST (and Worst) Year to Be Drafted During Vietnam 1965-1972" 85,538 (3w); The Unsealed Files (626) "The Truth Behind Grunts in Vietnam" 147,540 (1mo). The PNG Files "The Night the Draft Lottery Decided Their Lives: 15 Things Every Vietnam Draftee Remembers" got only 9,667 (4w). — [YT search "vietnam draft lottery" month/popularity](https://www.youtube.com/results?search_query=vietnam+draft+lottery&sp=CAMSBAgEEAE%3D)
- Shorts: A Measured Look (13 subs) "How One Glass Bowl Decided Who Went to War" 1.3K. Whole List "The 1969 Draft Lottery Had a Second Drawing: Letters" 4. Fiction Files' own Shorts on its channel page: "What Was Your 1969 Draft Number? 🎂" 839, "The Hunger Games Author's Father Went to War" 458, "America Held a Real Reaping in 1969" 38, "The Real 'Reaping' Was Rigged by Accident" 51. — [YT Shorts search](https://www.youtube.com/results?search_query=draft+lottery&sp=EgIQCQ%3D%3D); [Fiction Files Shorts](https://www.youtube.com/@FictionFilesHQ/shorts)
- Fiction Files' long-form "Sunrise on the Reaping Is Based on Something Real" was uploaded about 3 days ago. Its view count was not shown on the channel page. — [Fiction Files videos](https://www.youtube.com/@FictionFilesHQ/videos)

**B. Pearl Harbor at 85**
- Demand (this month): see Q1 Trend 3. Seven channels under 10K subs got 174K-1.3M each in 2-4 weeks.
- **Movie-accuracy supply is old or tiny:** Weird History (4.74M) "Everything Michael Bay's Pearl Harbor Got Wrong" 103,650 (2y) and a 2019 version 69,961 (7y); The Cynical Historian "Pearl Harbor | Based on a True Story" 281K (9y); Mr Sunday Movies 710K (7y); Screen Junkies Honest Trailer 4.34M (10y); Reel History (134K) "My Unpopular Opinion of 'Pearl Harbor'" 56K (11mo); TV Time Capsule (34.6K) "15 INSANE Facts" 637 (2mo); Real or Reel (35) "How Accurate Is Michael Bay's Movie?" 653 (3w); ChronoForge (10) 8 views (4mo). — [YT search "pearl harbor movie accuracy"](https://www.youtube.com/results?search_query=pearl+harbor+movie+accuracy&sp=EgIQAQ%3D%3D)
- Shorts (this month, mostly last 24h): Blackout (60K) "How Did Hitler React When Japan Attacked Pearl Harbor?" 728K (11mo); An (199K) "PEARL HARBOR | Rafe's Daring Gambit…" (film clip) 50K; Deadpan Atlas (5.14K) "Pearl Harbor: Why Japan Bombed the Country That Sold It Most of Its Oil" 2.3K (8h); Ken Merrell "They Wouldn't Let Him Touch a Gun. Then Pearl Harbor Happened." 7.6K (13h); most others 21-1.7K. — [YT Shorts](https://www.youtube.com/results?search_query=pearl+harbor&sp=EgIQCQ%3D%3D); [YT Shorts this month](https://www.youtube.com/results?search_query=pearl+harbor&sp=EgQIBBAJ)

**C. Hunger Games / Sunrise on the Reaping real-world angle**
- "hunger games real life history" (month): MrBeast/MrBeast 2 dominate (see Q1). The Common Thread (757K) "The Real-Life Hunger Games Manhunt Tour, Sarajevo Safari" 220K (2w). Echoes of Panem (978) "All 75 Hunger Games Victors Explained" 103K (13d, about 105x). Movie Overload (209K) 129K (9d). — [YT](https://www.youtube.com/results?search_query=hunger+games+real+life+history&sp=CAMSBAgEEAE%3D)
- "sunrise on the reaping real history" (month) returns only reviews, recaps and breakdowns: Jeremy Jahns 718K (11d); MovieFlame recap 470K (11d) and breakdown 337K (8d); Rachel A Ramras "What the Sunrise on the Reaping Movie Got Right & Wrong" 428K (8d); ScreenCrush 415K; Frame By Frame (2.71K) "The Entire Hunger Games Timeline Explained" 157K (1mo, about 58x). **No real-history video in the top 12.** — [YT](https://www.youtube.com/results?search_query=sunrise+on+the+reaping+real+history&sp=CAMSBAgEEAE%3D)
- Real-history Shorts are small: FirstCuriosity (45.7K) "Suzanne Collins Reveals Iraq War Inspiration Behind The Hunger Games" 24K; Know in Minutes "The Hunger Games Was Based on REAL Rome 😳🔥" 1.9K; Twist and Tell "The REAL History Behind The Hunger Games 🏹" 1.6K; Azia Celestino "Is THE HUNGER GAMES Based On A True Story?" 1.8K; DARK LOGS (47.3K) "Millionaire Who Created His Own Hunger Games #TrueCrime" 129K. — [YT Shorts](https://www.youtube.com/results?search_query=hunger+games+real+history&sp=EgIQCQ%3D%3D)

**D. Dune: Part Three real sources**
- Lore booms for micro-channels (month): The Stick Lore (4.78K) "The Golden Path FULLY Explained" 367K (2w, about 77x), "Dune: The Butlerian Jihad, the Complete Story" 153K (8d), "God Emperor of Dune FULLY Explained" 119K (7d), "Dune Part 3 FULLY Explained: Dune Messiah" 95K (4w), "The ENTIRE Story of Dune Messiah in 69 Minutes" 79K (9d); Remind Me Again (1.39K) "The ENTIRE Dune Timeline Explained" 220K (11d, about 158x); UniSciVerse (1.44K) "Every Single Great House in Dune EXPLAINED" 248K (13d, about 172x); Daniel Greene (635K) 17-hour megasummary 209K (5d); Cuentame la Peli (2.04K) "Dune EXPLAINED: everything you need to know before watching Part Three" 401K (7d, about 196x). — [YT "dune messiah explained"](https://www.youtube.com/results?search_query=dune+messiah+explained&sp=CAMSBAgEEAE%3D); [YT "dune part three" week](https://www.youtube.com/results?search_query=dune+part+three&sp=CAMSBAgDEAE%3D)
- The real-inspiration angle is thin and old: Alt Shift X (2.04M) "The real Dune" 26.0M (4y) and "Author of Dune: Frank Herbert's extraordinary life" 1.05M (1y); Let's Talk Religion (1.09M) "Dune, Islam & Religion" 1.95M (2y); Asmimov "Frank Herbert: 'My Arab friends wonder why it's called science fiction.'" 698K (3y). Recent: Bullets & Spandex (45.7K) "WTF Inspired the World of Dune?" 7.9K (3mo, 0.17x); Scribbled Stan (114) "Everything Dune Stole From History" 4,790 (1d). — [YT](https://www.youtube.com/results?search_query=dune+real+history+inspiration+frank+herbert&sp=EgIQAQ%3D%3D)
- Science-of-fiction crossover that works: Ship-Yard (16.9K) "Every Sci-Fi Movie Gets This Wrong (Except Dune)" 624K (3w, about 37x). Same channel "Every Deep Sea Movie Gets This Wrong (Except The Abyss)" 335K (3w). — [YT "what the movie got wrong"](https://www.youtube.com/results?search_query=what+the+movie+got+wrong&sp=CAMSBAgEEAE%3D)
- Shorts: IXTizzy (42.1K) "Dune Predicted the Future 60 Years Ago" 12K; Plotdive "What Happens to Paul After His Eyes Turn Black?" 54K. — [YT Shorts week](https://www.youtube.com/results?search_query=dune&sp=EgQIAxAJ)

**E. Nicolas Flamel / HBO Harry Potter**
- Relevance "nicolas flamel real history": Mr. Mythos (694K) "The Suspicious Death of an Immortal Alchemist" 373K (2y); Harry Potter Theory (761K) 213K (6y); Free Documentary "Mysteries of Paris: Nicolas Flamel & Alchemy" 44K (3y); Mysteria (333K) "The True Story Behind Nicolas Flamel" 20K (1y); Kings and Things "Who was the real Nicolas Flamel?" 40K (7y). Recent: Potterverse (5.52K) "The REAL Story of Nicholas Flamel in Harry Potter" 863 (7mo); Lore for Sleep 832 (12d); Cryptum Vault 1,158 (3mo). — [YT](https://www.youtube.com/results?search_query=nicolas+flamel+real+history&sp=EgIQAQ%3D%3D)
- This month: nothing on Flamel above 37.6K. The top result is Ancient History (57.6K) "Ancient Alchemy Comes to Life in a Modern Lab!" 37.6K (13d). History Camp (120K) "Who ACTUALLY Searched for the Philosopher's Stone" 123K (2w, about 1x). — [YT "nicolas flamel" month](https://www.youtube.com/results?search_query=nicolas+flamel&sp=CAMSBAgEEAE%3D); [YT "philosopher's stone alchemy history"](https://www.youtube.com/results?search_query=philosopher%27s+stone+alchemy+history&sp=CAMSBAgEEAE%3D)
- Real-world Potter that works: RoZoom Maps (1.29K) "[Harry Potter] Voldemort's Entire Life on a Real Map of Britain" 226,375 (2w, about 175x, vpd about 16K). Go Went Go (1.99M) Scotland / "birthplace of Harry Potter" travel 926K and 532K. — [YT "harry potter real history"](https://www.youtube.com/results?search_query=harry+potter+real+history&sp=CAMSBAgEEAE%3D)

**F. 1914 Christmas Truce**
- Relevance: Sainsbury's "1914" ad 26.9M (12y); Sabaton "Christmas Truce" 20.6M (5y); *Joyeux Noel* clip 15.0M (13y); "Oh! What A Lovely War" clip 1.04M (15y); Imperial War Museums "What really happened in the trenches in 1914?" 567K (5y); History Hit (2.03M) "The Real History of the Christmas Truce of 1914" 84K (2y); War Stories / History Hit 162K (4y); The Incredible Journey (414K) 88K (1y). A new upload, TIMELESS HISTORY, had 0 views at 46 min. — [YT](https://www.youtube.com/results?search_query=christmas+truce+1914&sp=EgIQAQ%3D%3D)
- "christmas truce" this month is **hijacked by 2026 news** (a Russia–Ukraine "Christmas truce" and a Naga–Kuki "Christmas truce" in Manipur). Top: Микола Давидюк 502K (7d). — [YT](https://www.youtube.com/results?search_query=christmas+truce&sp=CAMSBAgEEAE%3D)

**G. Christmas film true stories**
- "christmas movie based on true story" returns free full-length films (Epic Movie Nexus 1.37M, 1y; Emotions Every Day 912K; KaleidoScreen 79K, 9d). No explainer ranks. — [YT](https://www.youtube.com/results?search_query=christmas+movie+based+on+true+story&sp=EgIQAQ%3D%3D)
- *It's a Wonderful Life*: CBS Sunday Morning "The story behind Jimmy Stewart's WWII service" 498K (3w); CineTime Capsule (14.4K) "Cast: Where Are They Now? | What Really Happened to Them?" 71K (2w, about 5x); American Vintage Tales (61.4K) "35 STRANGEST Facts" 219K (11mo); "JIMMY" biopic official clip 14.5K (1mo); Ryan K Films "The Town That Inspired…" 5.7K (1y); Unauthorized Lives "Jimmy Stewart's True Story" 260 (3w). — [YT](https://www.youtube.com/results?search_query=it%27s+a+wonderful+life+true+story&sp=EgIQAQ%3D%3D); [YT "real story behind movie"](https://www.youtube.com/results?search_query=real+story+behind+movie&sp=CAMSBAgEEAE%3D)
- Home Alone: Me Atrapaste (111K) "Why Home Alone Would Be IMPOSSIBLE to Make Today" 551K (9d, about 5x). McDonald's/Disney+ "The Home Alone Meal" ad 2.15M (11d). — [YT](https://www.youtube.com/results?search_query=is+home+alone+realistic&sp=CAMSBAgEEAE%3D)
- "dark history of christmas" is small this month. Best results: Behind The Laugh Track (171 subs) "George C. Scott's Scrooge: The Dark Story Behind A Christmas Carol (1984)" 25.4K (8d, about 150x); Mystik Manor "The Real Folklore Behind A Christmas Carol" 14K (2w); WE3PL "EBENEZER Explained: The Dark Origins of Every Ghost" 12.6K (2w). Watch Quill (3.01K) "A Christmas Carol: Was Scrooge Actually a Bad Boss? (Bob's Pay Today)" 180K (2w, about 60x). — [YT](https://www.youtube.com/results?search_query=dark+history+of+christmas&sp=CAMSBAgEEAE%3D); [YT](https://www.youtube.com/results?search_query=christmas+history+documentary&sp=CAMSBAgEEAE%3D)
- Nostalgia "lost Christmas" is booming for micro-channels: The American Rooms (5.29K) "Walking Through a 1966 Woolworth at Christmas" 201K (4w); Lost American Christmas (2.78K) "20 FORGOTTEN Christmas Party Foods Mom Served in the 1960s" 149K (2w); Fireside History (399) "The Forgotten Christmas of Colonial America" 99K (2w); American Archive (480) "Christmas in 1926" 81K (4d). — [YT](https://www.youtube.com/results?search_query=christmas+history+documentary&sp=CAMSBAgEEAE%3D)

**H. Unplanned candidate: Nolan's *The Odyssey***
- CinemaSins 536K (4d); Heavy Spoilers "Differences To Homer" 231K (11d); The Rest Is History Short "Historian Tom Holland reviews The Odyssey" 266K; Kings and Generals "Who Really Wrote the Iliad and Odyssey?" 124K (9d); Honor Cargill-Martin (13K) "Scholars think they may finally have found the location of Homer's Ithaca" 135K (1mo, about 10x); The Ancients (58.9K) "Pirates Of The Bronze Age: The REAL Story Behind The Trojan War" 83K (13d); Цифровая история "Nolan's 'Odyssey': A Historian's Review" 58K (2d). Tiny channels doing "Is ODYSSEY a True Story?" and "Was Odysseus Real?" got 389-795. — [YT "the odyssey real history"](https://www.youtube.com/results?search_query=the+odyssey+real+history&sp=CAMSBAgEEAE%3D); [YT "the odyssey historian"](https://www.youtube.com/results?search_query=the+odyssey+historian&sp=CAMSBAgEEAE%3D); [YT Shorts](https://www.youtube.com/results?search_query=historian+reacts+movie&sp=EgIQCQ%3D%3D)

### Inferences — demand vs competition scorecard (my judgment from the numbers above)
| Topic | Live demand on YT now | Fresh real-history competition | Verdict |
|---|---|---|---|
| Pearl Harbor (movie vs reality) | **Very high** (Yarnhub 19M; 7 micro-channels at 174K-1.3M in ≤1 month) | **Weak**: newest serious "movie got wrong" piece is 2y old; recent ones under 1K | **Best now**: publish by about 4 Dec |
| Vietnam draft / 1969 lottery | **High** for second-person draftee stories (238K-463K on channels under 3K) | Direct lottery videos stall (11-1.4K) | Good **if** framed as "You're 19 and your birthday was just drawn", not "the lottery explained" |
| Sunrise on the Reaping real history | High film demand, **no real-history searches** | Recaps/lore saturated; real-history Shorts 1-2K | Use as a hook, not the keyword |
| Dune real sources | High lore demand (micro-channels at 150K-400K) | Real-sources supply thin; one recent attempt 4.8K | Medium. Consider a science or map angle (Ship-Yard 624K) over a biography |
| Nicolas Flamel | Low (best this month 37K) | Low | Short or segment only. A "real map of Britain" Potter format pulls far more (226K) |
| Christmas Truce | Huge evergreen Shorts; long-form owned by IWM/History Hit/ads | Shorts flooded daily (about 10 uploads in 2 weeks at about 1-2K each) | Long-form risky; Shorts saturated |
| Christmas film true stories | Modest (facts formats 70K-220K) | Little direct competition | Niche-fit evergreen; low ceiling |
| Nolan's *The Odyssey* (new) | Medium-high (CinemaSins 536K/4d; historian Short 266K) | Few small-channel real-history uploads | Worth a look as a January evergreen |

### Gaps
- No search-volume numbers (Trends/vidIQ blocked or unauthorised). "Demand" is views on what ranks, which mixes in browse traffic.
- Relevance-sorted results can hide brand-new small uploads. "This month + popularity" was used to offset this.
- Exact upload dates could not be read (watch pages were captcha-blocked), so views/day figures are estimates.

---

## 4. Which recent (last 30 days) videos in the niche are outliers, and what titles and formats do they use?

### Takeaway
The clearest new outlier pattern is **"[Famous film]: What the Movie Didn't Tell You / Got Wrong About the Real [person/team]"**, run as a **repeatable series on a single genre**:
- Beneath The Game (19.4K subs): sports films, **8 of its last 15 uploads at 245K-808K**.
- History in Moments (16.1K): Wild West, with one breakout of 838K.
- Sepia Diamond (489): baseball films, 126K.

Other outlier families:
- **"[Film] was more real than you know"**: ScreenPuff 7.1M.
- **"Was [fiction] based on a real…?"** on horror/kids' IP: AHSLore 236K on 1.46K subs; Candyman 543K on 14.1K.
- **"How historically accurate is [anime/game]"**: CanonClash 363K on 4.87K.
- **"Zack D. Films vs Original"**: 3-11M on 3-74K subs.
- **"Real map" fiction geography**: RoZoom Potter 226K on 1.29K.
- **WWII "film they shot / drained / what's at the bottom"** documentaries.

Almost all the winners are **declarative, verdict-led titles** ("Was WAY Worse Than…", "Is Darker Than…", "Got Wrong About…"), not questions.

### Cited Findings (YT; uploaded ≤ about 1 month ago; ratio = views ÷ current subs)
| Views | Age | Channel (subs) | Ratio | Title |
|---|---|---|---|---|
| 11.35M | 3w | Sthenics Films (73.5K) | ~154x | Zack D films Vs Original |
| 7.12M | 3w | ScreenPuff (119K) | ~60x | The Hangover was more real than you know ([video](https://www.youtube.com/watch?v=nsp6VsgWw6I)) |
| 6.24M | 3w | Koko animation (10.6K) | ~590x | Zack D. Films vs. The Original Version |
| 3.17M | 2w | Jamstic (3.02K) | ~1,050x | Zack.D.Films Vs Original |
| 2.84M | 3w | Its a Wrap (22.5K) | ~126x | Why I Am Legend's Outbreak Is Worse Than You Think |
| 1.95M | 5d | Ivan Kuria (12.9K) | ~151x | The 2011 Jupiter Incident, Explained |
| 1.30M | 3w | The War They Filmed (9.13K) | ~143x | Pearl Harbor: The Film They Shot That Morning \| WW2 Documentary |
| 937K | 13d | The Concourse (1.25K) | ~750x | We Drained Pearl Harbor. Here's What Was Hidden at the Bottom. |
| 838K | 3w | History in Moments (16.1K) | ~52x | Bonnie and Clyde Were WAY Worse Than the Movie Showed ([video](https://www.youtube.com/watch?v=4izklOHFKzc)) |
| 808K | 1mo | Beneath The Game (19.4K) | ~42x | Gridiron Gang: The Real Ending Hollywood Didn't Want You to See |
| 656K | 2w | Beneath The Game (19.4K) | ~34x | We Are Marshall: The True Story of the Coach Who Didn't Get on the Plane |
| 624K | 3w | Ship-Yard (16.9K) | ~37x | Every Sci-Fi Movie Gets This Wrong (Except Dune) |
| 575K | 4w | Beneath The Game (19.4K) | ~30x | Remember the Titans: What the Movie Got Wrong About the Real 1971 Team ([video](https://www.youtube.com/watch?v=CBgRU1-UFn8)) |
| 543K | 3w | unMIXD (14.1K) | ~38x | The Terrifying True Story Behind Candyman - They Came Through Her Bathroom Mirror |
| 463K | 3w | Life on the Front (2.62K) | ~177x | You're 19 and Drafted: Your Life as a Soldier in the Vietnam War |
| 416K | 6d | blue head media (3.14K) | ~130x | The Truth Behind Zack D. Films Most Disturbing Video |
| 363K | 1mo | CanonClash (4.87K) | ~75x | How Historically Accurate Is Spy x Family ([video](https://www.youtube.com/watch?v=6WAXVQN-xP8)) |
| 301K | 3w | Rahasya Canvas (18.7K) | ~16x | Why Did 1,500 People Die on the Titanic? \| The Real Story |
| 241K | 2w | Okeanos History (8.27K) | ~29x | The Real Reason Puerto Rico Never Became a US State |
| 236K | 2w | AHSLore (1.46K) | ~160x | The Real Crimes Behind American Horror Story |
| 226K | 2w | RoZoom Maps (1.29K) | ~175x | [Harry Potter] Voldemort's Entire Life on a Real Map of Britain |
| 220K | 11d | Remind Me Again (1.39K) | ~158x | The ENTIRE Dune Timeline Explained (10,000 Years to Part 3) |
| 180K | 2w | Watch Quill (3.01K) | ~60x | A Christmas Carol: Was Scrooge Actually a Bad Boss? (Bob's Pay Today) |
| 138K | 3w | Jack Mercer (2.4K) | ~58x | The Real Essex Boys Were Darker Than 'Rise of the Footsoldier' Made It Look (UK) |
| 126K | 3w | Sepia Diamond (489) | ~259x | The Real Story Behind The Natural Is Darker Than the Movie |
| 25K | 8d | Behind The Laugh Track (171) | ~150x | George C. Scott's Scrooge: The Dark Story Behind A Christmas Carol (1984) |

Sources: [YT "true story behind"](https://www.youtube.com/results?search_query=true+story+behind&sp=CAMSBAgEEAE%3D); [YT "real history behind"](https://www.youtube.com/results?search_query=real+history+behind&sp=CAMSBAgEEAE%3D); [YT "real story behind movie"](https://www.youtube.com/results?search_query=real+story+behind+movie&sp=CAMSBAgEEAE%3D); [YT "worse than the movie"](https://www.youtube.com/results?search_query=worse+than+the+movie&sp=CAMSBAgEEAE%3D); [YT "darker than the movie"](https://www.youtube.com/results?search_query=darker+than+the+movie&sp=CAMSBAgEEAE%3D); [YT "what the movie got wrong"](https://www.youtube.com/results?search_query=what+the+movie+got+wrong&sp=CAMSBAgEEAE%3D); [YT "historically accurate"](https://www.youtube.com/results?search_query=historically+accurate&sp=CAMSBAgEEAE%3D); [YT "zack d films vs real life"](https://www.youtube.com/results?search_query=zack+d+films+vs+real+life&sp=CAMSBAgEEAE%3D); [YT "pearl harbor"](https://www.youtube.com/results?search_query=pearl+harbor&sp=CAMSBAgEEAE%3D); [YT "vietnam draft lottery"](https://www.youtube.com/results?search_query=vietnam+draft+lottery&sp=CAMSBAgEEAE%3D); [YT "dark history of christmas"](https://www.youtube.com/results?search_query=dark+history+of+christmas&sp=CAMSBAgEEAE%3D)

**Channel-level check: is the breakout the format or a fluke? (YT channel /videos pages, last 15 uploads)**
- **Beneath The Game (19.4K): the format repeats.** "What the Rudy Movie (1993) Didn't Tell You About the Real Daniel Ruettiger" 8.4K (9h); "How Much of 'Madden' Actually Happened?" 48K (7d); "Miracle (2004): What Hollywood Got Wrong…" 114K (11d); "We Are Marshall…" 656K; "What Invincible (2006) Left Out About Vince Papale's Real NFL Career" 474K (2w); "Coach Carter: What the Movie Didn't Tell You…" 245K (3w); "Remember the Titans…" 575K; "What Really Happened in The Rookie?" 629K (1mo); "Gridiron Gang: The Real Ending Hollywood Didn't Want You to See" 808K; "The Blind Side: The Real Story Hollywood Didn't Want You To See" 595K; "Friday Night Lights: The Real Life of the Man Behind the Legend" 660K; "The Real 'Radio'… What Actually Happened" 197K. The misses are "Air (2023)" 9K and "Moneyball" 76K. About 15 uploads in roughly 6 weeks. — [Beneath The Game videos](https://www.youtube.com/channel/UC8qzrrCcuXMUqOqqAAo17qg/videos)
- **History in Moments (16.1K): a single breakout.** Bonnie and Clyde 838K, against 343-12K for its plain Wild West topics, and "The REAL Ending of Butch Cassidy That Hollywood Hid" got only 3.7K. — [History in Moments videos](https://www.youtube.com/channel/UChZPk90Cq3FY8Sqdixqk-wg/videos)
- **Sepia Diamond (489):** The Natural 126K; "'The Pride of the Yankees' Left Out the Darkest Part of Lou Gehrig's Life" 26K; non-film baseball history 95-11K. Film-anchored titles beat plain history about 10x. — [Sepia Diamond videos](https://www.youtube.com/channel/UC8NyNC8hpZJ2D-z-AQ2YJbg/videos)
- **CanonClash (4.87K):** Spy x Family accuracy 363K, against 548-60K for everything else. "Class 1a Quirks In Real Life" 18K. — [CanonClash videos](https://www.youtube.com/channel/UCKQXEdSG64JYTnZQkOs8qRA/videos)
- **ScreenPuff (119K):** a behind-the-scenes "When…" story channel, regularly 0.2-3M with one 15M. Not faceless-history, but "The Hangover was more real than you know" (7.1M) is its biggest of the past 2 months. — [ScreenPuff videos](https://www.youtube.com/channel/UC6qAABOkwaI1ImYY6oDbi-A/videos)
- **AHSLore (1.46K):** only 2 visible uploads, "The Real Crimes Behind American Horror Story" 236K and an iceberg-for-sleep video 26K. — [AHSLore videos](https://www.youtube.com/channel/UCP832nxReIMbRqw2T1fHsag/videos)

### Inferences
- **The strongest replicable model for Fiction Files is Beneath The Game's**: one well-known "based on a true story" film per video, with the title pattern "[Film (Year)]: What the Movie Didn't Tell You / Got Wrong About the Real [X]" or "The Real Ending Hollywood Didn't Want You to See". It hits 200-800K repeatedly on a 19K channel. Fiction Files' mix of book/fantasy/sci-fi topics is harder to search than "true story" films. A December run of **true-story films people are watching now** (*Pearl Harbor* (2001), *It's a Wonderful Life*'s Jimmy Stewart, *Miracle on 34th Street*'s court case) fits this proven format (inference).
- Darker-than / worse-than titles work: Bonnie & Clyde 838K, Essex Boys 138K, The Natural 126K, Scrooge 25K on a 171-sub channel. Fiction Files' "The Real Ebenezer Scrooge Was Even Worse" uses this exact frame, so its weak result is more likely topic/timing (A Christmas Carol is crowded) than title shape (inference).
- Second-person immersion ("You're 19 and Drafted") is the breakout frame on the Vietnam topic. It maps directly onto a Reaping hook: "Your Birthday Was Just Drawn" (inference).
- Bare question titles still appear among winners only when the question is a verdict prompt about a specific famous thing ("How Historically Accurate Is Spy x Family"). This matches competition_packaging.md's finding.

### Gaps
- Ratios use *current* subscribers. Channels that grew from the breakout look less extreme than they were at upload.
- Faceless vs presenter status was not verified for most outliers (thumbnails and video could not be viewed; i.ytimg.com was blocked in the earlier pass).
- No traffic-source data is public, so whether these broke out via search or browse is unknown.

---

## 5. What are Shorts in this niche getting right now?

### Takeaway
Shorts in this niche are **bimodal**:
- **Winners:** evergreen famous-event or famous-film Shorts on mid-size or lucky accounts. Christmas Truce Shorts get 0.6-20M (Zack D. Films 9.8M; eyebrowlover75 7.2M; DREI LIVE 20M). True-story-behind-film Shorts get 0.4-5.4M (The Good Vault's "Jungle (2017)" 5.4M; Unknown History's "Lilo and Stitch… Disturbing" 391K; Shawn Ryan Show "13 Hours" 426K).
- **The long tail:** this week's flood of tiny-channel history Shorts sits at **10-2,300 views**. That is the same band as Fiction Files' Shorts (17-839).
- **Topical Shorts that are working now** are film-adjacent "book vs movie / cut scenes": "Every Brutal Book Scene Cut From Sunrise on the Reaping!" 687K in 6d; "Book vs Movie… Were Characters Book-Accurate?" 300K on a 254-sub channel.

### Cited Findings (YT Shorts filter; ages shown only where YouTube exposed them)
- **"christmas truce" Shorts (relevance):** DREI LIVE (56.7K) "CHRISTMAS TRUCE 1914" 20M; Zack D. Films (29.9M) "The Christmas Truce 🎄" 9.8M; eyebrowlover75 (23.7K) "The Christmas Truce of 1914 #ww1" 7.2M; mrjack8000 (11.5K) 962K; Dimensional military (7.14K) 894K; Mindlab "Joe Rogan On The CRAZY WW1 Christmas Truce" 648K (3y); Dodohyho Šortíky (4.17K) 626K; Timeline History (151K) 39K. — [YT Shorts](https://www.youtube.com/results?search_query=christmas+truce&sp=EgIQCQ%3D%3D)
- **"christmas truce" Shorts this month:** at least 10 uploads from channels with 5-1,380 subs, each at **532-2,235 views**, many from the last 15 hours. Examples: Ideas In Motion "On Christmas Eve 1914, The War Just Stopped" 1,172 (7h); Headcount History "Christmas Truce 1914: 100,000 Soldiers Stopped WW1" 1,367 (3d); OldWorlds 2,235 (3w). — [YT Shorts this month](https://www.youtube.com/results?search_query=christmas+truce&sp=EgQIBBAJ)
- **"true story behind" Shorts:** Soul Lounge Studio "The True Story Behind the Song 'Jolene'" 11M; The Good Vault (25.9K) "The True Story Behind Jungle (2017)" 5.4M; Unknown History (8.13K) "This Is The True Story Behind Lilo And Stitch And It's Disturbing." 391K; WatchMojo "The True Story Behind The Rip" 82K; Ben Affleck "True Story Behind The Town's Scene" 52K; Neo Vision "The True Story Behind The Intouchables" 47K; Scary Mysteries "Trapped at Sea: The True Story Behind 'Open Water'" 42K. — [YT Shorts](https://www.youtube.com/results?search_query=true+story+behind&sp=EgIQCQ%3D%3D)
- **"real story behind movie" Shorts:** Hypeforge (4.06K) "Behind the Scenes of a famous Shark Movie 🦈" 4.3M; MarkTales (1.34K) "Scary Movies Based on True Stories Pt. 2" 491K; Shawn Ryan Show "The Real Life Story Behind the Movie 13 Hours" 426K; Goalcast Shorts "The TRUE STORY behind the movie Adrift!" 40K; Paramount "The Unbelievable True Story Behind By Any Means" 35K; lebron darby "true story behind… Weapons" 21K; tiny channels at 12-26. — [YT Shorts](https://www.youtube.com/results?search_query=real+story+behind+movie&sp=EgIQCQ%3D%3D)
- **This week, "real story behind" Shorts:** Declassified Real (4.52K) "The Father Who Kept Filming His Son" 245K; REALTIMESTORIES (105) "A revenge 15 years in the making" 21K; the rest 0-4.9K. — [YT Shorts this week](https://www.youtube.com/results?search_query=real+story+behind&sp=EgQIAxAJ)
- **Hunger Games / Sunrise on the Reaping Shorts:** Stuart Brazell (61.4K) "Every Brutal Book Scene Cut From Sunrise on the Reaping! 🔥" 687K (6d); LionsgateFilmsUK "twice the GLORY" 724K (1d); Back to the Book (254) "Sunrise on the Reaping: Book vs Movie… Part 3" 300K; Tai Rebuilds "Did You Realize This About Haymitch VS Snow" 297K; CinemaBlend "Director Explains Why They Cut A Major Book Scene" 259K (5d); Mandy Schendel "Deleted… Scene" 221K (5d); Louis Levanti "Book vs. Movie: Everything Sunrise on the Reaping changed" 156K (4d). Real-history Hunger Games Shorts: 140-24K (see Q3C). — [YT Shorts](https://www.youtube.com/results?search_query=sunrise+on+the+reaping&sp=EgIQCQ%3D%3D); [YT Shorts this week](https://www.youtube.com/results?search_query=hunger+games&sp=EgQIAxAJ)
- **GTA 6 real-life Shorts:** kforkevo (50.7K) "GTA 6 vs Real Life Comparison" 124K; Dan Allen Gaming "GTA 6 vs Real Life" 113K; RoboSays "I Played GTA 6 in REAL LIFE for 24 Hours" 96K; BAT CHOPPA "GTA 6 Characters In Real Life" 24K. Geography-explainer Shorts flop: FadeStudios "Every Real Place Behind GTA 6's Map" 646; Leonida State "GTA 6 vs Real Life: Leonida Is Basically Florida" 2K. — [YT Shorts](https://www.youtube.com/results?search_query=gta+6+vs+real+life&sp=EgIQCQ%3D%3D); [YT Shorts this week](https://www.youtube.com/results?search_query=gta+6+real+life&sp=EgQIAxAJ)
- **Harry Potter Shorts (this week):** Ivan Mars - Movie Detective (2.27M) "Everything makes sense now… 😳" 5.6M; Jenks "Harry Potter Series is Fixing a MAJOR Problem" 118K; Potter Lore (435) "Why Didn't Harry Just Use Liquid Luck To Defeat Voldemort!?" 82K. No real-history Potter Short surfaced. — [YT Shorts](https://www.youtube.com/results?search_query=harry+potter&sp=EgQIAxAJ)
- **Pearl Harbor Shorts:** see Q3B. Most new ones are 21-7.6K; Blackout's Hitler-reaction Short is 728K (11mo).
- **Christmas movie facts Shorts (this month):** LAND FLIX "EVERYTHING YOU KNOW ABOUT NIGHTMARE BEFORE CHRISTMAS IS WRONG!" 35.6K; CHIP DREW "4 Christmas Movie Secrets You Never Noticed" 30.5K; Holidizzles "Holiday Inn Was Never Meant to Be a Christmas Movie" 1.3K; History Mug "Facts About Die Hard (1988)" 1.3K (11h). — [YT Shorts this month](https://www.youtube.com/results?search_query=christmas+movie+facts&sp=EgQIBBAJ)
- **Historian-reacts Shorts:** The Rest Is History "Historian Tom Holland reviews The Odyssey" 266K; Paul Davis (19 subs) "Historian explains why he HATES Fury movie" 20K; The Forgotten Cut "Did Braveheart Get ANYTHING Right?" 1K. — [YT Shorts](https://www.youtube.com/results?search_query=historian+reacts+movie&sp=EgIQCQ%3D%3D)
- **Fiction Files' own Shorts** (channel page, measured): 839, 458, 228, 114, 55, 51, 38, 17 views. — [Fiction Files Shorts](https://www.youtube.com/@FictionFilesHQ/shorts)

### Inferences
- Shorts that win in this niche name a **mass-audience film or event in the first words** and promise a **"you didn't know / it's disturbing / everything you know is wrong" reversal**. Several winners also use film or likeness footage (Lilo & Stitch, Jungle, 13 Hours), which a faceless archive channel must handle carefully for copyright (inference).
- Christmas Truce Shorts are being uploaded by dozens of micro-channels this week, all stuck around 1-2K. Another plain "the war stopped for Christmas" Short will probably land in that band. A distinct angle (myth-busting the football match, or a "Reality Score") is the only way to stand out (inference).
- **Book-vs-movie for *Sunrise on the Reaping*** is the hottest Hunger Games Shorts format this week (156K-687K, including a 254-sub channel at 300K). A "the book got this from real history / the movie cut it" Short may ride that wave better than standalone draft-lottery Shorts (inference).
- **Zack D. Films vs real life** (long-form 3-11M; Short-native audience) is the biggest live "is it real?" Shorts-adjacent trend. A Reality-Score fact-check of one viral Zack D. Films claim is a cheap test (inference).

### Gaps
- The Shorts listing often omits upload age, so I couldn't tell for many Shorts whether they are recent. Channel names and subscriber counts came via YouTube oEmbed plus channel headers.
- No Shorts retention, swipe-away or traffic-source data is public.
- Popularity-sorted Shorts filters ("Shorts + This month + Popularity") returned no results via the scraper, so recent-Shorts lists are relevance-ordered within the date filter.
