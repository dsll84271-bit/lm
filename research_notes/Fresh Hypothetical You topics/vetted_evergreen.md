# Vetted evergreen "What if YOU..." premises for Hypothetical You: real science/history, checked against YouTube (pulled 2 Dec 2026)

**How this was gathered**
- **YouTube checks.** 115 searches run on 2 Dec 2026 (about 01:00–01:50 UTC) with the repo scraper `/home/user/lm/whatif/tools/yt_search.py` (www.youtube.com/results, "videos only" filter `sp=EgIQAQ%3D%3D`, relevance order, top 10 results kept). Each candidate got at least two phrasings: "what if you…" plus a close variant. Raw output for all queries: `/tmp/claude-0/-home-user-lm/651a2114-acd8-5895-8c7f-3010ce029196/scratchpad/ev/all_youtube_raw_2026-12-02.txt`.
  - View counts, ages and lengths are YouTube's own figures at pull time. "No views" means YouTube showed no count; it is usually a brand-new upload.
  - About 14 queries came back empty on the first try (throttling) and were re-run. One stayed empty: "what if you were the first person on a new island".
  - The egress IP looks non-US, so a few foreign-language results show up.
- **Labels.** Each premise gets one of three labels:
  - **Unmade**: no second-person/what-if video on this premise in the top 10 for either phrasing.
  - **Lightly made**: 1–3 small (<1K views) or old videos.
  - **Saturated**: an established channel has a 100K+ video, or 4+ recent uploads.
- **Facts and demand.** Facts come from web search with source URLs. Demand evidence is the YouTube view counts of existing documentaries and explainers on the *underlying phenomenon*, plus mainstream/Guinness coverage.
- **What could not be checked.**
  - Reddit is blocked from this session (reddit.com search API refused by the proxy), and WebSearch returned no reddit.com pages for `site:reddit.com` queries. So there is **no Reddit thread evidence**.
  - YouTube autocomplete (suggestqueries) is also blocked now, though it worked on 30 Nov.
  - Google Trends and vidIQ are unavailable (vidIQ needs authorisation).
- **Overlap with past episodes.** The candidate list avoids the brief's saturated premises and the channel's past episode premises (stop time, read minds, invisible, ant-size, fly, grimoire, whale, 100 m tall, video game, frozen 1,000 years; see `/home/user/lm/whatif/episodes/`).

---

## 1. Candidate premises (33 generated): real phenomenon, source, pitch (mission + clock + twist), click hook

### Takeaway
33 candidates were generated and checked. The strongest are **real events where everyone (or almost everyone) survived and the hero's choice mattered**: Lake Peigneur, the 1925 Serum Run, Lituya Bay, the 1904 Olympic marathon, Halley VI, the Mount Washington "Big Wind", Movile Cave, the lawn-chair balloon flight, Son Doong and the Tower ravens. These give a built-in mission, a real clock and a true twist, all without gore.

### Cited Findings

**A. The 10 survivors (full pitch + facts)**

1. **Lake Peigneur, Louisiana, 1980: a lake drains into the salt mine beneath it**
   - **The facts:**
     - A Texaco-contracted rig drilling in the lake pierced the Diamond Crystal salt mine. The lake drained into the mine in about three hours, then refilled with salt water when the Delcambre Canal reversed its flow. — [Wikipedia](https://en.wikipedia.org/wiki/Lake_Peigneur)
     - A whirlpool pulled down barges and a tug; nine of eleven barges later popped back up. The reversed canal briefly made a ~150–164 ft waterfall, the tallest ever in Louisiana. — [Amusing Planet](https://www.amusingplanet.com/2022/04/the-lake-peigneur-drilling-disaster.html); [64 Parishes](https://64parishes.org/entry/lake-peigneur-drilling-accident)
     - **No one died.** About 50–55 miners escaped thanks to a practised evacuation; sources disagree on the exact headcount. — [Wikipedia](https://en.wikipedia.org/wiki/Lake_Peigneur); [UPI 1980](https://www.upi.com/Archives/1980/11/21/Salt-company-sues-over-drained-lake-ruined-saltmine/2980343630800/)
     - The cause was never pinned down (wrong drill location vs. wrong mine maps). The lake went from about 11 ft deep to 200 ft, now Louisiana's deepest. — [Wikipedia](https://en.wikipedia.org/wiki/Lake_Peigneur); [Atlas Obscura](https://www.atlasobscura.com/places/lake-peigneur)
   - **Pitch:** "What If You Were 1,300 Feet Underground When the Lake Above You Fell In?"
     - Mission: you're the newest worker on a salt-mine shift and have to get your crew out.
     - Clock: the lake drains in ~3 hours, and the water is coming down the shafts.
     - Twist: everyone makes it out, and topside the lake has become a whirlpool that swallows barges and turns the canal into a waterfall running backwards.
   - **Hook:** "A lake that fell into a hole" is a one-line, thumbnail-ready image (whirlpool plus a tiny rig). It's a real disaster with a happy ending, so it's advertiser-safe.

2. **The 1925 Serum Run to Nome**
   - **The facts:**
     - About 20 mushers and ~150 sled dogs relayed diphtheria antitoxin 674 miles across Alaska. — [Wikipedia](https://en.wikipedia.org/wiki/1925_serum_run_to_Nome)
     - The run took 127.5 hours (~5.3 days). — [Alaska State Archives](https://archives.alaska.gov/education/serum.html)
     - Togo, not Balto, ran the most dangerous stretch; Balto got the fame. — [Smithsonian](https://www.smithsonianmag.com/history/this-heroic-dog-raced-across-the-frozen-alaskan-wilderness-to-deliver-life-saving-medicine-but-his-contributions-were-long-overlooked-180985905/)
     - Togo was 12 years old. — [NPS](https://www.nps.gov/people/togo.htm)
   - **Pitch:** "What If YOU Had to Carry Medicine 674 Miles Through an Alaskan Blizzard?"
     - Mission: get the serum to the town's sick kids.
     - Clock: 5 days, −50°F, a storm closing in.
     - Twist: the famous dog in the newspapers wasn't the one who did the hardest part; the old dog leading your team was.
   - **Hook:** It's a dog story with a race against time and a "the real hero was forgotten" twist.
   - **Original-character note:** Use our hero and an original dog team inside the real relay, and don't depict real mushers as characters.

3. **The 1904 St. Louis Olympic marathon**
   - **The facts:**
     - The race ran in about 90°F heat and dust, and Thomas Hicks was denied water. — [Olympics.com (IOC)](https://www.olympics.com/ioc/news/the-strange-case-of-the-st-louis-1904-marathon)
     - Fred Lorz quit around mile 9, rode about 10–11 miles in a car, ran the rest and crossed first. Spectators exposed him and he was banned. — [Wikipedia: Frederick Lorz](https://en.wikipedia.org/wiki/Frederick_Lorz)
     - The official winner, Hicks, was dosed with strychnine plus egg white and brandy and finished near collapse. His 3:28:53 is still the slowest Olympic winning time. — [Smithsonian](https://www.smithsonianmag.com/history/how-the-1904-marathon-became-one-of-the-weirdest-olympic-events-of-all-time-14910747/); [Popular Science](https://www.popsci.com/health/olympic-runner-rat-poison-thomas-hicks/)
     - The IOC brought in its first anti-doping rule at the 1908 Games. — [Popular Science](https://www.popsci.com/health/olympic-runner-rat-poison-thomas-hicks/)
   - **Pitch:** "What If You Ran the Craziest Race in Olympic History?"
     - Mission: finish an Olympic marathon (and expose the cheat).
     - Clock: heat, dust from the cars, very little water, the finish-line ceremony.
     - Twist: the runner who crosses first rode in a car, and the real winner's "energy drink" was rat poison.
   - **Hook:** Comedy plus survival, with "this really happened" disbelief built in.
   - **Ad-safety:** Frame strychnine as "a poison athletes were once given, now banned". No drug glamour.

4. **Lituya Bay, Alaska, 1958: the tallest wave ever recorded**
   - **The facts:**
     - A quake on the Fairweather Fault knocked ~40 million cubic yards of rock into the bay. The water ran up to 1,720 ft, a trimline remeasured by USGS geologist Don Miller. — [UAF Earthquake Center](https://earthquake.alaska.edu/60-years-ago-1958-earthquake-and-lituya-bay-megatsunami); [NASA Earth Observatory](https://science.nasa.gov/earth/earth-observatory/lituya-bays-apocalyptic-wave-147557/)
     - Three fishing boats were anchored in the bay. Howard Ulrich and his son on the *Edrie* steered **into** the wave, snapped the anchor chain, rode over the crest and survived. A second boat also survived; the *Sunmore*'s couple were lost. — [UAF Geophysical Institute](https://www.gi.alaska.edu/alaska-science-forum/giant-waves-lituya-bay); [UAF News](https://www.uaf.edu/news/the-giant-wave-of-lituya-bay.php)
     - Ulrich saw the wave about 3 minutes before it hit. — [UAF Geophysical Institute](https://www.gi.alaska.edu/alaska-science-forum/giant-waves-lituya-bay)
   - **Pitch:** "What If You Were Anchored in the Bay Where the Biggest Wave in History Hit?"
     - Mission: you and your dad (original characters) on a fishing boat.
     - Clock: 3 minutes from first sight to impact.
     - Twist: the way to survive is to drive *toward* the wave.
   - **Hook:** "Taller than the Empire State Building" is a simple scale image, and the counter-intuitive survival trick pays off the title.

5. **The 1982 lawn-chair balloon flight**
   - **The facts:**
     - On 2 July 1982, Larry Walters rose from San Pedro, CA, in a patio chair tied to ~42–45 helium weather balloons, to about 15,000–16,000 ft (sources vary). — [Wikipedia](https://en.wikipedia.org/wiki/Lawnchair_Larry_flight); [Guinness World Records 2025](https://guinnessworldrecords.com/news/2025/5/lawnchair-larry-the-man-who-ascended-16000-ft-in-a-chair-tied-to-helium-balloons)
     - Airline pilots near LAX reported him. — [Wikipedia](https://en.wikipedia.org/wiki/Lawnchair_Larry_flight)
     - The FAA filed charges and dropped one. — [UPI 1983](https://www.upi.com/Archives/1983/04/06/FAA-drops-one-charge-against-lawn-chair-pilot/1353418453200/)
     - The chair is in the Smithsonian National Air and Space Museum collection. — [NASM](https://airandspace.si.edu/collection-objects/chair-lawn-larry-walters/nasm_A20181388000)
   - **Pitch:** "What If You Tied 45 Weather Balloons to a Lawn Chair?"
     - Mission: a gentle backyard float to see the sea.
     - Clock: you're climbing into airline lanes, the air is freezing and thin, and you have to come down without falling.
     - Twist: the airliner pilots radio in a "man in a lawn chair", and your chair ends up in a national museum.
   - **Hook:** It's absurd, funny, true and very visual.
   - **Risk:** Copycat danger. Add a clear "never try this" beat. Walters brought himself down by shooting balloons with a pellet gun; swap that for a non-weapon beat or keep it off-screen.
   - **Original-character note:** Use our hero "inspired by" the real flight, not a portrayal of Walters.

6. **Mount Washington Observatory: the 231 mph "Big Wind", 12 April 1934**
   - **The facts:**
     - Observers Sal Pagliuca, Alex McKenzie and Wendell Stephenson measured 231 mph gusts. Pagliuca timed telegraph-style clicks to read the anemometer while it iced up. — [History.com](https://www.history.com/articles/strongest-wind-recorded-mount-washington); [Mount Washington Observatory](https://mountwashington.org/?p=11755)
     - It was the world record until 1996, when Barrow Island, Australia, logged 253 mph in Cyclone Olivia. — [AccuWeather](https://www.accuweather.com/en/weather-news/mount-washington-mountain-fastest-wind-speed-gusts-record/1170374)
     - It is still the fastest wind recorded by a staffed station. — [CBS Boston](https://www.cbsnews.com/boston/news/mount-washington-big-wind-day-record-observatory-gust)
   - **Pitch:** "What If You Lived on the Mountain With the World's Worst Weather?"
     - Mission: keep the instruments alive and prove the reading.
     - Clock: ice is choking the anemometer as the storm peaks.
     - Twist: nobody believes your number, and it stands for 62 years.
   - **Hook:** "Wind so strong it…" scale demonstrations (people, cars, the observatory cat) plus a real record.

7. **Halley VI Antarctic station and the cracking Brunt Ice Shelf, 2016–17**
   - **The facts:**
     - A dormant chasm started growing in 2012. BAS towed each of the station's 8 modules 23 km to a new site over 13 weeks; Halley VI was built to be moved. — [SCAR](https://scar.org/?p=3414); [Dezeen](https://www.dezeen.com/2016/12/13/halley-vi-antarctic-research-station-towed-inland-escape-dangerous-crack-brunt-ice-shelf/)
     - A second "Halloween crack" found on 31 Oct 2016 led BAS to pull all staff out for the 2017 winter. — [ESA](https://www.esa.int/ESA_Multimedia/Images/2017/10/Halloween_crack); [Live Science](https://www.livescience.com/60874-antarctica-uk-base-winter-shutdown.html)
   - **Pitch:** "What If Your Home Was on Ice That Was Cracking in Two?"
     - Mission: tow a station on giant ski-legs across Antarctica.
     - Clock: the crack keeps growing and the summer window is closing.
     - Twist: a second crack appears behind you.
   - **Hook:** Moving a whole building across ice is a novel, high-contrast visual. Nobody was hurt, so it's advertiser-safe.

8. **Movile Cave, Romania: sealed for ~5.5 million years**
   - **The facts:**
     - The cave was found in 1986 during construction near Mangalia. Its life runs on chemosynthesis, not sunlight. — [Wikipedia](https://en.wikipedia.org/wiki/Movile_Cave); [Discover Wildlife](https://www.discoverwildlife.com/environment/movile-cave)
     - The air has about half normal oxygen plus high CO₂ and hydrogen sulfide. — [IFLScience](https://www.iflscience.com/prehistoric-cave-still-holds-some-worlds-weirdest-creatures-35830)
     - Fewer than ~100 people have been inside, and only a few researchers are allowed each year. — [Times Higher Education](https://www.timeshighereducation.com/features/what-lies-beneath-the-movile-caves-dark-secrets/2003026.article)
   - **Pitch:** "What If You Fell Into a Cave Sealed for 5.5 Million Years?"
     - Mission: reach the researchers' exit rope.
     - Clock: the bad air (half the oxygen) is draining your strength.
     - Twist: the creatures down here never needed the Sun, which is how life might survive on other worlds.
   - **Hook:** "Sealed for 5.5 million years" plus "alien" creatures. It ties to space and astrobiology, which suits the channel's science tone.

9. **Hang Son Doong, Vietnam: the world's largest cave**
   - **The facts:**
     - A local man, Ho Khanh, found the entrance around 1990–91 while sheltering from a storm, lost it, and found it again in 2008. A British–Vietnamese team surveyed it in 2009. — [Lonely Planet](https://www.lonelyplanet.com/articles/explore-hang-son-doong-in-vietnam); [Wikipedia](https://en.wikipedia.org/wiki/Hang_Son_Doong)
     - Collapsed skylights hold jungle inside the cave, and mist forms clouds. — [National Geographic](https://www.nationalgeographic.com/magazine/article/vietnam-cave); [Live Science](https://www.livescience.com/planet-earth/geology/hang-son-doong-the-worlds-biggest-cave-so-outrageous-in-size-it-fits-2-jungles-and-the-great-wall-of-vietnam)
     - In 2019 divers found an underwater link to Hang Thung. — [Live Science](https://www.livescience.com/planet-earth/geology/hang-son-doong-the-worlds-biggest-cave-so-outrageous-in-size-it-fits-2-jungles-and-the-great-wall-of-vietnam)
   - **Pitch:** "What If You Got Lost Inside the World's Biggest Cave?"
     - Mission: find the way out.
     - Clock: rain season flooding plus a dying headlamp.
     - Twist: the cave has its own jungle and clouds, and the man who found it lost it for 17 years.
   - **Hook:** "A cave with its own weather" is a top-tier wonder image.

10. **The Tower of London ravens**
    - **The facts:**
      - Legend says the kingdom and the Tower will fall if the six resident ravens leave. A Ravenmaster cares for them. — [Historic Royal Palaces](https://www.hrp.org.uk/tower-of-london/explore/the-ravens/)
      - The Tower's historian Geoffrey Parnell argues the legend is likely a Victorian invention; the earliest image of captive ravens is from 1883. — [Wikipedia](https://en.wikipedia.org/wiki/Ravens_of_the_Tower_of_London)
      - In 2021 the "queen" raven Merlina went missing and the Ravenmaster joked about the kingdom crumbling. — [NBC News](https://nbcnews.com/news/world/queen-raven-leaves-tower-london-will-kingdom-crumble-n1254296)
    - **Pitch:** "What If You Were the Raven Keeper and One Raven Escaped?"
      - Mission: get her back before the legend comes true.
      - Clock: by nightfall the count must be six.
      - Twist: the "ancient" legend is probably only about 140 years old, but ravens really are smart enough to plan an escape.
    - **Hook:** A legend with royal stakes, smart-bird science and a cosy, kid-friendly feel.
    - **Original-character note:** Use a fictional keeper; don't portray the real Ravenmaster.

**B. The other 23 candidates (phenomenon + one-line pitch; YouTube status in section 2)**
- **Snake Island (Ilha da Queimada Grande), Brazil**: closed to the public. "Stranded on Snake Island". — [Wikipedia](https://en.wikipedia.org/wiki/Ilha_da_Queimada_Grande)
- **Kola Superdeep Borehole**: 12.2 km. "Fell down the deepest hole". — [Wikipedia](https://en.wikipedia.org/wiki/Kola_Superdeep_Borehole)
- **Darvaza gas crater**: "Door to Hell". — [Wikipedia](https://en.wikipedia.org/wiki/Darvaza_gas_crater)
- **Centralia, PA**: a mine fire burning since 1962. "Lived in the town that's on fire". — [Wikipedia](https://en.wikipedia.org/wiki/Centralia,_Pennsylvania)
- **Lake Natron**: "Jumped into Lake Natron". — [Wikipedia](https://en.wikipedia.org/wiki/Lake_Natron)
- **Niagara Falls barrel ride** (Annie Edson Taylor, 1901). — [Wikipedia](https://en.wikipedia.org/wiki/Annie_Edson_Taylor)
- **Boiling River of the Amazon** (Shanay-Timpishka; Andrés Ruzo TED talk). — [TED video, 499,555 views (YT)](https://www.youtube.com/results?search_query=what+if+you+found+the+boiling+river+amazon)
- **Bouvet Island**, the most remote island. — [Wikipedia](https://en.wikipedia.org/wiki/Bouvet_Island)
- **Tristan da Cunha**, the most remote inhabited island. — [Wikipedia](https://en.wikipedia.org/wiki/Tristan_da_Cunha)
- **Biosphere 2**: sealed 1991–93, and oxygen fell. — [Wikipedia](https://en.wikipedia.org/wiki/Biosphere_2)
- **Greenland shark**: lives 400+ years. — [Wikipedia](https://en.wikipedia.org/wiki/Greenland_shark)
- **Krakatoa 1883**, the loudest sound in history. — [Wikipedia](https://en.wikipedia.org/wiki/1883_eruption_of_Krakatoa)
- **Ann Hodges meteorite (1954)** and "hit by a meteorite". — [Wikipedia](https://en.wikipedia.org/wiki/Hodges_meteorite)
- **Point Nemo**, the spacecraft cemetery. — [Wikipedia](https://en.wikipedia.org/wiki/Pole_of_inaccessibility)
- **Great Molasses Flood (1919)**: 21 deaths. — [Wikipedia](https://en.wikipedia.org/wiki/Great_Molasses_Flood)
- **Dancing Plague of 1518.** — [Wikipedia](https://en.wikipedia.org/wiki/Dancing_plague_of_1518)
- **Saturation diver with a severed lifeline** (Chris Lemons, 2012). — [Diver Explains, 2.2M views (YT)](https://www.youtube.com/results?search_query=what+if+your+lifeline+was+cut+deep+sea+diver)
- **Hurricane Hunters** (NOAA/USAF flights into the eye). — [NOAA Hurricane Hunters video, 708,163 views (YT)](https://www.youtube.com/results?search_query=what+if+you+were+a+hurricane+hunter)
- **Iceberg A23a**, the world's largest iceberg, broke apart in 2025. — [Down To Earth, 244,319 views (YT)](https://www.youtube.com/results?search_query=what+if+you+lived+on+iceberg+A23a)
- **Catatumbo lightning**: Guinness highest lightning concentration, about 232–250 flashes/km²/yr (NASA). — [NASA Earthdata](https://www.earthdata.nasa.gov/learn/sensing-our-planet/the-maracaibo-beacon); [Mental Floss](https://www.mentalfloss.com/science/weather/catatumbo-lightning-storm-facts)
- **Surtsey**: an island born in 1963; scientists only, and seeds are banned. A stray tomato plant was found in 1969. — [Surtsey Research Society](https://english.surtsey.is/fridun-surtseyjar/); [Atlas Obscura](https://atlasobscura.com/articles/surtsey-island-iceland-volcano-research)
- **Bar-tailed godwit**: 13,560 km nonstop from Alaska to Tasmania in 11 days, Oct 2022. — [Guinness World Records](https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird); [BirdLife Australia](https://birdlife.org.au/media/move-over-e7/)
- **1910 Halley's Comet panic**: cyanogen found in the tail, "comet pills" sold, and Earth crossed the tail on 18–19 May. — [Science History Institute](https://www.sciencehistory.org/stories/magazine/the-comet-panic-of-1910-revisited/); [Guinness: first anti-comet medication](https://www.guinnessworldrecords.com/world-records/113125-first-anti-comet-medication)
- **Carrington Event 1859**: telegraph operators unplugged their batteries and kept sending on auroral current. — [Wikipedia](https://www.wikipedia.org/wiki/Carrington_event); [History.com](https://www.history.com/articles/a-perfect-solar-superstorm-the-1859-carrington-event)
- **Khumbu Icefall Doctors**: an SPCC Sherpa team fixes ladders and ropes every season; 48 of ~340 Everest deaths happened in the Icefall. — [GearJunkie](https://gearjunkie.com/climbing/mount-everest-icefall-doctors-most-dangerous-job); [Explorersweb](https://explorersweb.com/everests-khumbu-icefall-is-now-open/)
- **Other candidates searched** (facts not separately sourced; they were eliminated on YouTube status or brand safety):
  - Zone Rouge (WWI no-go zone)
  - Klondike Gold Rush
  - Pony Express
  - Svalbard Seed Vault
  - Smokejumpers
  - Brooklyn Bridge caissons
  - Poon Lim (133 days on a raft)
  - Lightning struck 7 times (Roy Sullivan)
  - Emperor penguin dads
  - Chilean miners 2010
  - Thai cave 2018
  - Lascaux discovery 1940
  - Tanganyika laughter epidemic 1962
  - Wow! signal
  - Niihau
  - Lake Vostok
  - Lighthouse keeper (Flannan Isles)
  - Fire lookout
  - Terracotta Army
  - Dead Sea Scrolls

### Inferences
- The best premises share four traits:
  - one real place or event the viewer can picture in one image (whirlpool, wave, cave cloud, flying chair);
  - a clock that is literally in the record (3 hours, 3 minutes, 5 days, one race);
  - a true twist the audience won't guess;
  - a non-gory outcome (survival, or a twist that reframes the story).
- Real-person events (Serum Run, Larry Walters, 1904 marathon, Lituya Bay) fit the "original characters only" rule if the hero is "you" and the real people are background facts or end-card notes, not depicted characters.

### Gaps
- The Surtsey tomato story rests on a 2014 recollection quoted in secondary sources; the primary source was not retrieved.
- Togo's exact leg distance and the Lake Peigneur miner headcount (50 vs 55) vary by source and need checking before scripting.

---

## 2. YouTube check per candidate: same-premise videos, channels, views, ages, verdict

### Takeaway
- **The bad news:** a swarm of tiny, mostly AI-assisted what-if channels now covers almost every famous "weird history/place" topic within weeks. 19 of 33 candidates already have a second-person video.
- **The 10 survivors** have no second-person video from an established channel. Six are fully unmade (Lake Peigneur, Serum Run, Halley VI, Mount Washington, Movile Cave, Tower ravens). One more, the lawn-chair flight, has no what-if animation, only a 2019 Bright Side explainer (160K) and a 2015 Jon Bois episode. Three are lightly made by sub-500-view uploads (1904 marathon, Lituya Bay, Son Doong).

### Cited Findings
Search URLs follow `https://www.youtube.com/results?search_query=<query with + for spaces>`. Figures as of 2 Dec 2026.

**Survivors**

| Candidate | Queries run | Same-premise what-if/POV videos found | Verdict |
|---|---|---|---|
| Lake Peigneur | "what if you were at lake peigneur"; "what if a lake drained into a mine"; "what if you were in a mine when a lake fell in"; "lake peigneur disaster" | **None in second person.** Top results are documentaries: Dark Records 6,784,945 (4 yr); Scary Interesting 2,518,642 (1 yr); ankerssm 1,061,108 (9 yr); Plainly Difficult 459,941 (4 yr); plus small 2026 explainers (Grayfield 205, 3 wk; Talem 159, 2 mo; "True in Lines: What Happens When a Lake Drains Into a Mine?" 1 hr old, no count) | **Unmade** |
| Serum Run 1925 | "what if you drove the serum run to nome"; "what if you were a sled dog in 1925"; "what if you had to deliver medicine by dog sled" | **None in second person.** SciShow 718,028 (7 mo, 48 min); small third-person retellings (Hard Ages 47, Rule of Five 43, MindBustedX 59, "Small Acts" 26) | **Unmade** |
| 1904 Olympic marathon | "what if you ran the 1904 olympic marathon" (empty twice); "1904 olympic marathon animated"; "what if you ran the worst marathon in history" | "Had You Been There: What if You Ran the Deadliest Olympic Marathon Ever?" **449 views, 2 mo**; "Ned Through Time: Ned Ran the Craziest Olympic Marathon Ever (1904)" (3 wk, no count, 3rd person). Big non-what-if: BlueJay 2,503,008 (6 yr); Jon Bois 1,227,232 (10 yr); Great Big Story 1,191,267 (8 yr) | **Lightly made (small)** |
| Lituya Bay | "what if you were in the lituya bay tsunami"; "what if you surfed the biggest wave ever"; "what if you were on a boat in the biggest tsunami ever" | "Storm Theory: Could You Survive the 1958 Lituya Bay Megatsunami?" **8 views, 3 wk**; "The Gravity of If: What If Lituya Bay's 524-Metre Wave Hit a Town Today?" 12 views; Doctor Prowl "Surviving the Largest Tsunami EVER" 779 (4 mo). Adjacent: What If "What If You Tried to Surf a 100-Foot Tsunami?" 6,617,949 (7 yr; not Lituya, a different premise) | **Lightly made (small)** |
| Lawn-chair balloon flight | "what if you flew a lawn chair with balloons"; "lawn chair balloon flight what if" | **No what-if.** Jon Bois 763,976 (11 yr); BRIGHT SIDE "A Man Flew in a Chair Tied to 45 Balloons" 159,569 (7 yr, 3rd-person explainer); History Past Forward 5,750 | **Unmade** (as a second-person story) |
| Mount Washington | "what if you lived on mount washington observatory"; "what if you lived at the windiest place on earth"; "what if you were trapped on mount washington" | **None.** NEWS CENTER Maine 1,804,655 (2 yr); Scary Interesting 1,065,492 (1 yr); PBS Terra 214,864; Park Vibes 76,146 (4 days) | **Unmade** |
| Halley VI | "what if you lived on halley research station"; "what if your antarctic base was on a cracking ice shelf"; "what if you had to move an antarctic base" | **None** on the premise. Deconstructed 565,168 (1 yr); BBC Earth Science 12,465; "What If Milo: What If You Spent Winter in Antarctica?" 1 view (generic) | **Unmade** |
| Movile Cave | "what if you were trapped in movile cave"; "movile cave what if"; "what if you were trapped in a cave with poisonous air" | **None in second person.** Wild Anomaly "Why Movile Cave Kills You in One Afternoon" 29 (2 mo); Deep Earth Unsolved 1,618; Just About Earth 3,657 | **Unmade** |
| Son Doong | "what if you got lost in son doong cave" | "Alt You: What If you got LOST in the world's biggest cave?" **20 views, 1 mo**; "Jack & Dot: Lost Inside the World's Biggest Cave for 7 Days" 4; "Day Zero Stories: POV…" 2. Non-what-if: Ruhi Cenet 84,247,013 (1 yr); 60 Minutes 564,774 | **Lightly made (tiny)** |
| Tower ravens | "what if you were the ravenmaster"; "what if the ravens left the tower of london"; "what if you looked after the tower of london ravens" | **None.** QI 30,204 (2 yr); TheUntoldPast 22,291; AP 12,398; Macabre London 499 | **Unmade** |

**Eliminated (same-premise videos already exist)**

| Candidate | Evidence | Verdict |
|---|---|---|
| Kola borehole | What If 2,945,762 (6 yr); What If World 5,076 (3 mo); ifologist, The What If Channel, Unseen Extremes, "WHAT IF? 9.6" in the last 5 mo | Saturated |
| Lake Natron | Peekaboo Kidz 21,390,871; What If 13,661,880 + 460,445; Fuzzy & Nutz 276,054 | Saturated |
| Niagara Falls | What If 6,567,179; Peekaboo Kidz 7,667,299; Brainiac 46,736; Plummet Lab (5 days) | Saturated |
| Snake Island | What If 182,641 (4 yr); Uncovering 7,784; Wild Why 76 (4 days); Test Reality; Jando 4.4M survival | Saturated |
| Bouvet / most remote island | RealLifeLore 3,476,598 (5 yr) + reaction/re-uploads; ShadowLine2D 67 (6 days) | Saturated |
| Biosphere 2 | What If 318,847 (6 yr); Sticky Explainer, Traced Explains "POV", Orson Clips, Beyond the Scenario, all in the last 2 mo | Saturated |
| Greenland shark | Bound 1,944,995 (1 yr); If You, Otherwise Animal, If Machine (recent) | Saturated |
| Krakatoa / loudest sound | What If Land 26,975 (3 wk); Butterfly Clock (1 day); Aha Vault; plus 3 "loudest sound" what-ifs | Saturated |
| Meteorite | What If 100,222; BRIGHT SIDE 58,836; Professor how (7 days) | Saturated |
| Dancing Plague | 6+ second-person uploads in 2 months (Oops You're Here, Oddly Explained, Re:Live. 149, What If Max 101, etc.) | Saturated (swarm) |
| Point Nemo | 6 "What If You Were Stranded at Point Nemo" uploads in 2 months | Saturated (swarm) |
| Great Molasses Flood | Torn Pages, iffywhatlab, Theo's Theory 131, all 3 wk or less | Saturated (swarm) |
| Struck by lightning 7 times | whatify 1,981 (6 days) + 3 others this month | Saturated (swarm) |
| Klondike / Pony Express | Tiny Choices, One Ticket Back, Lost Chronicle, Time Ticket, WorldLens (3–30 days) | Saturated (swarm) |
| Smokejumper | 5× "Your Life as Every Rank of a Smokejumper" (700 max) | Lightly made, crowded format |
| Lighthouse keeper / Flannan | Oddly Explained, Enigmaut, Then What?, If Versse, Rules to Survive | Saturated (swarm) |
| Emperor penguin, Chilean miners, flooded/Thai cave, raft at sea (Poon Lim) | Multiple tiny second-person uploads in the last 2–4 weeks | Saturated (swarm) |
| Saturation diver | What If You Worked 48; Strangely Alive 17; POV Survive 4 | Lightly made |
| Seed Vault | Stick to Survive 4 (3 wk); crush-POV 8 | Lightly made |
| Hurricane Hunter | "WhatIf: What if you flew into the eye of a hurricane?" 33 (12 days); What If Pip 86 | Lightly made |
| Darvaza | Unveiled 46,388 (5 yr); Story Traveler 56 | Lightly made |
| Boiling River | Fazlay Explains 7; TheUnwritt 15; Beyond maps 224 | Lightly made |
| Lascaux | "The What If Lab: CAVE QUEST! Four Teens Discover the Lascaux Cave" (1 day) | Lightly made |
| Iceberg | Tavroli 6; Day Zero Stories 1 | Lightly made |
| Carrington | Many "What if it happened today" (LifesBiggestQuestions 10,420; How to Survive 500,061); the telegraph-operator POV angle is unmade | Topic made, angle unmade |
| Unmade but weaker (demand, fit or brand safety) | Surtsey (no what-if; top doc The Offmap 552); bar-tailed godwit (no what-if; top doc 193); Catatumbo (no direct what-if; What If "Lightning Storms Never Stopped" 269,002 is adjacent); Centralia (no what-if; The Map 9,046); 1910 comet panic (no what-if; top 337); Wow! signal (no what-if; Cool Worlds 1,633,520); Khumbu Icefall (no what-if; Scary Interesting 1,116,304); Zone Rouge (no what-if; Aeon 781,590); laughter epidemic (no what-if; Infographics Show 276,969) | Unmade |

### Inferences
- "Unmade" decays fast. Point Nemo, Molasses Flood, Dancing Plague and Pony Express each went from nothing to 3–6 tiny uploads inside about 30 days.
  - Re-run the same queries the day before upload.
  - Prefer premises whose framing is hard to copy: specific survival mechanics (steer into the wave; read the iced anemometer) rather than "What if you were in [famous event]".
- Tiny swarm uploads (<500 views) are not real competition for search or Browse. A well-packaged video can still own the premise. What matters is whether an established channel (What If, RealLifeLore, Bound, Peekaboo Kidz, BRIGHT SIDE) has a high-view version. None of the 10 survivors has one with the same premise.
- Brand safety drove a few cuts:
  - Zone Rouge: unexploded WWI shells and arsenic soil.
  - Laughter epidemic: real schoolgirls, mass psychogenic illness.
  - Niihau: a private Native Hawaiian community.
  - Icefall: frequent deaths.
  - Molasses Flood: 21 deaths.

### Gaps
- Results are the top 10 per query only. Deeper pages might hold more small uploads.
- Age of the "Ned Through Time" video is known (3 wk) but its view count was hidden.
- Watch pages are captcha-blocked, so exact upload dates and descriptions weren't checked.

---

## 3. Demand signal for the survivors

### Takeaway
Every survivor has proof that real viewers seek out the underlying phenomenon. Six have one or more documentaries/explainers at 700K+ views (Lake Peigneur, Son Doong, 1904 marathon, Mount Washington, Serum Run, lawn chair). Two sit in the 500K range or have mainstream news coverage (Halley VI, Lituya Bay). Two are weaker on YouTube but widely covered as "viral" science or legend stories (Movile Cave, Tower ravens). Reddit and search-volume evidence could not be collected.

### Cited Findings
- **Lake Peigneur**:
  - YouTube: Dark Records 6.78M, Scary Interesting 2.52M, ankerssm 1.06M, Plainly Difficult 460K, and new small explainers still being made in Nov 2026 (the topic is currently resurfacing). — [YT search](https://www.youtube.com/results?search_query=lake+peigneur+disaster)
  - Covered by Atlas Obscura, Gizmodo and Damn Interesting. — [Atlas Obscura](https://www.atlasobscura.com/places/lake-peigneur); [Gizmodo](https://gizmodo.com/how-a-14-inch-hole-created-a-1-300-foot-deep-saltwater-1586701787); [Damn Interesting](https://www.damninteresting.com/lake-peigneur-the-swirling-vortex-of-doom/)
- **Serum Run**:
  - YouTube: SciShow 718K (7 mo).
  - Centenary coverage in 2025 from Smithsonian and the Cleveland Museum of Natural History. — [YT search](https://www.youtube.com/results?search_query=what+if+you+drove+the+serum+run+to+nome); [Smithsonian](https://www.smithsonianmag.com/history/this-heroic-dog-raced-across-the-frozen-alaskan-wilderness-to-deliver-life-saving-medicine-but-his-contributions-were-long-overlooked-180985905/); [CMNH 2025](https://cmnh.org/learn/science-blog/2025/01/23/100-years-after-the-great-serum-run-baltos-legacy-endures)
  - A Disney feature film, *Togo* (2019), exists. — [Wikipedia: Togo (film)](https://en.wikipedia.org/wiki/Togo_(film))
- **1904 marathon**: BlueJay 2.50M, Jon Bois 1.23M, Great Big Story 1.19M, plus five new small explainers in the last month (rising interest). — [YT search](https://www.youtube.com/results?search_query=1904+olympic+marathon+animated). The IOC itself publishes the story. — [Olympics.com](https://www.olympics.com/ioc/news/the-strange-case-of-the-st-louis-1904-marathon)
- **Lituya Bay**:
  - YouTube: "Lituya Bay Simulation" 740K (17 yr). Adjacent: What If surf a 100-ft tsunami 6.62M; How to Survive tsunami 17.3M. — [YT search](https://www.youtube.com/results?search_query=what+if+you+were+in+the+lituya+bay+tsunami)
  - A 2025 landslide news peg revived coverage. — [Anchorage Daily News, Aug 2025](https://www.adn.com/alaska-news/science/2025/08/22/recent-landslide-in-southeast-recalls-the-giant-wave-of-lituya-bay-in-1958/)
- **Lawn-chair flight**: Jon Bois 764K, CBS 208K, BRIGHT SIDE 160K. A Guinness World Records feature ran in May 2025, and the chair is in the Smithsonian NASM collection. — [YT search](https://www.youtube.com/results?search_query=what+if+you+flew+a+lawn+chair+with+balloons); [Guinness](https://guinnessworldrecords.com/news/2025/5/lawnchair-larry-the-man-who-ascended-16000-ft-in-a-chair-tied-to-helium-balloons); [NASM](https://airandspace.si.edu/collection-objects/chair-lawn-larry-walters/nasm_A20181388000)
- **Mount Washington**: NEWS CENTER Maine 1.80M, Scary Interesting 1.07M, PBS Terra 215K, and Park Vibes 76K in 4 days (fresh momentum). The 90th "Big Wind Day" anniversary got coverage in 2024. — [YT search](https://www.youtube.com/results?search_query=what+if+you+lived+on+mount+washington+observatory); [Fox Weather](https://www.foxweather.com/extreme-weather/big-wind-day-mount-washington-231-mph-gust-anniversary-new-hampshire)
- **Halley VI**: Deconstructed 565K. BRIGHT SIDE "Antarctica Is Swallowing the South Pole Station" got 36K in 6 days (Antarctic-station topics are live). — [YT search](https://www.youtube.com/results?search_query=what+if+you+had+to+move+an+antarctic+base). Covered by NBC, Live Science, ESA and Dezeen. — [NBC News](https://www.nbcnews.com/mach/science/britain-s-halley-vi-research-station-closed-giant-ice-crack-n708256)
- **Movile Cave**: YouTube interest is small but steady (Just About Earth 3.66K, The Wild Unfolded 2.4K, Deep Earth Unsolved 1.6K, plus 5 new uploads in Nov 2026). Widely shared as a "sealed 5.5 million years" story by IFLScience, InsideHook and Discover Wildlife. — [YT search](https://www.youtube.com/results?search_query=movile+cave+what+if); [InsideHook](https://www.insidehook.com/article/science/new-animals-discovered-in-cave-sealed-off-for-5-5-million-years)
- **Son Doong**: Ruhi Cenet 84.2M (1 yr) and 60 Minutes 565K. This is the strongest raw demand of any survivor. — [YT search](https://www.youtube.com/results?search_query=what+if+you+got+lost+in+son+doong+cave)
- **Tower ravens**: QI 30K, TheUntoldPast 22K, AP 12K. The 2021 missing-raven story made NBC News. — [YT search](https://www.youtube.com/results?search_query=what+if+the+ravens+left+the+tower+of+london); [NBC News](https://nbcnews.com/news/world/queen-raven-leaves-tower-london-will-kingdom-crumble-n1254296)

### Inferences
- Big documentary views plus zero second-person versions is the clearest "unmade with demand" signal. Lake Peigneur, Mount Washington, the Serum Run and the 1904 marathon show it most cleanly.
- Son Doong has the biggest demand but is the easiest premise for the swarm to copy ("lost in the biggest cave"). Ship it early or give it a distinctive mechanic.

### Gaps
- **No Reddit evidence.** reddit.com is blocked in this session, and WebSearch did not index Reddit for these topics.
- **No search-volume numbers.** YouTube autocomplete is blocked; Google Trends and vidIQ are unavailable.
- Upload dates are YouTube's rounded ages, not exact dates.

---

## 4. Final ranking: originality × demand × fit (each 1–5)

### Takeaway
**Make Lake Peigneur first.** It is fully unmade in second person, has 6.8M/2.5M/1.1M-view documentaries proving demand, and has a built-in 3-hour clock and a no-deaths twist. The 1904 marathon and the Serum Run are close behind.

### Cited Findings (scores are judgement calls based on the evidence in sections 1–3)

| # | Premise (working title) | Orig. | Demand | Fit | Score | Status | Main evidence |
|---|---|---|---|---|---|---|---|
| 1 | What If You Were Underground When a Lake Fell In? (Lake Peigneur) | 5 | 5 | 5 | **125** | Unmade | Docs 6.78M / 2.52M / 1.06M; no deaths — [Wikipedia](https://en.wikipedia.org/wiki/Lake_Peigneur) |
| 2 | What If You Ran the Craziest Race in Olympic History? (1904 marathon) | 4 | 5 | 5 | **100** | Lightly made (449-view what-if) | BlueJay 2.50M, Jon Bois 1.23M, GBS 1.19M — [Smithsonian](https://www.smithsonianmag.com/history/how-the-1904-marathon-became-one-of-the-weirdest-olympic-events-of-all-time-14910747/) |
| 3 | What If YOU Had to Carry Medicine 674 Miles by Dog Sled? (Serum Run) | 5 | 4 | 5 | **100** | Unmade | SciShow 718K; Disney film — [Wikipedia](https://en.wikipedia.org/wiki/1925_serum_run_to_Nome) |
| 4 | What If You Were Anchored Where the Biggest Wave in History Hit? (Lituya Bay) | 4 | 4 | 5 | **80** | Lightly made (8-view what-if) | 740K sim; 6.6M adjacent — [UAF](https://www.gi.alaska.edu/alaska-science-forum/giant-waves-lituya-bay) |
| 5 | What If You Lived on the Mountain With the World's Worst Weather? (Mt Washington, 231 mph) | 5 | 4 | 4 | **80** | Unmade | 1.80M / 1.07M — [History.com](https://www.history.com/articles/strongest-wind-recorded-mount-washington) |
| 6 | What If You Tied 45 Balloons to a Lawn Chair? | 5 | 4 | 4 | **80** | Unmade | 764K / 208K / 160K; Guinness 2025 — [NASM](https://airandspace.si.edu/collection-objects/chair-lawn-larry-walters/nasm_A20181388000) |
| 7 | What If You Got Lost Inside the World's Biggest Cave? (Son Doong) | 3 | 5 | 5 | **75** | Lightly made (20-view what-if) | 84.2M doc — [Nat Geo](https://www.nationalgeographic.com/magazine/article/vietnam-cave) |
| 8 | What If Your Home Was on Ice That Was Cracking in Two? (Halley VI) | 5 | 3 | 5 | **75** | Unmade | 565K — [SCAR](https://scar.org/?p=3414) |
| 9 | What If You Fell Into a Cave Sealed for 5.5 Million Years? (Movile) | 5 | 3 | 5 | **75** | Unmade | 3.7K/2.4K/1.6K docs + viral science press — [Times Higher Ed](https://www.timeshighereducation.com/features/what-lies-beneath-the-movile-caves-dark-secrets/2003026.article) |
| 10 | What If You Were the Raven Keeper and One Raven Escaped? (Tower of London) | 5 | 2 | 5 | **50** | Unmade | QI 30K; NBC 2021 — [HRP](https://www.hrp.org.uk/tower-of-london/explore/the-ravens/) |

**Reserves** (unmade but weaker):
- Bar-tailed godwit, "What If You Flew 11 Days Without Landing?" (5×2×4). — [Guinness](https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird)
- Carrington telegraph-operator POV (4×4×4, but the topic is crowded with "today" versions). — [History.com](https://www.history.com/articles/a-perfect-solar-superstorm-the-1859-carrington-event)
- 1910 comet-pill panic (5×2×4). — [Science History Institute](https://www.sciencehistory.org/stories/magazine/the-comet-panic-of-1910-revisited/)
- Catatumbo lightning (4×3×3). — [NASA Earthdata](https://www.earthdata.nasa.gov/learn/sensing-our-planet/the-maracaibo-beacon)
- Surtsey (5×2×3). — [Surtsey Research Society](https://english.surtsey.is/fridun-surtseyjar/)

### Inferences
- **Tie-breaks.** Within the 80-point tier, Lituya Bay leads: it has the cleanest "3-minute clock + counter-intuitive survival" structure. The lawn chair comes last because of the copycat-safety risk. Within the 75 tier, Son Doong leads on demand but carries the highest risk of being copied first.
- **Suggested order for the next three episodes:** Lake Peigneur, then the Serum Run (evergreen, kid-friendly, dog-led), then the 1904 marathon (comedy change of pace).
  - Keep Lituya Bay and Mount Washington as "big nature" follow-ups.
  - Halley VI and Movile suit a science-heavy "places nobody may go" run.
- **Pre-upload check.** Re-run the exact queries in section 2 on upload day. If 3+ new second-person versions appear, switch to the next title or sharpen the angle (e.g. "steer INTO the wave" rather than "survive the biggest wave").

### Gaps
- The scores are qualitative. Without search-volume data, or CTR data from the channel's own Studio, "demand" rests on documentary view counts, which partly reflect those channels' sizes.
