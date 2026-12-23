# Audience demand signals for Marvel Secret Wars topics (as of 23 Dec 2026)

**Method note:**
- The **Wikimedia pageviews API could not be reached.** `wikimedia.org` was refused by the session proxy (HTTP 403, "this session's network settings don't allow this host"), and WebFetch could not resolve it either (ENOTFOUND). As instructed, no other route was tried. **No pageview numbers are in these notes.** To get them, `wikimedia.org` has to be allowed in the session's network settings.
- WebFetch also failed (ENOTFOUND) for `www.slashfilm.com`, `comicbookmovie.com` and `www.looper.com`. After that, no more sites were fetched, as the tool guidance says.
- **Everything below from news sites comes from WebSearch result summaries and titles.** No article page was read in full, so treat those details as second-hand.
- YouTube view counts are quoted from the two background reports. They were not collected again here.
- **SPOILER FLAGS:** **[MAJOR SPOILER]** marks a Doomsday ending, death or post-credits detail. **[minor]** marks a setup detail already widely reported in headlines.

## 1. Which Secret Wars-related Wikipedia articles spiked after Doomsday's release, and by how much?

### Takeaway
There is no pageview data, because the API host was blocked. The best substitute signals are YouTube view counts and Google-search news stories. Both show that demand is concentrated on Battleworld, "ending explained" and "who died" right now, with Doom/Tony Stark and the X-Men's fate close behind.

### Cited Findings
- `wikimedia.org` (pageviews REST API) was refused by the agent proxy (HTTP 403) and was unresolvable through WebFetch. No daily series was retrieved for any requested article: Secret_Wars_(2015_comic_book), Battleworld, Doctor_Doom, Molecule_Man, Beyonders, Franklin_Richards, Valeria_Richards, Thor_Corps, Old_Man_Logan, Miles_Morales, Ultimate_Marvel, The_Maker_(character), Reed Richards, Avengers:_Doomsday, Avengers:_Secret_Wars, Savage_Land, Red_Hulk and others. (Direct tool result in this session; no URL.)
- **Substitute signal: YouTube, from the background reports.**
  - "Avengers Doomsday HIDDEN SECRETS & CLUES" (Battleworld Central): 4,768,306 views in 5 days.
  - "BATTLEWORLD: What To Know Before Avengers Doomsday" (New Rockstars): 1,927,567 views in 11 days.
  - "Avengers Doomsday: Battleworld Explained" (Variant Comics): 569,643 views in 2 days.
  - Source: /home/user/lm/reports/Born on Battleworld.md (YouTube search table).
- **Substitute signal: small channels breaking out.**
  - Spawn Point's Doomsday ending explainer: 447K views in two days.
  - Spawn Point's pre-release primer: 970K views.
  - The Quiet Millionaire (2.55K subscribers): 1,049,193 views in 13 days for an MCU timeline primer.
  - Source: /home/user/lm/reports/Lore channel video opportunities 2027.md ([Spawn Point](https://www.youtube.com/@SpawnPointFTW/videos); [The Quiet Millionaire](https://www.youtube.com/@The_Quiet_Millionaire_YT/videos)).
- **Substitute signal: evergreen cosmic-character explainers (older, not post-Doomsday spikes).**
  - "Confusing History of the Beyonder": 195,539 views.
  - Molecule Man "Too Powerful for Marvel Movies": 351,789 views.
  - "Kang the Conqueror Explained": 1,398,297 views.
  - "Entire Catastrophic Story of Galactus": 445,870 views.
  - Source: /home/user/lm/reports/Lore channel video opportunities 2027.md.
- **Google search news.** Searches for "Doomsday refund" reportedly rose 790% after early reviews on 15 Dec 2026. The report notes that this measures interest in refund information, not actual refunds. Source: search summaries of [Toy People](https://www.toy-people.com/en/?p=117862) and [Disney Dining](https://www.disneydining.com/avengers-doomsday-refund-searches-spike-on-google-after-bad-reviews-and-low-rotten-tomato-score-rl1/).
- **Google Easter egg.** Searching the film's title brings up a Doom takeover in which his gauntlets reach for four faction logos: Black Panther, X-Men, Fantastic Four and the Avengers. Source: [GamesRadar](https://www.gamesradar.com/entertainment/marvel-movies/avengers-doomsday-google-easter-egg-tells-us-which-heroes-are-in-doctor-dooms-sights/); [CosmicBook.news](https://cosmicbook.news/doomsday-google-easter-egg).
- **Google interest before release.** The ticket announcement reportedly drew more than double the Google search interest of the *Dune: Part Three* trailer. Source: search summary of [ComicBookMovie](https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-seems-to-be-generating-significant-more-interest-online-than-dune-part-three-a228852).
- **No Battleworld-specific search data found.** A search for Battleworld search spikes found no Battleworld-specific Google Trends reporting. Source: WebSearch "Battleworld Google searches spike after Avengers Doomsday".
- **Box office and reception.**
  - Opening weekend: $365M domestic (a record) and $975M global, second-biggest ever behind *Endgame*.
  - Rotten Tomatoes: 40%, the worst ever for the MCU.
  - Analysts flag the risk of a big second-weekend drop. No second-weekend figures had been published yet.
  - Source: [IBTimes UK](https://www.ibtimes.co.uk/avengers-doomsday-box-office-record-poor-reviews-1839898); [ABC7](https://abc7.com/story/doomsday-breaks-box-office-record-despite-bad-reviews-dune-scores-audiences/20182726/); [BoxOfficePro](https://www.boxofficepro.com/weekend-box-office-avengers-doomsday-and-dune-part-three-combine-to-drive-best-domestic-weekend-ever/).
  - The background report also gives $1.08B worldwide after five days ([Wikipedia: Avengers: Doomsday](https://en.wikipedia.org/wiki/Avengers:_Doomsday), via Lore channel report).

### Inferences
- "Battleworld" is the term carrying demand: a channel named for it got 4.8M views in 5 days. But the general "Battleworld explained" video is already saturated by large channels. A new channel's angle has to be narrower, such as a specific domain, the comic's eight-year history, or the Molecule Man/Beyonders mechanism.
- Bad reviews alongside a record box office (many viewers, many confused or dissatisfied) usually feed "explained" and "what really happened in the comic" searches. This supports comic-explainer content.
- Once access is granted, the pageview pull is worth re-running. It is the only free way to rank comic-specific terms against each other (Molecule Man vs Beyonders vs Franklin vs Maker).

### Gaps
- Pageview spikes for every requested article: blocked, so no numbers.
- No Google Trends data. trends.google.com was not tried after the run of blocked hosts.
- No Reddit or forum activity counts.

## 2. What did the Doomsday ending and post-credits set up for Secret Wars, and which comic storylines does that make people curious about?

### Takeaway
**[MAJOR SPOILER]** Doom wins. He uses the final collision of two universes to build a new world, Battleworld, rules it as God Emperor with the Fantastic Four serving him, and kills or captures many heroes (Thor among the reported dead). A Tony Stark variant crash-lands at the end, and a post-credits scene shows Red Hulks riding dinosaurs in a Savage Land region. Coverage maps this directly onto Hickman and Ribić's 2015 *Secret Wars*. That drives curiosity about incursions, the Beyonders and Molecule Man, Doom vs Reed, Battleworld's domains, and the X-Men's fate.

### Cited Findings
- **[MAJOR SPOILER] The new world.** As the last two universes collide, Doom uses Loki's "World Heart" and sacrifices James (Steve and Peggy's son) to build a new world from the remnants. He populates it with captives given "new lives and memories" and rules as "God Emperor". The Fantastic Four serve him, and Steve fights as a gladiator. The world "was identified off-screen as Battleworld". Source: [Wikipedia: Avengers: Doomsday](https://en.wikipedia.org/wiki/Avengers:_Doomsday) and [Wikipedia: Avengers: Secret Wars](https://en.wikipedia.org/wiki/Avengers:_Secret_Wars), via Born on Battleworld report.
- **[MAJOR SPOILER] The Stark variant.** A Tony Stark variant (Earth-1438) crash-lands on Battleworld in the final scene. His identity is left for *Secret Wars*, and Robert Downey Jr. is expected to play both Stark and Doom. Source: search summaries of [TheWrap](https://www.thewrap.com/creative-content/movies/avengers-doomsday-ending-explained-secret-wars/), [SlashFilm](https://slashfilm.com/2348615/avengers-doomsday-ending-explained-tony-stark-return) and [Inverse](https://www.inverse.com/entertainment/avengers-doomsday-ending-explained-secret-wars).
- **Conflicting reports on Reed.** One piece says Reed rules at Doom's side as his herald. The comics differ. A scooper's "no survivors" rumour and a "Doom revives the dead" counter-rumour are unverified. Source: WebSearch summary across [SyFy](https://www.syfy.com/syfy-wire/what-avengers-doomsdays-ending-means-ahead-of-avengers-secret-wars), [The Direct](https://thedirect.com/article/avengers-doomsday-ending-explained-secret-wars-battleworld-savage-land-reed-richards) and [AOL](https://www.aol.com/entertainment/avengers-doomsday-downer-ending-detailed-172029817.html).
- **Ending headlines name comic concepts directly.**
  - CBM: "Doctor Doom's Plan, The Final Incursion And What Happens Next" ([ComicBookMovie](https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-ending-explained-doctor-dooms-plan-the-final-incursion-and-what-happens-next-a231542?from=hp-top-d)).
  - The Direct: "How Reed Richards' Final Speech Sets Up Secret Wars' Battleworld & Savage Land Story" ([The Direct](https://thedirect.com/article/avengers-doomsday-ending-explained-secret-wars-battleworld-savage-land-reed-richards)).
  - Dexerto: "How Avengers: Doomsday uses comic book concept to set up Secret Wars" ([Dexerto](https://dexerto.com/tv-movies/how-avengers-doomsday-uses-comic-book-concept-to-set-up-secret-wars-3438050)).
  - Inverse ran a separate "Secret Wars comic books explained" piece ([Inverse](https://www.inverse.com/entertainment/avengers-doomsday-secret-wars-comic-books-explained)).
- **Coverage expects the film to follow the comic.** Outlets say *Secret Wars* (2027) will "closely adhere" to Hickman and Ribić's 2015 comic. Source: WebSearch summary of ending-explained coverage ([GeekTyrant](https://geektyrant.com/news/avengers-doomsday-ending-explained-doctor-dooms-victory-major-deaths-that-insane-final-reveal-and-what-it-means-for-secret-wars); [IBTimes AU](https://www.ibtimes.com.au/avengers-doomsday-ending-explained-doctor-doom-secret-wars-1881334)).
- **[MAJOR SPOILER] Reported deaths.**
  - Thor, Loki, Ant-Man, Beast, Cyclops and Nightcrawler are reported dead. Another outlet's headline lists Thor, Loki, Sentry and Professor X.
  - Mystique's body is not recovered, so she is presumed but not confirmed dead.
  - Outlets suggest Magneto, Gambit or Mystique could return if Doom took them before the collision.
  - Sources disagree on details. Source: search summaries of [IBTimes AU](https://www.ibtimes.com.au/avengers-doomsday-spoiler-breakdown-major-hero-deaths-1881029), [SlashFilm: fate of every X-Men character](https://www.slashfilm.com/2349184/x-men-character-deaths-avengers-doomsday-explained/), [The Direct](https://thedirect.com/article/avengers-doomsday-who-dies-marvel-survives-fates) and [CinemaBlend](https://www.cinemablend.com/movies/questions-whos-dead-alive-avengers-doomsday-thor-mystique-spider-man-iron-man).
- **Fox X-Men.** Den of Geek's headline calls Doomsday "the real ending for the Fox X-Men" ([Den of Geek](https://www.denofgeek.com/?p=973619)).
- **[MAJOR SPOILER, post-credits] Red Hulks.** Red Hulks ride red dinosaurs on Battleworld, in a Savage Land setting. Disney first limited the scene to Infinity Vision screens, then added it to all showings after backlash. Source: [Deadline](https://deadline.com/2026/12/avengers-doomsday-post-credit-scene-explained-savage-land-1237252656/); [Hollywood Reporter](https://www.hollywoodreporter.com/movies/movie-news/fake-avengers-doomsday-post-credits-scene-disney-backlash-1236781028/), via Lore channel report.
- **Comic mechanism now being explained to film audiences.** The Beyonders placed a Molecule Man in every universe as a bomb. Doom and the Molecule Man used Molecule Men to kill the Beyonders, and the Molecule Man channelled their power into Doom. At the end, the Molecule Man cuts Doom off and gives the power to Reed, who rebuilds the multiverse. Source: search summary drawing on [Marvel.com: Secret Wars and Battleworld explained](https://www.marvel.com/articles/comics/secret-wars-and-battleworld-explained), [Popverse](https://www.thepopverse.com/comics-marvel-secret-wars-1984-2015-ending-explained-ultimate-universe-god-emperor-doom-jonathan-hickman) and [Wikipedia: Beyonders](https://en.wikipedia.com/wiki/Beyonders).
- **Not confirmed for the film:** the comic domains, Thor Corps, the Shield, Sheriff Strange and the Molecule Man. Source: Born on Battleworld report, citing [Wikipedia: Avengers: Secret Wars](https://en.wikipedia.org/wiki/Avengers:_Secret_Wars).

### Inferences
- The comic threads the film has pointed at, and that news headlines already name, are:
  1. incursions / the "final incursion";
  2. God Emperor Doom and Battleworld;
  3. Doom vs Reed (Reed as herald vs the comic's ending);
  4. the Savage Land domain and Red Hulks;
  5. X-Men deaths and returns (Fox X-Men, Mystique, Magneto, Gambit);
  6. Tony Stark vs Doom, a film-only twist with no direct comic source, though "Doom = Stark variant" questions will send people to the comics.
- Molecule Man and the Beyonders have **no confirmed film role**, yet explainers already use them to tell how comic Doom got his power. That makes them the "what the movie hasn't told you yet" angle: strong for comic-explainer channels and less crowded than "Battleworld explained".
- Franklin, Valeria, the Maker and the Thor Corps turned up in **no** news result in this session's searches. Demand for them is unproven right now. They are better kept as deep cuts for later in 2027.

### Gaps
- The full text of the post-credits and ending explainers could not be read: SlashFilm, CBM and Looper are blocked.
- There is no confirmed source on whether the Maker, Franklin or Valeria appear or are teased in Doomsday.
- The conflicting reports on Reed's status at the end are unresolved.

## 3. What questions are fans asking?

### Takeaway
The questions cluster around (a) who is really dead and who comes back, (b) why Doom is or relates to Tony Stark and which Stark crash-landed, (c) what Battleworld is and how it works, and (d) what *Secret Wars* must answer. Many outlets ran "unanswered questions" lists in the first week, which confirms the demand.

### Cited Findings
- **"Unanswered questions" articles published in the first week:**
  - "5 Marvel questions we're asking after Avengers: Doomsday, like what Doctor Doom has to do with Tony Stark" ([ComicBook.com](https://comicbook.com/movies/list/5-marvel-questions-were-asking-after-avengers-doomsday-like-what-doctor-doom-has-to-do-with-tony-stark/))
  - "Avengers: Doomsday's Biggest Unanswered Questions" ([Looper](https://www.looper.com/2348769/avengers-doomsday-unanswered-questions/))
  - "10 Biggest Questions Avengers: Secret Wars Needs To Answer After Doomsday" ([SlashFilm](https://www.slashfilm.com/2351836/avengers-secret-wars-questions-answer-after-doomsday/))
  - "11 Big Questions We Have About Avengers: Secret Wars" ([Laughing Place](https://www.laughingplace.com/disney-entertainment/avengers-doomsday-secret-wars-questions/))
  - "10 Avengers: Doomsday Burning Questions" ([TV Insider](https://www.tvinsider.com/1298484/avengers-doomsday-questions-unanswered-marvel/))
  - "Who's dead and who's alive" ([CinemaBlend](https://www.cinemablend.com/movies/questions-whos-dead-alive-avengers-doomsday-thor-mystique-spider-man-iron-man))
  - "Most Confusing Moments Explained" ([Looper](https://www.looper.com/2349171/avengers-doomsday-most-confusing-moments-explained/))
- **Specific questions from search summaries** (from the sources above; article bodies not read):
  - Is Thor really dead? ComicBook.com says he will almost certainly return.
  - Are the figures in Doom's castle variants he collected?
  - Where is this Tony Stark from, and why is he there?
  - Is death in the MCU final, and what about characters who died in *Endgame*?
  - Did Doom go near the Fantastic Four himself or send a Doombot?
  - Which other familiar faces did Doom collect off-screen?
  - Why was Latveria's seat empty at the Future Foundation? (Nerdist)
  - Was Ant-Man speaking in code? (Laughing Place)
  - Can Monica Rambeau come home, and does Wong return? (TV Insider)
- **NewsOne:** argues that shows or specials breaking down Battleworld would help viewers. Source: search summary of [NewsOne](https://newsone.com/6877998/avengers-doomsday-biggest-questions-marvel/).
- **Fans call the film overstuffed.** Several critics and fans say so, and the main open question is what happens in *Secret Wars*. Source: WebSearch summary of the sources above.

### Inferences
Fan questions mapped to comic-explainer answers:

| Fan question | Comic answer |
|---|---|
| "Will Thor come back?" | The Thor Corps and Battleworld's resurrections. In the 2015 comic, Doom remade dead or alternate characters as part of his world. |
| "Who is the crash-landed Stark?" / "Is Doom a Stark?" | No comic answer, because this is a film invention. A useful video is "Doom in the comics was never Tony, here's who he really is", a comic-vs-film contrast. |
| "How does Battleworld work?" | Domains, Thors as police, the Shield, Doom as god. Saturated generically, but specific domains are open. |
| "Will the dead X-Men return?" | X-Men on Battleworld in the comic, such as Old Man Logan and the Battleworld X-Men domains. |
| "Is death final?" / "How does Secret Wars end?" | Molecule Man and the Beyonders' power passing to Reed, then the rebuilt multiverse. |

### Gaps
- Reddit, Quora and forum threads were not reached, so there are no upvote or comment counts on specific questions.
- The questions are from search summaries only. The full lists in each article were not read.

## 4. Upcoming dates in the next 3–12 months that will drive Secret Wars interest

### Takeaway
The near-term drivers are:
- Doomsday's falling box-office run and the holiday period, now to mid-January.
- The Marvel Comics *Incursions* one-shots, which finish around January 2027.
- *Secret Wars* (2015) facsimile reprints starting January 2027.
- Doomsday's digital release, projected mid-February to April and unconfirmed.
- The Disney+ release, projected spring or summer and unconfirmed.

Filming has already started, but there is no trailer date. By analogy with Doomsday, the first *Secret Wars* trailer and marketing are likely in the second half of 2027, ahead of the 17 Dec 2027 release.

### Cited Findings
- **Filming and release date.**
  - *Avengers: Secret Wars* began filming in early December 2026: a Times set visit published 4 Dec reported the Russos shooting at Pinewood.
  - Kevin Feige confirmed cameras are rolling and the 17 Dec 2027 date holds.
  - Source: search summaries of [GamesRadar](https://www.gamesradar.com/entertainment/marvel-movies/avengers-secret-wars-has-started-filming-ahead-of-its-december-2027-release-date/) and [ComicBookMovie](https://comicbookmovie.com/avengers/avengers-secret-wars/update-kevin-feige-confirms-avengers-secret-wars-is-now-filming---and-will-keep-its-release-date-a231371).
  - The background report said principal photography was "planned from 6 January 2027" in Almería. **This conflicts with the December start.** The December reports are newer, and the January date may be a location block or an outdated plan.
- **No trailer reported.** No *Secret Wars* trailer or teaser has been reported. An AOL headline suggests "MCU fans might see Avengers: Secret Wars footage much earlier than expected" (body not read). Source: [AOL](https://www.aol.com/articles/mcu-fans-might-see-avengers-154442361.html).
- **Digital and Disney+ release: nothing official.**
  - Digital rent/buy estimates run from mid-February (one outlet: 16 or 23 Feb 2027) to April 2027.
  - Disney+ estimates run from March to a late-June or 13 Jul 2027 window.
  - One site says Disney+ has followed digital by 42–57 days for the last four Marvel films.
  - Source: search summaries of [Tom's Guide](https://www.tomsguide.com/entertainment/disney-plus/when-is-avengers-doomsday-streaming-on-disney-heres-our-best-guess), [The Direct](https://thedirect.com/article/avengers-doomsday-disney-plus-streaming-window) and [What's On Disney Plus](https://whatsondisneyplus.com/when-is-marvels-avengers-doomsday-coming-to-disney/).
- **Marvel Comics *Incursions* one-shots.**
  - Announced 18 Aug 2026: five one-shots revisiting the period before Hickman and Ribić's *Secret Wars*.
  - X-Men: Incursions #1 (House of M vs Days of Future Past) went on sale 18 Nov 2026.
  - Spider-Man and Fantastic Four one-shots were set for December 2026.
  - X-Men '92: Incursions #1 is set for January 2027. One source gives 20 Jan 2027 for the last one-shot.
  - An Avengers one-shot is also on the list.
  - Source: [ICv2](https://icv2.com/articles/news/view/63167/marvels-incursions-one-shots-tell-untold-stories-hickman-ribis-secret-wars); [Smash Pages](https://smashpages.net/2026/08/19/marvel-revisits-the-road-to-secret-wars-with-5-incursions-one-shots/); [Laughing Place](https://www.laughingplace.com/disney-entertainment/marvel-incursions-one-shots-secret-wars/); [MyComicsCollection (ES)](https://mycomicscollection.com/es/blog/marvel-incursions-2027-one-shots-fechas-autores/).
- **2015 *Secret Wars* facsimile editions.** Marvel is reprinting #1 in January 2027 and #2 in February, per the solicitations. A monthly run through #9 is reported but unconfirmed. Source: [Bleeding Cool](https://bleedingcool.com/comics/marvel-republish-jonathan-hickman-esad-ribic-secret-wars-as-facsimiles/); [MyComicsCollection](https://mycomicscollection.com/en/blog/secret-wars-1-facsimile-2027-hickman/); [ComicsBeat Jan 2027 solicits](https://www.comicsbeat.com/marvel-january-2027-solicitations/).
- **Other Marvel Comics dates.** Spider-Punk #1 (20 Jan 2027), Spider-Man: Noir (10 Feb 2027) and the "Crisis of Faith" crossover between Amazing Spider-Man and Miles Morales: Spider-Man were announced in October 2026. Their link to *Secret Wars* is unclear. Source: WebSearch summary ([MyComicsCollection](https://mycomicscollection.com/en/blog/marvel-dc-comic-events-2027/)).
- **Supporting products.** Marvel has an "All-New Battleworld" comic line and a Marvel Multiverse RPG *Secret Wars*/Battleworld expansion (dates not read). Source: [Marvel.com](https://www.marvel.com/articles/comics/all-new-battleworld-secret-wars-heroes-must-survive-and-prove-their-worth); [Marvel.com RPG](https://www.marvel.com/articles/culture-lifestyle/marvel-multiverse-role-playing-game-secret-wars-expansion-battleworld-arrives).
- **Anniversary.** *Secret Wars* (2015) #1 came out in May 2015, so May 2027 is its 12th anniversary, not a round number. The 1984 original turns 43. Neither anniversary is a strong hook. Source: [Comichron: Secret Wars #1 tops May 2015](https://comichron.com/blog/2015/06/12/secret-wars-1-tops-may-2015-comics/).
- **Historical demand for the comic.** *Secret Wars* #1 sold an estimated 527,678 copies in North America in May 2015. Source: [ICv2](https://icv2.com/articles/markets/view/31801/secret-wars-dominates-may-sales).
- **Timing from the background research.**
  - Pre-release lore works best 1–3 weeks before an event, and post-release videos must land within 48–72 hours.
  - A Doom history posted 3–4 weeks early got 48K views, against 970K for a primer about two weeks out.
  - Source: Lore channel video opportunities 2027 report ([Spawn Point](https://www.youtube.com/@SpawnPointFTW/videos)).

### Inferences
- **Now to about 15 Jan 2027:** the live Doomsday-aftermath window. Use the "what the comic says happens next" angle: Molecule Man/Beyonders, Doom vs Reed, Savage Land and Red Hulks, the X-Men's fate.
- **January–February 2027:** the facsimile #1 and the last *Incursions* one-shot give comic-specific news pegs. A "Hickman's Secret Wars read-along / issue-by-issue" series could follow the monthly facsimiles if the run through #9 is confirmed.
- **Digital release, probably February–April:** a second wave of people watching Doomsday at home. A good point to republish or update ending explainers.
- **Disney+ release, probably spring or summer:** a third wave, with the widest audience.
- **First *Secret Wars* trailer (date unknown):** the biggest single trigger. Have Beyonder, Molecule Man and Battleworld-domain explainers ready to go.
- **October to 10 Dec 2027:** the primer window before the 17 Dec release.

### Gaps
- No confirmed dates for the digital release, Disney+ release, first trailer or D23/Comic-Con panels in 2027.
- No confirmed run for the facsimiles beyond #2.
- Second-weekend box office was not yet published.
- Conflicting filming start dates: early December 2026 vs "planned 6 Jan 2027".
