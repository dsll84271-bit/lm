# What kids, teens and young adults are curious about right now (late 2026), and fresh "What if YOU..." premises for Hypothetical You

**How and when the data was pulled (2 Dec 2026, about 01:00–01:50 UTC)**
- **YouTube autocomplete:** YouTube's own suggest endpoint (`www.youtube.com/complete/search?client=youtube&ds=yt&gl=us`), 44 seed phrases.
- **YouTube search results:** scraped from `www.youtube.com/results` with `gl=US`, under three filters:
  - **mo** = this month, sorted by views (`sp=CAMSBAgEEAE%3D`)
  - **yr** = this year, sorted by views (`sp=CAMSBAgFEAE%3D`)
  - **rel** = all-time relevance (`sp=EgIQAQ%3D%3D`)
- **Measured vs estimated:** view counts and upload ages are YouTube's own rounded figures at pull time. Subscriber counts come from the watch page and were only fetched for a few videos (the proxy refused about half of those requests). "x subs" means views ÷ subscribers, a rough outlier signal, not vidIQ's "vs channel average".
- **Raw dumps:** `/tmp/claude-0/-home-user-lm/651a2114-acd8-5895-8c7f-3010ce029196/scratchpad/fresh/` (`ac2.txt`, `mo1.txt`, `mo2.txt`, `rel3.txt`, `yr3.txt`).

**Hard limits on this pass (they affect every section)**
- **Reddit:** unreachable. The network proxy refuses reddit.com and old.reddit.com, WebFetch is blocked, and the WebSearch tool refuses the reddit.com domain. **No Reddit upvote counts could be collected.**
- **Other blocked sites:** TikTok, TikTok Creative Center, Google Trends, virlo.ai and Bing. vidIQ needs authorisation in this session.
- **What that leaves:** TikTok signals below come only from search-engine summaries of trend-tracker pages (vendor data). YouTube is the only platform measured directly.
- **Already-made episodes (excluded):** Ep1–Ep10 covered stop time, read minds, invisible, ant-sized, fly, five-leaf grimoire, swallowed by a whale, 100 m tall, inside a video game (Miami), and frozen for 1,000 years. The 30 Nov note `research_notes/Hypothetical You comeback episode/topic_demand.md` already ranked about 25 older premises: last person on Earth, Ice Age, black hole, every planet, never slept, Titanic, and others. Those are not repeated here except as context.

---

## 1. Which "what if" / "what would happen if" questions are trending or highly upvoted on Reddit (Sep–Dec 2026)?

### Takeaway
No Reddit data could be collected: every route to Reddit was blocked in this session. As a stand-in for "questions real people type", YouTube autocomplete (pulled today) shows the live question stems. Several are science-flavoured and barely served on YouTube:
- "what if you swam in titan's lakes for 5 seconds"
- "what if you touched the coldest thing in the universe"
- "what if you lost all your dna"
- "what if earth orbited a pulsar"
- "what if you were trapped in a walmart / freezer / washing machine"
- "how long could you survive in a grocery store"

### Cited Findings
- **Reddit access:** the proxy returned "403 Forbidden (agent proxy: no rule or network setting allows this host)" for www.reddit.com and old.reddit.com. WebFetch reported "unable to fetch from old.reddit.com", and WebSearch returned "domains are not accessible to our user agent: ['reddit.com']". These are session tool errors with no URL to cite.
- **Mirror search:** a WebSearch for r/whatif top posts surfaced only Reddit mirror pages with unreliable dates. Examples were r/FutureWhatIf threads ("What if Russia was totally isolated?", a Greenland scenario, North Korea embracing democracy). None were r/whatif posts with verifiable 2026 dates or scores. — [r/FutureWhatIf mirror](https://reddit.sudovanilla.org/r/FutureWhatIf/top); [r/HistoryWhatIf mirror](https://libreddit.app.runonflux.io/r/HistoryWhatIf/top)
- **Stale stats page:** a third-party r/askscience page was dated about 136 days stale. Its top post then was "What is the benefit of explosive diarrhea?" (2k points, 241 comments). This is not a late-2026 signal. — [reddtrends r/askscience](https://www.reddtrends.com/r/askscience)
- **Science-curiosity autocomplete (US, 2 Dec 2026):**
  - "what if you touched…" returns: the coldest thing in the universe; absolute zero; the sun; a poison dart frog; a cloud; liquid nitrogen; dry ice. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you+touched)
  - "what if you swam…" returns: in a nuclear storage pool; in titan's lakes for 5 seconds; in lake natron; under a tsunami. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you+swam)
  - "what if you lost…" returns: all your dna; your dna; 1 iq every day; your bones; internet forever. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you+lost)
  - "what if earth…" returns: orbited a pulsar; had rings; lost gravity for 5 seconds; had two moons. "what if earth lost…" adds oxygen for 5 seconds, its magnetic field, all its water. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+earth)
  - "what if humans…" returns: lived underwater; never invented clothes; had tails; were nocturnal; laid eggs; hibernated; never discovered fire. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+humans)
  - "what if you were trapped…" returns: in a microwave; in a walmart; in a washing machine; in a time loop; in a freezer; in your school during a zombie outbreak. Crush variants are mixed in. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you+were+trapped)
  - "how long could you survive…" returns: in a grocery store (twice); on each planet; without these organs; only drinking water; in space. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=how+long+could+you+survive)
  - "what would happen if…" returns long-standing evergreens: the sun exploded; yellowstone erupted; the earth stopped spinning; the moon disappeared; you fell into a black hole; the san andreas fault went off. — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+would+happen+if)
- **Relationship and meme stems dominate the top of plain "what if you":** "what if your crush could feel everything you do", "…share one bed with your crush", "infinite iq" variants, "what if you turned into a girl". — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you)
- **Moldy food:** TED-Ed's "What happens if you accidentally eat moldy food?" had 3.87M views in 7 days. This shows "what happens to your body if" curiosity is live right now. — [YouTube](https://www.youtube.com/watch?v=1IVlILdETAw)
- **Puddle water:** Peekaboo Kidz "What Happens if You Drink Water From a Puddle?" had 1.24M in 4 weeks. — [YouTube](https://www.youtube.com/watch?v=6s99xHikMPo)

### Inferences
- Autocomplete is a decent stand-in for "questions people ask", but it mixes evergreen stems with fresh ones. The fresh-looking science stems (titan's lakes, coldest thing in the universe, lost all your dna, earth orbited a pulsar) have almost no YouTube supply (see Q5). They are open, but their demand is unproven beyond autocomplete.
- The top-of-funnel "what if you" stems are owned by crush, infinite-IQ and gender-swap stories. That is the crowded lane a science-led channel should avoid.

### Gaps
- No Reddit titles, upvote counts or dates for Sep–Dec 2026. To fill this, someone with a browser should open reddit.com/r/whatif, r/NoStupidQuestions, r/explainlikeimfive, r/askscience, r/Showerthoughts and r/space, each at /top/?t=month and ?t=year. Reddit would also need to be allowed in the session's network settings.
- Autocomplete gives no search volumes.

---

## 2. Which curiosity/hypothetical formats are blowing up on TikTok and YouTube Shorts in late 2026?

### Takeaway
TikTok could not be measured directly. Trend-tracker summaries show POV formats keep producing breakouts (median 5x the account's usual views). On YouTube, the late-2026 winners in this space fall into six formats:
- **"What Would You Do?" POV animations** that run as multi-part serials ("Lockdown": 1.8M–2.4M)
- **Horror POV serials** ("Serbian Dancing Lady" Parts 55–57 at 1.3M–1.5M each)
- **"Trapped in [ordinary place] for X time"** (Walmart 1 year: 4.7M)
- **"Survive X for 24 hours / 7 days"** challenges (Stay Wild 20.8M; Addie Bowley 4.6M)
- **"If your country is outside the zone, it's deleted"** map eliminations
- **Body-upgrade what-ifs** (second heart; every animal's superpower)

### Cited Findings
- **POV breakouts (Virlo, vendor data):** 172 POV videos beat 2x their account's usual views between 6 Oct and 16 Nov 2026, across 138 accounts, with a median breakout of 5x. One POV posted 9 Oct 2026 reached 544,300 views, 110x the account's norm. (Vendor tracker, seen via a search summary; the page itself is blocked here.) — [Virlo POV format page](https://virlo.ai/tiktok-formats/pov)
- **October 2026 trend ranking (Virlo):** the #2 trend was "Nostalgic POV with 'The Night We Met' instrumental" (753 videos, 731 creators), behind "Thank You Baby Dance" (1,142 videos). — [Virlo October 2026](https://virlo.ai/trends/2026-10)
- **November 2026 (Virlo):** 73 trends were live and 27 were still new, rising or peaking as of 18 Nov. "My moon my man couple montage" was the top format by creator posts (306 through 19 Nov). None of the top named November trends were hypothetical or science formats. — [Virlo November 2026](https://virlo.ai/trends/2026-11); [Socialbee](https://socialbee.com/blog/tiktok-trends/)
- **"What would you do" claim (vendor):** a vendor blog says "what would you do" animation is trending in late 2026. It cites vidIQ estimates from 5 Nov 2026 of about 113,000 monthly searches for "what would you do", up 57%. This is an AI-tool marketing post: low reliability. — [Clippie AI blog](https://clippie.ai/blog/what-if-stickman-videos-ideas)
- **Shorts Series:** a 2026 roundup says YouTube announced "Shorts Series" on 23 Sep 2026, a dedicated home for sequential short stories, and that non-verbal Shorts are a current trend. (Vendor source.) — [async.com YouTube trends 2026](https://async.com/blog/youtube-trends)
- **"What Would You Do? POV Animation" serials (YouTube, this month):**
  - TRZ_FTB "Lockdown: The Full Story (All 6 Parts) | What Would You Do? POV Animation": 2.40M, 2 weeks. — [YouTube](https://www.youtube.com/watch?v=ct8A5SW-G7I)
  - WhatWouldYouDo "Lockdown: Even If You Know Their Voice… (THE FULL STORY)": 1.76M, 2 weeks. — [YouTube](https://www.youtube.com/watch?v=b2-jXQncA3E)
- **Horror POV serial:** The Horror Unique "Serbian Dancing Lady Part 55/56/57 | Horror Pov": 1.52M / 1.28M / 1.49M, 2–3 weeks. — [mo/pop "pov you"](https://www.youtube.com/results?search_query=pov+you&sp=CAMSBAgEEAE%3D)
- **"POV: Trapped in a Mall During a Zombie Apocalypse" full movie (Parts 1–25):** Ruangcerita21, 1.18M, 2 weeks. — [same search](https://www.youtube.com/results?search_query=pov+you&sp=CAMSBAgEEAE%3D)
- **"Living / surviving X for 24 hours":**
  - Stay Wild "Surviving STICKY vs SLIPPERY for 24 Hours!": 20.8M, 9 days. Same channel: "Living in Every Color For 24 Hours!" 17.8M (1 month) and "Extreme Floor Is Lava Challenge!" 20.2M (2 weeks).
  - Will Tennyson "Living With World's Unhealthiest Man For 24 Hours": 21.4M, 2 weeks.
  - — [mo/pop "you have 24 hours to"](https://www.youtube.com/results?search_query=you+have+24+hours+to&sp=CAMSBAgEEAE%3D); [mo/pop "what if you touched"](https://www.youtube.com/results?search_query=what+if+you+touched&sp=CAMSBAgEEAE%3D)
- **"Can I survive on X" food challenges:**
  - Addie Bowley "Can I Survive on Japan's Vending Machines for 7 Days?": 4.59M, 3 weeks.
  - Addie Bowley "How Long Can You Survive on Free Food?": 1.82M, 9 days.
  - — [mo/pop "how long could you survive"](https://www.youtube.com/results?search_query=how+long+could+you+survive&sp=CAMSBAgEEAE%3D)
- **"Trapped in a place for a long time" long stories:**
  - One Year Inside "Trapped In Walmart After Closing 1 Year (Full Story)": 4.71M, 1 month, 48:48, channel ~42.9K subs (about 110x subs). Its sequels "After Walmart" Parts 1–3 got 449K / 150K / 122K.
  - — [YouTube](https://www.youtube.com/watch?v=3pkkFlH7-pU); [mo/pop "what if you were trapped in a walmart"](https://www.youtube.com/results?search_query=what+if+you+were+trapped+in+a+walmart&sp=CAMSBAgEEAE%3D)
- **Map "deleted" format:**
  - Panic Maps "If a Line Touches Your Country, It's Deleted. Only 1 Survives": 485K, 3 weeks, channel ~4.22K subs (about 115x).
  - Map Pixel Animation "If Your Country Is Outside the Zone, It's Deleted": 76K, 2 weeks.
  - — [YouTube](https://www.youtube.com/watch?v=uwbsAvo2QBA); [rel "shrinking safe zone"](https://www.youtube.com/results?search_query=what+if+the+storm+in+real+life+shrinking+safe+zone&sp=EgIQAQ%3D%3D)
- **Body-upgrade what-ifs:**
  - IF Animations "What If You Had Every Animal's Best Superpower?": 463K, 7 days, channel ~799 subs (about 580x).
  - Rudy Finch "What If You Had a Second Heart?": 412K, 7 days, ~6.09K subs (about 68x).
  - — [YouTube](https://www.youtube.com/watch?v=9LvYpaHF9U4); [YouTube](https://www.youtube.com/watch?v=qxW9VKPN2GQ)

### Inferences
- The formats winning now share one shape: a **confined setting plus a long clock** (1 year in Walmart, 100 days, 24 hours, 99 nights) or a **serial with a cliffhanger**. Hypothetical You's "mission + clock + twist" structure already fits this. A "Day 1 → Day 365" or "Hour 1 → Hour 72" chapter spine would match it more closely.
- **Shorts:** multi-part POV serials ("Part 57") suggest that splitting an episode into a numbered Shorts serial that points to the long-form video is the current growth pattern. This is inferred from the view counts, not measured retention.

### Gaps
- No direct TikTok or Creative Center view counts for hypothetical/science formats (sites blocked). The Virlo figures are vendor data seen through search summaries.
- The Shorts-only filter was not separately measured in this pass.

---

## 3. Which long-form "what if" / survival / hypothetical videos are outliers in late 2026, and why?

### Takeaway
The clearest small-channel outliers this month are:
- **Body or physics upgrades:** every animal's superpower (580x subs); 100x gravity (868K on ~1.75K subs, about 500x); second heart (68x).
- **"Trapped somewhere for a year":** Walmart (about 110x).
- **Zombie patient zero:** 2.5M on ~9.65K subs (about 260x).
- **Earth-scale physics:** "What If Earth's Gravity Kept Getting Stronger?" 602K; "What If Earth Had a Fortnite Storm?" 569K.

They win because they combine a single escalating rule, a timeline, and a confined or personal stake. Big-creator spikes are setting the topical agenda for kids: MrBeast's grocery store (370M), GTA 6, Mark Rober's lightning (18.3M in 4 days), and the Cascadia megaquake (2M+).

### Cited Findings
**Small-channel outliers (subscriber counts fetched from watch pages where the proxy allowed):**

- **Every animal's superpower:** IF Animations (~799 subs), 463K, 7 days. — [YouTube](https://www.youtube.com/watch?v=9LvYpaHF9U4)
- **100x gravity:** Would You Have Lived? (~1.75K subs) "What If You Trained Under 100x Gravity for a Year?", 868K, 6 days. On 30 Nov the same video had 726K (see the 30 Nov note). Copies have arrived: Sardo 215K (16 hours), IFSIM FILMS "1000X Gravity" 25.7K. — [mo/pop "what if gravity"](https://www.youtube.com/results?search_query=what+if+gravity&sp=CAMSBAgEEAE%3D)
- **Zombie patient zero:** IfYou Films (~9.65K subs) "Zombie Outbreak: What If YOU Were Patient Zero? (Full Story)", 2.51M, 2 weeks, 23:36. — [YouTube](https://www.youtube.com/watch?v=6qIJI38aTmE)
- **Second heart:** Rudy Finch (~6.09K subs), 412K, 7 days. — [YouTube](https://www.youtube.com/watch?v=qxW9VKPN2GQ)
- **Earth stopped spinning, day by day:** Hardy Humans (~4.63K subs) "What If Earth Stopped Spinning for One Year? (Day 1 to Day 365)", 127K, 2 weeks. — [YouTube](https://www.youtube.com/watch?v=gYrJrvFuXOA)
- **Earth's gravity getting stronger:** ifと. "What If Earth's Gravity Kept Getting Stronger?", 602K, 3 weeks (subscriber count not retrieved). — [mo/pop "what if earth"](https://www.youtube.com/results?search_query=what+if+earth&sp=CAMSBAgEEAE%3D)
- **Battle-royale storm on Earth:** Mildly Unsettling "What If Earth Had a Fortnite Storm?", 569K, 12 days (subscriber count not retrieved). — [same search](https://www.youtube.com/results?search_query=what+if+earth&sp=CAMSBAgEEAE%3D)
- **Doubling weight:** One Small If "What If You Doubled in Weight Every Hour?", 132K, 4 weeks. Same channel: "What If You Could Only Breathe Underwater?" 506K, 9 days. — [mo/pop "what if you got heavier"](https://www.youtube.com/results?search_query=what+if+you+got+heavier&sp=CAMSBAgEEAE%3D); [mo/pop "what if you lived underwater"](https://www.youtube.com/results?search_query=what+if+you+lived+underwater&sp=CAMSBAgEEAE%3D)
- **Underwater base:** What If Survival "What If You Had a Hidden Survival Station Underwater?", 856K, 8 days, 38:08. — [YouTube](https://www.youtube.com/watch?v=92KIm6U_rrQ)
- **Time-loop death:** Reality Glitch "What If You Went Back in Time Every Time You Died?", 179K (3 weeks) plus an 88K full-movie cut. — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+lived+on+an+asteroid&sp=CAMSBAgEEAE%3D)
- **Dimensions:** Sappy Man "What If You Lived 1 Day in Every Dimension?" 230K (4 weeks). Unique Ability "What If You Became 3D in a 2D World?" 175K (3 weeks); the same channel's follow-ups fall off (77K, 20K, 8K, 1.6K). — [mo/pop "what if you became 4d"](https://www.youtube.com/results?search_query=what+if+you+became+4d&sp=CAMSBAgEEAE%3D)
- **Lifestyle-meme outliers:** "What If You Had 500 Charisma?" (IFNation, 1.70M, 2 weeks) and "What IF You Could See Who Has a Crush on You?" (Jeremy Bearimy, 2.06M, 4 weeks). These are not a fit for us. — [mo/pop "what if you"](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D)
- **IP-dependent "your whole life as [game character]":** Born in Lore "Ghost's Whole Life, But It's Yours | Call of Duty" 5.97M (13 days) and "What If You Were Born as CJ? | GTA San Andreas" 2.49M (2 weeks). This is a huge format, but it depends on copyrighted characters. — [same search](https://www.youtube.com/results?search_query=what+if+you&sp=CAMSBAgEEAE%3D)

**Big-creator spikes setting the agenda this month:**
- **MrBeast grocery store:** "Eat Everything In A Grocery Store, Win $1,000,000", **370M views in about 1 month**. A Roblox spin-off ("Eat Everything In A Grocery Store, Win 100,000 Robux!" by Techys) has 832K. — [rel "what if you ate everything in a grocery store"](https://www.youtube.com/results?search_query=what+if+you+ate+everything+in+a+grocery+store&sp=EgIQAQ%3D%3D). Per press, it went up on 3 Oct 2026 and passed one billion minutes of watch time. — [Dexerto](https://www.dexerto.com/youtube/mrbeast-breaks-his-youtube-views-record-with-1-million-grocery-store-challenge-3415556/)
- **Grocery-store follow-on wave:**
  - The Anazala Family "How Long Can You Live in a Grocery Store?" 6.81M (10 days)
  - Joe Bartolozzi "How Fast Could You Eat An Entire Grocery Store Of Food?" 5.28M (3 weeks)
  - 4fun "Living In A Grocery Store Until We Get Caught!" 2.95M (10 days)
  - Kendrick Curry "How Long Can We Secretly Live In A Grocery Store?" 1.55M (2 weeks)
  - — [mo/pop "how long could you survive in a grocery store"](https://www.youtube.com/results?search_query=how+long+could+you+survive+in+a+grocery+store&sp=CAMSBAgEEAE%3D)
- **GTA 6** (launched 19 Nov 2026):
  - MrBeast Gaming "I Survived 100 Hours In GTA 6" 83.4M (12 days); "If You Steal a Car in GTA 6, I'll Pay For It!" 44.3M (10 days)
  - SQUEEZIE "24 Hours to Survive a 6-Star Wanted Level in GTA 6" 13.9M (13 days)
  - — [mo/pop "could you survive"](https://www.youtube.com/results?search_query=could+you+survive&sp=CAMSBAgEEAE%3D); [mo/pop "you have 24 hours to"](https://www.youtube.com/results?search_query=you+have+24+hours+to&sp=CAMSBAgEEAE%3D)
- **Lightning:** Mark Rober "I Caught Lightning in a Bottle", 18.3M in 4 days. On 30 Nov the 30 Nov note recorded 16.4M at 3 days. — [YouTube](https://www.youtube.com/watch?v=cmGMlzXlbUQ)
- **Kids' place-based challenges (Jordan Matter):** "Trapped in a TINY SCHOOL Until I Graduate" 17.8M (3 weeks); "Last One Found in the SCHOOL Wins" 11.8M (2 weeks). — [mo/pop "could you survive"](https://www.youtube.com/results?search_query=could+you+survive&sp=CAMSBAgEEAE%3D); [mo/pop "last person"](https://www.youtube.com/results?search_query=last+person&sp=CAMSBAgEEAE%3D)
- **Cascadia megaquake:** RealLifeLore "How the Cascadia Megaquake Will Change America Forever" 1.98M (2 weeks); LifeSplice "If the Cascadia Fault Broke Tonight, This Is How Long Your Town Would Have" 753K (3 weeks); Decoded Genius megaquake interview 736K (6 days). — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+in+the+cascadia+earthquake&sp=CAMSBAgEEAE%3D)
- **"Big One" this year:** PBS Terra Cascadia 3.82M (7 months); Astrum Earth 3.83M (3 months). — [yr/pop "what if the big one hit"](https://www.youtube.com/results?search_query=what+if+the+big+one+hit&sp=CAMSBAgFEAE%3D)
- **Sea nomads / underwater:** Nick Kratka "I Lived With The Tribe That BREATHES Underwater!" 24.9M (1 month); Fernweh Chronicles "3 Days Living with an UNDERWATER Tribe" 3.54M (4 months). — [yr/pop "what if you lived underwater"](https://www.youtube.com/results?search_query=what+if+you+lived+underwater&sp=CAMSBAgFEAE%3D)
- **Other science-education spikes:** Veritasium quantum 23.3M (3 weeks); Kurzgesagt "Dying Is Complicated" 6.88M (3 weeks); 3Blue1Brown "What if AI solved the Riemann Hypothesis?" 3.77M (9 days); Fossil "How Fast You'd Die in Every Prehistoric Ocean" 2.37M (1 month); Era Swap "How Long Would Ice Age Giants Survive in Today's World" 903K (2 weeks). — [mo/pop "what would happen if"](https://www.youtube.com/results?search_query=what+would+happen+if&sp=CAMSBAgEEAE%3D); [mo/pop "how long could you survive"](https://www.youtube.com/results?search_query=how+long+could+you+survive&sp=CAMSBAgEEAE%3D)

**Unverified event:**
- Stefan Burns "BREAKING: Second Strong Earthquake Hits LA, is a Big One Coming??" had 1.39M (3 days), and "Two Strong Earthquakes Just Rocked California Back-to-Back" had 1.55M (11 days). — [yr/pop](https://www.youtube.com/results?search_query=what+if+the+big+one+hit&sp=CAMSBAgFEAE%3D)
- A web search could not confirm a strong late-November California quake. It found only small M3.3–3.8 offshore events near San Clemente Island on 18 Nov 2026. — [earthquaketracker M3.8](https://www.earthquaketracker.org/earthquakes/event/ci41363167); [M3.3](https://www.earthquaketracker.org/earthquakes/event/ci41363287)
- Treat the "LA quakes" framing as unverified (the indexes may be lagging, or the titles may be sensational).

### Inferences
- **Why the small-channel outliers win:**
  - (a) One rule that escalates over a visible clock: gravity ×100 for a year; Day 1 → Day 365; double weight every hour.
  - (b) A body-centric "what happens to YOU" angle: second heart, animal powers.
  - (c) A confined everyday place that kids know: Walmart, school, grocery store.
  - (d) Riding a big creator's topic wave: MrBeast's grocery store leads to a store-survival wave; GTA 6 leads to "survive 6 stars"; Rober's lightning; the Cascadia explainers.
- **Shelf life:** the 100x-gravity win is now being cloned (four uploads within days), so it will saturate fast. The same pattern hit "Ice Age 20,000 years ago" in the 30 Nov note.

### Gaps
- Channel averages (the true outlier ratio) were not computed. Only views ÷ subscribers is given, and subscriber counts are missing for ifと., Mildly Unsettling, What If Survival, Sappy Man, One Small If and The Anazala Family because of proxy refusals.
- Retention and CTR are unknowable from outside.

---

## 4. Which games, shows, films or memes are huge with 10–18 year olds now, and what real-science angles do they offer without using copyrighted characters?

### Takeaway
Late-2026 youth attention is dominated by:
- **GTA 6** (launched 19 Nov 2026)
- **Roblox**, especially fast-churning "steal/egg/brainrot" games
- **MrBeast's grocery-store mega-video**
- **The 18 Dec "Dunesday"** (Avengers: Doomsday + Dune: Part Three)
- **Godzilla Minus Zero** (November)

Each suggests an IP-free, real-science premise: a Florida swamp survival, an egg or hatching biology story, a grocery-store food-science year, a desert-planet water story, and a giant-monster physics story (the last overlaps Ep8).

### Cited Findings
**Games**
- **GTA 6 launch:** released 19 Nov 2026. Sensor Tower estimated about $1.84B in revenue by release day (more than double GTA V's launch record) and about 19.05M copies, roughly 75% on PlayStation. These are third-party estimates, not Rockstar figures. — [Fox 5 NY](https://www.fox5ny.com/news/gta-vi-pulls-estimated-1-84-billion-release-day-more-than-double-gta-vs-launch-record); [esports.gg](https://esports.gg/news/grand-theft-auto-6/how-much-money-has-gta-6-made-so-far-revenue-hits-1-84-billion-on-release-day/)
- **GTA 6 in autocomplete:** GTA 6 mission and character terms now fill generic stems. "what happens if you…" returns "participate in safe word gta 6", "kill halifax", "don't pick up lucia", "save yago". "could you survive…" returns "history gta 6". — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+happens+if+you)
- **Roblox churn:** 30 of the 99 games on Roblox's "Top Playing Now" chart on 18 Nov 2026 didn't exist before 1 Oct. — [GGRecon](https://www.ggrecon.com/articles/roblox-top-games-didnt-exist-before-october/)
- **Steal an Egg:** reportedly the #1 Roblox game with 981.6K active players on 4 Nov 2026, followed by Brookhaven (285.5K) and Blox Fruits (281.1K). — [datarefs via search summary](https://www.datarefs.com/?p=3220). It peaked at about 9.9M concurrent users on 8 Sep 2026 and was briefly pulled. — [eGamers](https://egamers.io/robloxs-no-1-game-steal-an-egg-was-pulled-hours-after-reaching-the-top/); [MassivelyOP](https://massivelyop.com/2026/08/29/roblox-clamps-down-on-gen-ai-brainrot-scrolling-games-after-steal-an-egg-goes-viral/)
- **Other Roblox survival/sandbox hits:** "99 Nights in the Forest" (survive 99 nights, gather by day, fend off threats at night) had a 14.2M peak. — [PC Gamer](https://www.pcgamer.com/games/survival-crafting/with-a-peak-player-count-of-14-2-million-99-nights-in-the-forest-has-an-audience-other-multiplayer-games-would-kill-for-to-find-these-behemoth-playerbases-you-need-to-be-on-a-platform-like-roblox/). "Grow a Garden" is described as passing 21B visits. — [screenwiseapp / gameranx via search summary](https://screenwiseapp.com/guides/what-is-steal-a-brainrot-roblox)
- **Tween gaming habits:** 94% of 8–12-year-olds play daily or weekly (YPulse, April 2026 survey). Gaming has overtaken TV for US teens (43% game 3+ hours a day vs 41% for TV, Attest). — [YPulse Tweens: Gaming](https://www.ypulse.com/report/2026/06/30/tweens-gaming/); [Attest](https://www.askattest.com/blog/research/jow-the-gaming-generation-is-playing-with-media-consumption)
- **Other titles in autocomplete today:** Undertale (many "what if you only kill/spare X"), Subnautica 2, Donkey Kong Bananza, the Backrooms, Minecraft and "your roblox avatar". — [YouTube autocomplete](https://www.youtube.com/complete/search?client=youtube&ds=yt&q=what+if+you+only)

**Films**
- **November box office:** Godzilla Minus Zero led 6–8 Nov 2026 with $31.6M, ahead of The Cat in the Hat ($20.5M). Ebenezer later opened at #1 (reports of the week differ). — [The Numbers 6 Nov](https://www.the-numbers.com/box-office-chart/weekend/2026/11/06); [BoxOfficePro](https://www.boxofficepro.com/weekend-box-office-godzilla-minus-zero-explodes-to-number-one/)
- **"Dunesday", 18 Dec 2026:** Avengers: Doomsday and Dune: Part Three open the same day. Doomsday presales reportedly outsell Dune 3.2–4 to 1, and Dune holds domestic IMAX. — [TheWrap](https://www.thewrap.com/creative-content/movies/avengers-and-dune-3-are-already-setting-the-foundation-for-a-historic-box-office-dunesday/); [ComicBookMovie](https://comicbookmovie.com/avengers/avengers-doomsday/dunesdays-winner-decided-avengers-doomsday-reportedly-outselling-dune-part-three-by-up-to-4-to-1-a230629)

**Creators and memes**
- **MrBeast grocery store:** 370M views (see Q3), plus a Roblox "Eat Everything in a Grocery Store" game (MS Tech Tutorials guide, Techys 832K). — [rel search](https://www.youtube.com/results?search_query=what+if+you+ate+everything+in+a+grocery+store&sp=EgIQAQ%3D%3D)
- **Slang (Google searches Jan–Aug 2026):** the most-searched Gen Alpha terms include "chud", "bop", "mogging" and "6 7". — [Euronews 28 Sep 2026](https://www.euronews.com/2026/09/28/from-chud-to-bop-most-searched-gen-alpha-slang-terms-of-2026-so-far-revealed); [Mental Floss](https://www.mentalfloss.com/language/slang/top-gen-alpha-slang-2026)
- **YouTube Culture & Trends (2026):** 61% of 14–24-year-old animation fans like independent YouTube animated series as much as or more than studio series. 61% of 14–44s are interested in using AI to insert themselves into video. — [YouTube independent animation report](https://blog.youtube/culture-and-trends/independent-animation-trends-report/); [Culture & Trends Gen Z](https://blog.youtube/culture-and-trends/culture-trends-report-gen-z-multiformat-shorts-creator-pop-culture/)
- **Red vs blue button:** this thought experiment spread on TikTok after an April 2026 X poll. It is earlier than the Sep–Dec window, so note it as evergreen. — [search summary of St. Louis Children's / related coverage](https://www.stlouischildrens.org/health-resources/pulse/talking-to-kids-about-viral-health-myths)

**Real-world science news hooks (late 2026)**
- **Hera at Didymos:** ESA's Hera arrived at the Didymos–Dimorphos binary asteroid in November 2026 (about a month early). It is flying "rectangular orbits" 25–30 km out, with close imaging around 25 Nov. — [ESA](https://www.esa.int/articles/hera-spacecraft-in-rectangular-orbit-around-target-asteroids); [ClickOrlando/AP 11 Nov 2026](https://www.clickorlando.com/tech/2026/11/11/europes-hera-spacecraft-begins-close-inspections-of-an-asteroid-rammed-by-nasa-in-a-2022-test/)
- **DART result:** the 2022 DART impact shortened Dimorphos' orbit by about 33 minutes. — [ESA Hera](https://www.esa.int/articles/hera-spacecraft-in-rectangular-orbit-around-target-asteroids)
- **Possible new dwarf planet:** 2026 ED138 (14 Nov 2026 headline). — [ScienceDaily listing via search](https://sciencedaily.com/releases/2026/11/261115085545.htm)
- **Artemis II:** flew around the Moon on 6 Apr 2026. That is earlier than the window, so it is evergreen context only. — [NPR](https://www.npr.org/2026/04/06/nx-s1-5773187/artemis-ii-crew-has-now-gone-farther-from-earth-than-any-humans-before)

### Inferences (IP-free science angles)
- **GTA 6 / Florida "Leonida":** a real Florida swamp survival story (Everglades: alligators, invasive Burmese pythons, sawgrass, mosquitoes, freshwater). Use "Florida swamp", never the game's names. This is also a natural sequel to Ep9's Miami.
- **Steal an Egg / Grow a Garden:** real egg and hatching biology (incubation temperature, turning eggs, ostrich vs emu vs hummingbird), or a growing-food story with a clock. Weak direct demand on YouTube, so this is an inference only.
- **MrBeast grocery store:** a food-science year: what spoils first, why honey lasts, scurvy, calories per aisle, freezer failure.
- **Dune 3 (18 Dec):** a desert planet / Sahara water-budget story. Avoid Arrakis, sandworms and stillsuits by name; use real NASA water recycling instead.
- **Godzilla Minus Zero:** giant-creature square-cube physics. This overlaps Ep8 (100 m tall), so it is low priority.
- **Hera / Dimorphos:** standing on a rubble-pile asteroid where a jump can reach escape velocity.

### Gaps
- No age-segmented ranking of 10–18 favourites for late 2026 (the YPulse report is paywalled).
- No TV or streaming show data was found for this audience in Sep–Dec 2026.
- Hunger Games: Sunrise on the Reaping release and performance were not confirmed.

---

## 5. Candidate premises (8–12), with demand evidence, pitch (mission + clock + twist) and a YouTube check

### Takeaway
Ranked by **demand evidence × how open the what-if supply is × fit with a science-led animated "you" story**:
1. **Locked in a Grocery Store for a Year** (biggest demand wave; half-open)
2. **The Big One Hit While You Were at School** (strong megaquake demand; second-person version open)
3. **Struck by Lightning** (Mark Rober spike; second-person supply tiny; overlaps Ep6's lightning scene)
4. **Stranded on a Tiny Asteroid** (Hera news hook; open, but demand only inferred)
5. **Locked in School Over Winter Break** (Jordan Matter demand; only crush versions exist)
6. **Desert Planet with 3 Days of Water** (Dunesday timing; open)
7. **Florida Swamp for 7 Days** (GTA 6 halo; wide open, but demand is indirect)
8. **Living with the Sea Nomads / 100 Days Underwater** (24.9M Bajau spike; exact title being copy-flooded at 1–60 views)

Lower-evidence, open science picks:
- 9. **Touch the Coldest Thing in the Universe**
- 10. **Swim in Titan's Lakes**
- 11. **Earth Got a Shrinking Safe Zone**
- 12. **Gravity Got Stronger Every Hour** (hot but already being cloned)

### Cited Findings (the YouTube check for each candidate, pulled 2 Dec 2026)

1. **Locked in a grocery store for a year**
   - Demand: see Q3 (MrBeast 370M; Anazala 6.81M; Bartolozzi 5.28M; One Year Inside 4.71M). Evergreen: Food Theory 22.5M (5 years); Meet Arnold "Locked in a Hypermarket for the Rest of your Life?" 12.3M (6 years).
   - What-if supply: What If (the big channel) "Trapped in a Grocery Store for the Rest of Your Life?" 350K (5 years); IFOLOGY "Locked in a Superstore for 1 Year?" 35.6K (3 weeks); IFRIFT 2.4K; WookieWookie 55; RuleOfIf 8; Kevin's Shorts 6. Crush versions: Questionverse "Stuck in a Walmart With Your Crush for 30 Days" 431K.
   - — [rel](https://www.youtube.com/results?search_query=what+if+you+were+locked+in+a+grocery+store+for+a+year&sp=EgIQAQ%3D%3D); [mo/pop](https://www.youtube.com/results?search_query=how+long+could+you+survive+in+a+grocery+store&sp=CAMSBAgEEAE%3D)
2. **Big One / Cascadia megaquake**
   - Demand: RealLifeLore 1.98M (2 weeks); LifeSplice 753K (3 weeks); PBS Terra 3.82M (7 months); Astrum Earth 3.83M (3 months). Autocomplete: "what would happen if the san andreas fault went off".
   - Second-person supply: The Scale Room "What If the Big One Hit Tonight? Minute by Minute" 98.6K (3 weeks); Mr. IfMan "What If the Big One Hit While You Were at LAX?" 10 views; Eonaut 6 views. Evergreen: Geography By Geoff "What If The Big Earthquake Hits The Pacific Northwest Tomorrow?" 2.41M (4 years); Insider "Mega Earthquake Hit California" 3.14M (7 years).
   - — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+in+the+cascadia+earthquake&sp=CAMSBAgEEAE%3D); [rel](https://www.youtube.com/results?search_query=what+if+you+were+in+the+big+one+earthquake&sp=EgIQAQ%3D%3D)
3. **Struck by lightning**
   - Demand: Mark Rober 18.3M (4 days).
   - Second-person supply this month: IFINITY "What If Lightning Struck You?" 10.7K (6 days, 4 minutes); Tito Ensina 3.0K; whatify "Struck By Lightning 7 Times" 2.0K; Still Stick 0. Evergreen explainers: Peekaboo Kidz 4.06M (5 years); MinuteEarth 4.10M (13 years); Insider 3.73M (8 years); SciShow 1.23M (13 years). None are a second-person story.
   - — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+struck+by+lightning&sp=CAMSBAgEEAE%3D); [rel](https://www.youtube.com/results?search_query=what+if+you+were+struck+by+lightning&sp=EgIQAQ%3D%3D)
4. **Standing on an asteroid**
   - Demand: indirect. Space Matters "What Happens If the Apophis Asteroid Hits Our Planet?" 334K (2 weeks); What If "Every Asteroid Hit Earth at Once" 3.30M (1 year); Hera news (Q4).
   - Supply: Hypothetica "Stood Where the Asteroid Hit?" 1.3K; Long Exposure 24; Dreamer What If 2; The Long Measure 17. None is about standing on a small asteroid's low gravity.
   - — [rel](https://www.youtube.com/results?search_query=what+if+you+stood+on+an+asteroid&sp=EgIQAQ%3D%3D); [mo/pop](https://www.youtube.com/results?search_query=what+if+you+lived+on+an+asteroid&sp=CAMSBAgEEAE%3D)
5. **Locked in school**
   - Demand: Jordan Matter 17.8M and 11.8M (see Q3); Tyler Vitelli "I Survived Overnight TRAPPED in School" 3.21M (1 year).
   - Supply: almost all crush versions (Suddenly You 292K; Arlo 24K; Suppose So 11K). Plain versions: imagine If Stories 11 views; Odd Ollie 254. No "winter break" version found.
   - — [rel "locked in your school overnight"](https://www.youtube.com/results?search_query=what+if+you+were+locked+in+your+school+overnight&sp=EgIQAQ%3D%3D); [rel "winter break"](https://www.youtube.com/results?search_query=what+if+you+were+locked+in+school+over+winter+break&sp=EgIQAQ%3D%3D)
6. **Desert planet / Sahara**
   - Demand: Dunesday on 18 Dec (Q4). Evergreen: RealLifeLore "What If You Were Stranded In the Sahara Alone?" 4.51M (5 years).
   - Supply: Milez studio "Crashed on a Desert Planet With Only 3 Days of WATER?" 1 view (5 hours); AFYM "Woke Up on a Real Desert Planet (Science of Arrakis)" 94; AorB "Born on Arrakis?" 18; Sahara uploads at 1–3 views.
   - — [rel desert planet](https://www.youtube.com/results?search_query=what+if+you+lived+on+a+desert+planet+like+arrakis&sp=EgIQAQ%3D%3D); [rel Sahara](https://www.youtube.com/results?search_query=what+if+you+were+lost+in+the+sahara&sp=EgIQAQ%3D%3D)
7. **Florida swamp / Everglades**
   - Demand: GTA 6 halo only (Q3, Q4).
   - Supply: What If Doodles "Lost in the Real GTA 6 Swamp for 7 Days?" 37 views; What If with Dusty "Stranded in the Everglades for 30 Days?" 9; Dusty vs America 0.
   - — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+were+lost+in+the+everglades&sp=CAMSBAgEEAE%3D)
8. **Sea nomads / living underwater**
   - Demand: Nick Kratka 24.9M; Fernweh 3.54M; What If Survival 856K; One Small If 506K; Oddly Elsewhere "What If Humans Lived Underwater?" 981K (1 month).
   - Exact "Lived Underwater for 100 Days" supply: WhatIfPip 1; The What If Lab 45; FOLDED FACTS 60; What if Fizz 11; The If Lamp 2. This is the AI-suggested copy-flood pattern.
   - Breath-hold: What if U click "Hold Your Breath for an Hour?" 55K (1 month). There is also **a channel titled "Hypothetical You"** with "What If You Could Hold Your Breath for an Hour?" at 67 views (1 month). It is worth checking whether this is your channel or a name clash.
   - — [rel 100 days](https://www.youtube.com/results?search_query=what+if+you+lived+underwater+for+100+days&sp=EgIQAQ%3D%3D); [rel breath](https://www.youtube.com/results?search_query=what+if+you+could+hold+your+breath+for+an+hour&sp=EgIQAQ%3D%3D)
9. **Coldest thing in the universe / absolute zero**
   - Demand: autocomplete only ("what if you touched the coldest thing in the universe", "…absolute zero").
   - Supply: Universe Drafted 59 views; Brainy Earth (Short) 8.
   - — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+touched+absolute+zero&sp=CAMSBAgEEAE%3D)
10. **Titan's lakes**
    - Demand: autocomplete ("what if you swam in titan's lakes for 5 seconds"); What If's 2.5-hour stream "What Every World in the Solar System Would Do to Your Body" 288K.
    - Supply: Ink Astro 401; Just Keep Falling "Fell Into Titan?" 357; Unknown Universe 8.
    - — [mo/pop](https://www.youtube.com/results?search_query=what+if+you+swam+in+titan%27s+lakes&sp=CAMSBAgEEAE%3D)
11. **Shrinking safe zone**
    - Demand: Mildly Unsettling 569K (12 days); Panic Maps 485K; Map Pixel Animation 76K.
    - Supply: Hinge Moments "What If Earth Had a Shrinking Safe Zone?" 125 (2 days).
    - — [rel](https://www.youtube.com/results?search_query=what+if+the+storm+in+real+life+shrinking+safe+zone&sp=EgIQAQ%3D%3D)
12. **Gravity getting stronger**
    - Demand: ifと. 602K; Would You Have Lived? 868K. Autocomplete: "what if gravity doubled", "…increases", "…get stronger".
    - Supply: copies are arriving (Sardo 215K in 16 hours; IFSIM 26K; Alternate You "2x Weaker Every Day" 10.5K).
    - — [mo/pop](https://www.youtube.com/results?search_query=what+if+gravity&sp=CAMSBAgEEAE%3D)

### Inferences: the premises (pitch = mission + clock + twist)
Facts in the pitches marked (verify) still need primary-source checking before scripting.

| # | Working title | One-line pitch (mission · clock · twist) | Demand | Openness | Fit / notes |
|---|---|---|---|---|---|
| 1 | **What If You Were Locked in a Grocery Store for a Year?** | A blizzard seals you inside the town supermarket. **Mission:** keep yourself *and* the freezer aisle alive so the snowed-in town has food when the doors open. **Clock:** the backup generator has 72 hours of fuel; after that every fresh food expires in a set order. **Twist:** the only food still perfect on day 365 is the jar of honey you ignored on day 1 (honey's long shelf life: verify). | ★★★★★ (370M, 6.8M, 5.3M, 4.7M) | ★★★ (What If 350K, 5 yrs; IFOLOGY 36K; rest under 3K) | Very high fit (food science, scurvy, calories). Lead with a *food-science* angle and a chapter-day spine to beat the story-only versions. Time it while the MrBeast wave lasts. |
| 2 | **What If the Big One Hit While You Were at School?** | A magnitude-9 quake hits a coastal Pacific Northwest school. **Mission:** get your little brother's class to high ground. **Clock:** shaking lasts minutes, and the first tsunami wave can arrive within roughly 15–30 minutes (verify with USGS/NOAA). **Twist:** the last time this happened (January 1700), the only written record came from Japan, where an "orphan tsunami" arrived with no earthquake felt (verify). | ★★★★ (2M + 753K this month; 3.8M ×2 this year) | ★★★★ (second-person: 99K, 10, 6 views) | High fit; school setting plus disaster science. Keep it non-graphic for advertisers. Do not tie it to the unverified "LA quakes" news. |
| 3 | **What If You Were Struck by Lightning?** | A storm rolls over the empty school field and you're hit. **Mission:** get back across the field and warn the team before the next strike. **Clock:** the 30-minute "wait after the last thunder" rule (verify NWS). **Twist:** your skin blooms with a temporary fern-shaped "lightning flower" (Lichtenberg figure), and a park ranger who was struck 7 times shows up (Roy Sullivan: verify). | ★★★★ (Rober 18.3M in 4 days; strong evergreen explainers) | ★★★★ (second-person best is 10.7K) | High fit, timely. **Overlap:** Ep6 already has a lightning bolt at a football match, so change the setting (not football) or link the two episodes. |
| 4 | **What If You Were Stranded on a Tiny Asteroid?** | You wake up on a rubble-pile asteroid moon only about 160 m wide (Dimorphos: verify). **Mission:** reach the rescue probe on the bigger asteroid. **Clock:** one jump too hard and you leave forever at escape velocity; your air lasts one full orbit (~11–12 h: verify Dimorphos' post-DART period). **Twist:** you find the crater a NASA spacecraft punched in 2022, and you're standing in it. | ★★ (indirect: Apophis 334K; Hera news Nov 2026) | ★★★★★ (best rival 1.3K) | Very high fit (low-gravity physics, planetary defence). The newsy hook is ESA Hera. Apophis' 2029 flyby can be the sequel. |
| 5 | **What If You Got Locked in Your School Over Winter Break?** | The last bell rings, the doors auto-lock, and the heating drops to holiday mode. **Mission:** keep the class hamster and the science-room seedlings alive. **Clock:** 16 days until January. **Twist:** the school's "empty" building is busier at night than you thought: the boiler, the night custodian's schedule, and the animals in the walls. | ★★★★ (Jordan Matter 17.8M + 11.8M; Vitelli 3.2M) | ★★★★ (only crush versions; plain versions under 300 views) | High fit (building heat loss, food, biology). **Timely: release before about 18 Dec.** Keep it free of shooter/lockdown connotations; "Lockdown" is also the title of a dark viral POV serial. |
| 6 | **What If You Crashed on a Desert Planet With 3 Days of Water?** | Your capsule lands on a sand world. **Mission:** walk 50 km to the beacon. **Clock:** 3 litres of water, with losses of about 1 litre/hour of sweat in heat (verify). **Twist:** you build a still from your parachute and recycle your own water the way astronauts do (ISS water recovery: verify NASA ~98%), and the beacon turns out to be on Earth: the Sahara. | ★★★ (Dunesday 18 Dec; RealLifeLore Sahara 4.5M evergreen) | ★★★★★ (rivals at 1–94 views) | High fit. Avoid any Dune names (no "Arrakis", "stillsuit", "sandworm"). Publish in the week of 18 Dec. |
| 7 | **What If You Were Lost in a Florida Swamp for 7 Days?** | Your airboat dies deep in the Everglades. **Mission:** get to the road you can hear but can't see. **Clock:** 7 days until the search plane passes. **Twist:** the deadliest thing out there isn't the alligator but the python that shouldn't be here (invasive Burmese pythons: verify), and you help scientists catch it. | ★★ (GTA 6 halo only) | ★★★★★ (37, 9, 0 views) | Medium-high fit; a natural follow-on to Ep9 (Miami). Demand for the swamp itself is unproven. Never use GTA names or art. |
| 8 | **What If You Lived With the Sea Nomads for 100 Days?** | You're shipwrecked and taken in by a stilt-house village. **Mission:** learn to free-dive for food. **Clock:** your body has 100 days to adapt. **Twist:** the divers' superpower is real and partly genetic (bigger spleens in Bajau divers: verify, 2018 Cell study), so you can't copy it, only train toward it. | ★★★★ (Kratka 24.9M; Fernweh 3.5M; underwater what-ifs 0.5–1M) | ★★★ (exact title copy-flooded at 1–60 views; breath-hold variants 55K) | High fit, but sensitive: portray a real people respectfully, use no stereotypes, and consult sources. Alternative framing: "a 100-day undersea lab" (Joseph Dituri's 2023 record: verify). |
| 9 | **What If You Touched the Coldest Thing in the Universe?** | A lab accident sends you shrinking-cold into a vacuum chamber. **Mission:** reach the off-switch. **Clock:** you cool toward −273 °C as atoms slow. **Twist:** the coldest known natural place is a nebula (Boomerang Nebula about 1 K: verify), but the coldest spot ever was *made by humans*, in labs and on the ISS (Cold Atom Lab: verify). | ★★ (autocomplete only) | ★★★★★ (59 and 8 views) | Very high science fit; December "cold" timing. Weak proof of demand. |
| 10 | **What If You Swam in Titan's Lakes?** | You splash down in a methane sea. **Mission:** swim to the lander. **Clock:** your suit heater versus −179 °C (verify). **Twist:** on Titan you could strap on wings and fly with your own arms (low gravity plus thick air: verify), and a real NASA drone (Dragonfly) is headed there (verify launch date). | ★★ (autocomplete; What If stream 288K) | ★★★★★ (under 400 views) | Very high fit; links to Ep5 (fly). Demand unproven. |
| 11 | **What If Earth Got a Shrinking Safe Zone?** | A wall of storm starts closing in on the planet from the oceans. **Mission:** get your family into the last circle. **Clock:** the circle halves every day. **Twist:** inside the zone the real enemy is crowding: food, water, heat. | ★★★ (569K; map-deletion 485K) | ★★★★ (125 views) | Medium fit (geography/logistics more than science). Keep "Fortnite" out of the title and use generic "battle-royale storm" visuals. |
| 12 | **What If Gravity Got Stronger Every Hour?** | **Mission:** get your town into the swimming pool, the one place where weight hurts less (buoyancy). **Clock:** gravity +10% every hour. **Twist:** at 8x you'd black out (g-tolerance: verify), so you train like a fighter pilot. | ★★★★ (602K; 868K gravity-training) | ★★ (copies arriving within days) | High fit, but likely saturated within weeks. Only worth it fast. |

- **Strongest bets:** #1, #2, #3 and #5 have both measured late-2026 demand and thin second-person animated supply.
- **Hooks, not demand:** #4, #6 and #7 have a timely news or IP-free release hook, but demand is inferred rather than measured.
- **For later:** #9 and #10 are science-perfect and wide open, but only autocomplete backs them. They are better as Shorts tests before committing a 7–9 minute episode.
- **Timing suggestion:**
  - #5 School over winter break: before school holidays (by about 15–18 Dec).
  - #6 Desert planet: around Dunesday (18 Dec).
  - #1 Grocery store: while the MrBeast wave runs.
  - #2 Big One: any time (evergreen, with a live megaquake wave).

### Gaps
- Every "(verify)" fact in the pitches needs primary sources before scripting: Cascadia tsunami arrival times, the 1700 orphan tsunami, the NWS 30-minute rule, Roy Sullivan, Lichtenberg figures, Dimorphos' size and post-DART period, ISS water recovery percentage, sweat rates, Burmese pythons, the Bajau spleen study, Dituri's record, the Boomerang Nebula, the Cold Atom Lab, Titan temperature and flight, and Dragonfly's launch date.
- No Reddit, TikTok or Google Trends volumes back any premise (all blocked). Demand rests on YouTube views and autocomplete.
- The 2 Dec YouTube checks used a small set of title phrasings. Rival videos under different wording may exist (e.g. "trapped in a supermarket" vs "grocery store").
- Whether the 67-view "Hypothetical You" breath-hold upload is your channel was not checked.
