# JxmyHighroller: full back catalogue and channel history

Method note (read first). Data were collected on 8 Dec 2026 from YouTube's public HTML pages (no internal API):
- The channel's auto-generated **"Popular uploads" playlist** lists the 200 most-viewed uploads in view order; its public page shows the top 100 with views, relative age and length: [Popular uploads playlist UULP](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg).
- The auto-generated **long-form uploads playlist** shows 247 videos (the all-uploads playlist shows 248), with the newest 100 visible, which reaches back to roughly late 2022: [Long-form uploads playlist UULF](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg); [All uploads playlist UU](https://www.youtube.com/playlist?list=UU3L9XPe0_FGfRG-CMGtBvFg).
- About 45 public YouTube search-results pages (e.g. [search "jxmyhighroller"](https://www.youtube.com/results?search_query=jxmyhighroller), plus topic variants such as "jxmyhighroller lebron", "…zion", "…julian newman") added older videos, with exact view counts.
- Result: **209 of the 248 videos identified (84%)**, holding **565.9M of the channel's 596.5M total views (about 95%)**. The machine-readable list (id, title, views, relative age, length, my type label) is saved next to this file as `catalogue_master.json`.
- Caveats: YouTube gives only relative ages ("6y ago") for older videos. On 8 Dec 2026, "N y ago" means uploaded roughly between Dec (2025−N) and Dec (2026−N), e.g. "7y ago" ≈ Dec 2018–Dec 2019. Views are rounded on the playlist pages (e.g. "15M"); search pages gave exact counts where cited. The 39 unidentified videos are probably mostly lower-view older uploads, so medians for pre-2022 buckets are biased upward (survivorship). Wayback Machine, vidiq.com and famousbirthdays.com could not be reached from this session.

## 1. Most-viewed videos of all time and breakouts

### Takeaway
The channel's views are concentrated in a handful of narrated "story" hits from about 2017–2023: five videos have 14–20M views and 23 have 5M+, while nothing uploaded in the last ~2.5 years has passed 3.2M. The all-time #1 is "He Made A Million Dollar Shot And They Didn't Want To Pay Him" (20M, about 3 years old). The top 10 alone hold about 122M views (about 20% of the channel's lifetime total).

### Cited Findings
Top 30 all-time (views rounded as shown by YouTube; length; age on 8 Dec 2026 → approximate upload window), all from [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg):
1. He Made A Million Dollar Shot And They Didn't Want To Pay Him | 20M | 14:53 | 3y (≈2023) — the Don Calhoun 1993 Bulls $1M shot story
2. This Will Never Happen Again | 15M (exact 15,829,556 per [search](https://www.youtube.com/results?search_query=jxmyhighroller+michael+jordan)) | 12:36 | 6y (≈2020)
3. When a Rookie Shaq Bullied Prime Michael Jordan and Almost Got Away With It | 15M | 15:06 | 6y (≈2020)
4. How Nike Lost Stephen Curry with ONE WORD | 15M | 5:38 | 9y (≈2017) — oldest big hit, very short
5. When Disrespecting Another Player Goes Too Far | 14M | 11:46 | 7y (≈2019)
6. NBA Myths We All Thought Were True | 9.5M | 13:24 | 4y (≈2022)
7. He Had No Idea Who These Players Would Become | 9.5M | 16:38 | 7y (≈2019)
8. The Best Player in the NBA Draft No One Is Talking About | 8.4M | 13:22 | 7y (≈2019)
9. When A 17 Year Old Michael Jordan Met His Equal At A Basketball Camp | 8M (exact 8,026,561) | 13:45 | 6y (≈2020)
10. 8 Unbelievable Charts That Will Change The Way You See The NBA | 7.9M | 13:40 | 7y (≈2019)
11. These Regular Guys Challenged An NBA Player And Instantly Regretted It | 7.7M | 12:10 | 5y
12. When A 17 Year Old Luka Doncic Had To Guard MVP Westbrook | 7.4M | 9:37 | 6y
13. What They Don't Want To Tell You About Lamelo Ball | 7M (exact 7,040,835) | 13:35 | 7y
14. He Said He Was The Best Shooter In The World. So They Made Him Prove It. | 6.9M | 12:32 | 3y
15. What They Won't Tell You In The Bulls Documentary | 6.7M | 14:27 | 6y (fits The Last Dance, spring 2020)
16. That One Time Michael Jordan Watched His Kids Get Torched By A Future NBA Player | 6.7M | 8:16 | 5y
17. When Trash Talking Goes Horribly Wrong | 6.3M | 10:39 | 4y
18. The Harsh Truth About the GOAT Debate | 5.6M | 15:12 | 4y
19. When You Can't Shoot and Everyone Knows it | 5.3M | 10:20 | 5y
20. The Moment That Almost Changed The NBA Forever... | 5.2M | 15:53 | 7y
21. Why You Should Never Touch A Man Who's Shooting Free Throws | 5.2M | 7:12 | 8y (≈2018)
22. 4 Moments That Changed The NBA Forever | 5.2M | 17:56 | 7y
23. The Giant Kid Who Could Change The NBA Forever | 5.1M | 13:41 | 4y
24. The Odds Of This Happening Are 1 In 12,728,144 | 4.9M | 12:07 | 3y
25. The Most Unbelievable Predictions In NBA History | 4.6M | 12:14 | 7y
26. When A Pre-NBA Kevin Durant Embarrassed LeBron and Team USA | 4.5M | 10:26 | 6y
27. When You Trash Talk LeBron and Then He Shows Up To Your Game | 4.2M | 11:36 | 4y
28. When 'The Next Michael Jordan' Came Face To Face With Michael Jordan | 4.2M | 14:06 | 6y
29. When Celebrating Too Early Goes TERRIBLY Wrong | 4.1M | 10:24 | 7y
30. I Added A 4 Point Line To The NBA And This Is What Happened | 4M | 15:38 | 3y

- The 100th most popular upload has 1.9M views ("The NBA Has A Big Bully Problem", 4y). The top 100 total about 416M views, about 70% of the channel's 596M — [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg); total from [seed data / channel page](https://www.youtube.com/@JxmyHighroller).
- Most-viewed videos from the recent era (newest 100 long-form uploads, ≈late 2022 to Jul 2026): Million Dollar Shot 20M; Best Shooter 6.9M; Odds 1 in 12,728,144 4.9M; 4-Point Line 4M; Will Anyone Ever Break LeBron's Scoring Record? 3.4M (3y, 19:08); The Craziest Trade In NBA History 3.2M (1y, 12:07, i.e. the Feb 2025 Luka trade); The Best Game I've Ever Seen In My Life 3M (3y, 8:18); The Harsh Truth About Victor Wembanyama 2.8M (3y); Are We Witnessing The Greatest Peak In NBA History? 2.7M (1y); When You're The Best Player In The World And No One Cares 2.7M (2y); The Truth About Bronny James Playing In The NBA 2.6M (2y); I Used Data To Find The Closest Player To LeBron 2.5M (2y, 23:44); WE DONE WITH THE 90'S!!! 2.4M (2y, 25:28) — [Long-form uploads playlist](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg).
- Count of 10M+ videos: 5; 5M+ videos: 23. Of the 23 videos over 5M, only 2 are younger than ~4 years (Million Dollar Shot, Best Shooter, both ≈2023) — computed from [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg).
- OutKick, summarising Ethan Strauss's House of Strauss newsletter, said that over a two-year span "Highroller has produced three videos that would rank as ESPN's most watched", called him possibly the most popular man in NBA media, and gave 2.02M subscribers at the time (article date not visible; OutKick itself could not be opened) — [OutKick via search snippet](https://www.outkick.com/no-name-youtuber-crushing-espn-in-nba-video-views/).

### Inferences
- Breakout videos, in order: "How Nike Lost Stephen Curry with ONE WORD" (≈2017, 15M, the earliest viral hit and the first sign the explainer format worked), "Why You Should Never Touch A Man Who's Shooting Free Throws" (≈2018, 5.2M), then a burst in ≈2019–2020 (Disrespecting 14M, Rookie Shaq 15M, This Will Never Happen Again 15M, 17-Year-Old MJ 8M, Charts 7.9M, LaMelo 7M). The last true outlier is the ≈2023 Million Dollar Shot (20M), which is 6x the best video of the following three years.
- The all-time hits are almost all timeless "story" or "explainer" videos built on a concrete, slightly unbelievable premise (a fan stiffed on $1M, a 17-year-old MJ at camp, Nike losing Curry over one word), not news reactions.

### Gaps
- Exact upload dates of pre-2025 videos could not be retrieved (watch pages are bot-checked; Wayback Machine unreachable). When each hit actually accrued its views (viral spike vs slow search burn) is unknown.
- Ranks 101–200 of the popular playlist (roughly 1.0–1.9M views each) are only partly known (via search).

## 2. How the channel evolved: mixtape era → narrated storytelling, and the growth inflection

### Takeaway
No mixtape/highlight videos survive on the channel today: the oldest public uploads (≈2017) are already short narrated explainers about high-school basketball (LaMelo vs Julian Newman, odds of a ranked recruit reaching the NBA), plus a couple of personal vlogs. By ≈2019–2020 he had settled into 10–16 min narrated NBA stories and data explainers, and that window produced most of his biggest hits and (inferred) his 1M-subscriber moment. Since ≈2023 per-video views have drifted steadily down (median ≈1.8M → 1.5M → 1.3M → 1.1M) while lengths crept up.

### Cited Findings
- Channel created 23 Nov 2007; 248 videos; 2.66M subscribers; 596M views — [Seed data, channel page](https://www.youtube.com/@JxmyHighroller). The legacy channel keywords name 2010s high-school stars and mixtape channels (Zion Williamson, LaMelo Ball, Jaylen Hands, "Brothers High School Basketball", mike korzemba, Kristopher London, Jesser…) — [channel page metadata, per seed data](https://www.youtube.com/@JxmyHighroller).
- A profile site says the channel launched in November 2007 under the username "andergra000", started posting in 2010 with track-and-field videos, and names the creator "Grayson Anderson". CreatorDB says his real first name is Jimmy. These sources conflict and neither is authoritative — [Famous Birthdays via search snippet](https://www.famousbirthdays.com/people/grayson-anderson.html); [CreatorDB via search snippet](https://creatordb.app/creatorstats/jxmyhighroller/) (both hosts blocked here, snippets only).
- Oldest videos still public (all "9y ago" ≈ Dec 2016–Dec 2017): How Nike Lost Stephen Curry with ONE WORD (15M, 5:38); Why The Julian Newman and Lamelo Ball Comparison Should Have Never Happened (1,744,905, 7:41); The Best High School Basketball Player From Every State (673,753, 5:15); What Are The Odds of Playing in the NBA if You're a Nationally Ranked Highschool Player (517,547, 4:21); Q&A With Jxmy! Dunking as a 12 Year Old | Could I Have Made the NBA!? (414,531, 19:03); The Craziest Shoe Collection I've Ever Seen, Works for Nike! (62,905, 14:05) — [YouTube search results](https://www.youtube.com/results?search_query=jxmyhighroller+high+school); [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg).
- "8y ago" (≈2018): Why You Should Never Touch A Man Who's Shooting Free Throws (5.2M, 7:12); Lavar Ball Caught SLIDING IN DM's to Recruit Players To His New League (311,182, 5:36) — [search results](https://www.youtube.com/results?search_query=jxmyhighroller+lavar+ball).
- "7y ago" (≈2019) already shows the mature format and Ball-family/high-school carry-over: What They Don't Want To Tell You About Lamelo Ball 7M; Is Lamelo Ball Already BETTER Than Lonzo? 2.4M; What They Won't Tell You About Zion Williamson 2.7M; Creating An NBA G.O.A.T Pyramid 2.4M and Part 2 2.6M (21:08); Using Numbers To Find Out Who Had The Best Game In NBA History 2.9M — [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg).
- Community post from "7 years ago" (≈2019) with 31K likes: "Wow.....I'm speechless. We did it brothers. Highroller Nation stand up 🙌🏽" — [channel Posts tab](https://www.youtube.com/@JxmyHighroller/posts).
- Median views by upload-age bucket (identified videos; buckets from 3y onward are complete, older ones are biased upward): 9y ≈1.2M (n=6, includes 15M Nike); 8y n=2; 7y 3.4M (n=21); 6y 2.6M (n=29); 5y 2.5M (n=27); 4y 1.9M (n=32); 3y 1.8M (n=31, complete); 2y 1.5M (n=25, complete); 1y 1.3M (n=20, complete); 2026 uploads ≈1.1M (n=15, complete) — computed from [Long-form uploads playlist](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg) and [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg).
- Median length by bucket: ≈2017 videos mostly 4–8 min (outliers 14–19 min vlogs); 7y 13.4 min; 6y 12.4; 5y 10.4; 4y 12.1; 3y 13.0; 2y 15.4; 1y 13.4; 2026 ≈15–16 min (newest 30 median 15.1 min) — same sources; [seed data](https://www.youtube.com/@JxmyHighroller).
- Subscriber trajectory: 2.02M at the time of the OutKick piece ([OutKick snippet](https://www.outkick.com/no-name-youtuber-crushing-espn-in-nba-video-views/)); ≈2.7M and +30K between 28 Jan and 3 Jul 2026 per SpeakRJ (third-party estimate, [seed data](https://www.youtube.com/@JxmyHighroller)); 2.66M on 8 Dec 2026 (channel page).

### Inferences
- The mixtape/highlight era was either never on this channel in volume or has been deleted/privated: all 248 public videos start around 2017, while the channel dates to 2007 and its keywords are a fossil of a high-school-highlights audience. The pivot from "high-school hoops fan" to "NBA storyteller" ran through the Ball family and Zion/LaMelo hype (2017–2019), topics that bridged both audiences.
- Growth inflection: ≈2019–2020 (7y–6y buckets), when "When X…" stories and data/explainer videos regularly hit 5–15M and a 31K-like celebration post appeared (very probably the 1M-subscriber milestone, though the post does not say so). Subscriber growth has since slowed sharply (+30K in five months of 2026, third-party estimate).
- The steady decline in median views since ≈2023 is partly an age effect (older videos keep accruing) but the ceiling also fell: no video from Dec 2023 onward has exceeded 3.2M.

### Gaps
- No interview, podcast or article in which the creator tells his own origin story was found. Real name unconfirmed (Jimmy vs Grayson Anderson conflict).
- Whether mixtapes were deleted, made private, or posted on another channel is unknown (Wayback Machine unreachable).
- Exact date of the subscriber milestones (1M, 2M) is unknown (Social Blade blocked).

## 3. Video types: which formats get the most views per video

### Takeaway
"When X…" narrative stories and "what they won't tell you / how X happened" history explainers are the over-performers across the catalogue (median 3.4M and 2.75M); vague-hook current-events reactions are the bulk of output (54% of identified videos, 59% of the last 100) and the weakest category (median 1.7M overall, 1.4M recently). Recurring franchises work but remakes decay.

### Cited Findings
Classification is my own, by title keywords (see `catalogue_master.json`); view data from [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg), [Long-form uploads playlist](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg) and [search pages](https://www.youtube.com/results?search_query=jxmyhighroller).
- All 207 identified long-form videos (before the 2 late additions), median / mean / max:
  - "When X…" / narrative story (n=32): 3.4M / 5.07M / 20M
  - History / explainer / "truth about" / "what they won't tell you" (n=18): 2.75M / 4.02M / 15M
  - Data / facts / myths / odds (n=15): 2.5M / 3.14M / 9.5M
  - GOAT / rankings / debates (n=16): 2.15M / 2.34M / 8.4M
  - Hypotheticals / question essays ("What if…", "Is it possible…", "I added a 4-point line") (n=11): 1.8M / 2.25M / 5.1M
  - Current events / reactions with vague hooks (n=113): 1.7M / 1.95M / 15M
  - Personal vlogs (n=2): 0.06–0.41M
- Newest 100 (complete sample, ≈late 2022–Jul 2026; note older items have had longer to accrue views): GOAT/rankings 1.85M median (n=12); "When X" stories 1.8M median but 4.26M mean (n=9, includes 20M and 6.9M); history/explainer 1.7M (n=7); hypotheticals 1.5M (n=7); data 1.4M (n=6); current-events/reaction 1.4M (n=59).
- Recurring series and how they aged:
  - Trash-talk "When…" series: When Trash Talking Goes Horribly Wrong 6.3M (4y); When Trash Talking Goes Too Far 3.4M (6y); When You Talk Trash And It Actually Works 3.1M (6y); When Talking Trash Goes Horribly Wrong 2.6M (6y); When You Trash Talk LeBron and Then He Shows Up To Your Game 4.2M (4y).
  - "When A 17 Year Old…" series: Michael Jordan 8M (6y); Luka Doncic 7.4M (6y); LeBron 2.0M (1y).
  - Data series ("Using Numbers…" → "I Used Data…"): Most Similar Player to MJ 3.0M (6y); Best Game in NBA History 2.9M (7y); 75 Greatest Players 2.6M (5y); Most Difficult Championship 1.7M (6y); Greatest Individual Season 1.6M (3y); Closest Player To LeBron 2.5M (2y, 23:44); Closest Player To Stephen Curry 1.1M (1y, 23:28).
  - Myths: 5 Unbelievable NBA Myths 2.3M (6y); NBA Myths We All Thought Were True 9.5M (4y); NBA Myths We All Believed Were True 970K (1y) — the near-identical remake did about a tenth of the original.
  - GOAT pyramid: 2.4M and 2.6M (7y); Re-Making My NBA G.O.A.T Pyramid 2.2M (3y); The Harsh Truth About the GOAT Debate 5.6M (4y); Asking Over 100 NBA Players Who The REAL GOAT Is 1.9M (4y); There May Never Be Another GOAT 1.0M (Jul 2026).
  - "What they won't tell you / truth about": LaMelo 7M, Bulls Documentary 6.7M, Zion 2.7M, Giannis 2.6M (all 6–7y); Wembanyama 2.8M (3y); Bronny 2.6M (2y); Caitlin Clark 1.4M (2y).
  - Odds: 1 In 12,728,144 4.9M (3y); One in a Million 2.9M (5y).
  - "…Getting Away With This": He Can't Keep Getting Away With This! 2.6M (5y); They Can't Keep Getting Away With This 1.4M (3y); HE CAN'T KEEP GETTING AWAY WITH THIS!! 1.1M (2y).
  - "Best player but nobody cares": When You're The Best Player In The NBA But Nobody Cares 2.6M (5y); …In The World And No One Cares 2.7M (2y); When You Score 83 Points In A Game And Nobody Cares 1.3M (2026).
  - "It couldn't get worse": I Thought It Couldn't Get Any Worse 2.2M (4y); It Just Keeps Getting Worse.... 1.9M (4y); It Doesn't Get Much Worse Than This 2.1M (3y); I Thought It Couldn't Get Any Worse... 980K (Feb 2026).
- Topic signal: Michael Jordan appears in 9 identified titles, most of them 4M+ (Rookie Shaq 15M, 17-Year-Old MJ 8M, Bulls doc 6.7M, MJ's kids 6.7M, "Next MJ" 4.2M); recent player-focused current takes on Luka, Wemby, Jokic, Thunder cluster at 0.9–1.3M — same sources.

### Inferences
- The format that built the channel is the self-contained, evergreen story with a human-stakes premise (often a non-star or a teenager vs a legend). Since ≈2022 the mix shifted toward season commentary with vague hooks ("This Is Getting Out of Control", "I Never Thought I Would See This Day"), which reliably lands ≈0.8–1.8M but has not produced an outlier.
- Re-running a past hit's title almost word-for-word (Myths, "Couldn't Get Any Worse", "Getting Away With This") yields steadily smaller returns.

### Gaps
- Type labels are keyword-based and some titles are ambiguous; no click-through or retention data was available; age confounds view comparisons for older buckets.

## 4. Title patterns (names vs pronouns, superlatives, questions, first person) and thumbnails

### Takeaway
Within the channel, surface title features barely move the median (all within about ±20%); what separates outliers is a concrete, story-shaped premise. Pronoun/"This" titles and named-player titles perform about the same; titles that start with "This" slightly under-perform.

### Cited Findings
Computed on titles and views from [Long-form uploads playlist](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg) and [Popular uploads playlist](https://www.youtube.com/playlist?list=UULP3L9XPe0_FGfRG-CMGtBvFg) (median views with feature vs without):
- Newest 100 (complete sample): starts "He/She" 1.4M (n=8) vs 1.5M; starts "This/These" 1.3M (n=14) vs 1.5M; starts "They/We" 1.8M (n=10) vs 1.5M; starts "I…" 1.5M (n=13) vs 1.5M; contains "I" anywhere 1.6M (n=18) vs 1.5M; question mark 1.5M (n=7) vs 1.5M; ellipsis 1.6M (n=7) vs 1.5M; superlative/absolute word (greatest, best, worst, most, never, ever, history, impossible…) 1.6M (n=32) vs 1.45M; named player/team 1.4M (n=17) vs 1.5M; extra ALL-CAPS word 1.65M (n=4) vs 1.5M.
- All 207 identified: named player/team 1.95M (n=48) vs 1.82M; ALL-CAPS word 2.4M (n=13, mostly older era) vs 1.8M; first person "I" 1.6M (n=27) vs 1.9M; starts "This" 1.7M (n=21) vs 1.9M.
- Length (newest 100): <10 min 1.65M (n=8); 10–13 min 1.3M (n=27); 13–16 min 1.5M (n=41); 16–20 min 1.55M (n=18); 20+ min 1.5M (n=6) — no clear length premium.
- Title style evolution, from the same lists: ≈2017–2019 titles were explicit and named ("How Nike Lost Stephen Curry with ONE WORD", "What They Don't Want To Tell You About Lamelo Ball", "8 Unbelievable Charts…"); ≈2020–2021 added the "When X…" template and pronoun hooks ("How Does He Get Away With This?", "He Should Have Never Said This"); ≈2022–2026 is dominated by short curiosity-gap lines with no names ("We've All Been Fooled", "This Changes Nothing", "It's Been A Wild Month In The NBA") — 59 of the newest 100 fall in the vague current-events group.
- Several titles are re-used almost exactly: "What Did I Just Witness..." (two videos, 1.6M each); "NBA Myths We All Thought/Believed Were True"; "I Thought It Couldn't Get Any Worse" (2022 and 2026) — same sources.

### Inferences
- The biggest hits pair a pronoun or generic noun with a specific, almost-unbelievable stake ("He Made A Million Dollar Shot And They Didn't Want To Pay Him"; "He Said He Was The Best Shooter In The World. So They Made Him Prove It."). Pronoun-only vague hooks without a stake ("He Should Win This Award" 817K; "This Fan Really Thought He Had A Chance" 521K) are among the weakest recent videos.

### Gaps
- No article, post or interview describing his thumbnails was found, and thumbnail images (i.ytimg.com) are blocked in this session, so thumbnail patterns could not be analysed.

## 5. Shorts, TikTok and Instagram

### Takeaway
JxmyHighroller does not post Shorts: the channel has no Shorts or Live tab and its Shorts playlist is empty. Other accounts do clip and discuss him in Shorts, sometimes with very large reach (one re-upload credited to him has 3.1M views). His only linked social account is Instagram, reportedly inactive for years; no official TikTok was found.

### Cited Findings
- Channel tabs are only Home, Videos and Posts (no Shorts, Live or Playlists tab); the auto-generated Shorts playlist (UUSH…) returned no videos; the all-uploads playlist has 248 entries versus 247 long-form, so at most one upload is not classed as long-form — [channel page](https://www.youtube.com/@JxmyHighroller); [UUSH playlist](https://www.youtube.com/playlist?list=UUSH3L9XPe0_FGfRG-CMGtBvFg); [UU](https://www.youtube.com/playlist?list=UU3L9XPe0_FGfRG-CMGtBvFg) vs [UULF](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg).
- Third-party Shorts about or from him, seen in YouTube search results (views on 8 Dec 2026): "2016 Chino Hills were Different. Credit: JxmyHighroller" 3.1M (3 months old); "WATCHING A JXMYHIGHROLLER VIDEO 🤣🏀" 641K (2y); "Him and KOT4Q carry NBA YouTube" 187K (8mo); "JxmyHighroller's Top 10 Players Of All Time" 134K and "JxmyHighroller's top 10 NBA Players" 120K (4y); "The Story of JxmyHighroller" 123K (1y); "ORIGIN Story Of JxmyHighroller | Clutch #Shorts" 99K (4y); "JxmyHighroller vs wife" 85K (4y); "Luka Doncic is the Worst Defender in NBA History (Reaction) | Jxmyhighroller" 31K — [YouTube search results](https://www.youtube.com/results?search_query=jxmyhighroller).
- The channel page links only instagram.com/jxmyhighroller — [Posts tab page links](https://www.youtube.com/@JxmyHighroller/posts). A stats site says his Instagram "has been essentially inactive for several years" — [CreatorDB via search snippet](https://creatordb.app/creatorstats/jxmyhighroller/).
- OutKick quotes him saying he "wouldn't have a Twitter if he wasn't a YouTuber" and calling it "a really toxic environment" — [OutKick via search snippet](https://www.outkick.com/no-name-youtuber-crushing-espn-in-nba-video-views/).

### Inferences
- He has left short-form entirely to others; clip accounts appear to be capturing reach from his storytelling (the 3.1M Chino Hills short), which points to unexploited short-form demand for his material.

### Gaps
- Whether the creator himself ever had a TikTok, and whether the 3.1M "Chino Hills" short is an authorised clip, are unknown. The one non-long-form upload (248 vs 247) could not be identified.

## 6. Upload frequency over the years and the 2026 hiatus

### Takeaway
Output was about 2–3 long videos a month at its peak (≈31 videos in the ≈2023 year) and eased to about 20–25 a year in 2024–2025; 2026 had 15 uploads from 1 Jan to 2 Jul, then nothing for five months. No public explanation for the hiatus was found, and the channel's visible community posts are 6–7 years old.

### Cited Findings
- Uploads per age bucket among the newest 100 long-form videos (complete): "3y ago" (≈Dec 2022–Dec 2023) 31; "2y ago" (≈Dec 2023–Dec 2024) 25; "1y ago" (≈Dec 2024–Dec 2025) 20; "5–11 months ago" (≈Jan–Jul 2026) 16 — [Long-form uploads playlist](https://www.youtube.com/playlist?list=UULF3L9XPe0_FGfRG-CMGtBvFg). RSS gives exact 2026 dates: 15 uploads from 1 Jan to 2 Jul 2026 (about 2.5 a month), the last being "There May Never Be Another GOAT" on 2 Jul 2026 — [RSS feed, per seed data](https://www.youtube.com/feeds/videos.xml?channel_id=UC3L9XPe0_FGfRG-CMGtBvFg).
- Older years (lower bounds, identified videos only): "4y" ≥32, "5y" ≥27, "6y" ≥29, "7y" ≥21, "8y" ≥2, "9y" ≥6; overall 147 of the 247 long-form uploads predate ≈late 2022 — same sources.
- Channel description still says "Uploading daily and weekly" — [channel page](https://www.youtube.com/@JxmyHighroller).
- The only community posts visible are from 6 years ago (a collab plug: "Could Zion Williamson play in the NFL? My good friend Deefying and I collabed…", 5.7K likes) and 7 years ago (the 31K-like "We did it brothers" post) — [Posts tab](https://www.youtube.com/@JxmyHighroller/posts).
- A stats aggregator lists sponsored videos as late as April 2026 (third-party) — [CreatorDB via search snippet](https://creatordb.app/creatorstats/jxmyhighroller/).

### Inferences
- The 2026 pause follows a run of declining per-video views (2026 median ≈1.1M vs ≈1.8M for ≈2023 uploads), but nothing public links the two; the gap also overlaps the NBA off-season (July–October), which partly explains a summer slowdown but not the absence of uploads during the 2026–27 season start (Oct–Dec).

### Gaps
- Web searches for a hiatus announcement (e.g. "JxmyHighroller hiatus") returned nothing relevant.
- No public statement (YouTube post, Instagram, X/Twitter, interview) explaining the hiatus was found; X/Twitter and Instagram could not be checked directly from this session. Monthly upload counts before 2025 could not be reconstructed exactly.
