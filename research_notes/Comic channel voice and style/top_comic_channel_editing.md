# How top comic-page explainer channels edit their videos (as of 23 Dec 2026)

**Method and access (read first)**
- Video metadata (descriptions, chapters, music credits, tags) for 22 recent Secret Wars/Battleworld comic videos was pulled in one vidIQ `get_videos_by_ids` call. Full transcripts were pulled for 3 videos: Comics Explained `hgJu_O7IJUI`, Variant `KcOu2_gyMcs` and Comicsology `RXGtAl3A1_U`. Top comments were pulled for 2 videos (Comic Book Theatre `GFX2ly8y-3k` and Comicsology `RXGtAl3A1_U`), plus one niche-wide vidIQ comment-insights "discover" run on "comic book explained" (254 channels in the cohort, 240 threads analysed, sampled). vidIQ credits spent: 35.
- **Not done, and why:**
  - **The videos were not watched frame by frame.** vidIQ `video_watch` costs 25 credits a call and needs the user's approval. As a subagent I couldn't get that approval, so camera moves, zoom amounts, easing and SFX frequency were **not observed directly** for any channel. Each of those sections says so.
  - **YouTube watch pages:** 7 of 8 redirected to `www.google.com` (the rate-limit "sorry" page), which the proxy blocks. I didn't try other routes.
  - **Blocked hosts** (not resolvable in this session): `www.upwork.com` (a comic-channel editor job ad), `www.youtubecreatorshub.com` (the Comics Explained interview), `youtube.fandom.com` (the Comicstorian wiki). Thumbnails (`i.ytimg.com`) were also blocked, per the brief.
- The one measured number for camera pacing comes from the coordinator: a Comics Explained page change about every 12.7 s (median), panels sliding in one by one, slow pans, a fast whip between pages, and a logo in the corner.

## How do top channels move the camera across comic pages (establishing shot, in-place zoom vs cut-out panels, parallax, speed/easing, motion blur)?

### Takeaway
No public source (interview, tutorial or creator post) documents the exact camera grammar of Comics Explained, Variant, Comicstorian and the others. The one measured data point is the coordinator's Comics Explained timing: about 12.7 s per page, panels sliding in one by one, slow pans, and whips between pages. Generic guidance agrees that the moves must be eased, never linear, and that the images must be larger than the output frame. "Real comic pages" channels use flat 2D moves. Parallax and 3D layer pop-outs belong to a separate, much costlier "motion comic" workflow.

### Cited Findings
- Comicstorian's format is narration over "edited still images taken from the original panels". The narrator paraphrases rather than reading the dialogue word for word, and the delivery has a dramatic "children's book reading" flair. These are secondary descriptions found by search, not first-hand. — [Whiteboard Journal](https://whiteboardjournal.com/blog/comicstorian/); [WatchMojo Top 10 comic channels](https://www.watchmojo.com/articles/top-10-youtube-comic-book-channels-topx-ep-15)
- Comics Explained's 2018 toolset, per the podcast show notes: a Canon 70D camera, **Screenflow** (Mac screen recording and editing), Adobe Audition for audio, and AudioBlocks (now Storyblocks) for royalty-free music. The channel then had about 1.5M subscribers. This could only be read as a search snippet because the host is blocked, and it is 8 years old. — [YouTube Creators Hub ep. 147](https://www.youtubecreatorshub.com/147-comic-books-and-committment-led-to-1-5-million-subscribers-with-rob-from-comics-explained/)
- World Of Comics, a small channel with 2.28K subs whose video got 419K views, credits "Comic pages and covers … read in the Marvel Comics app. Narration and edit are original commentary". So its source is screenshots from the reading app. — [vidIQ metadata, YouTube `Lmhtzuab5iE`](https://www.youtube.com/watch?v=Lmhtzuab5iE)
- Comic Book Theatre's description promises "cinematic music, immersive sound effects, and dramatic narration". A viewer praised that "the video editing is well done in how it presents scenes as they play-out with dramatic timing". — [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- An Adobe community thread on motion-comic pan and zoom: one user keyframed pan and zoom in Premiere, and wanted to put video inside individual panels in After Effects. No finished workflow is published. — [Adobe Community](https://community.adobe.com/t5/after-effects-discussions/how-to-create-motion-comic-effect-in-after-effects-premiere/m-p/14826583)
- Parallax in After Effects works by cutting layers apart, converting them to 3D, spacing them in z, and moving a camera (a One-Node camera is recommended). "Parallax animation relies on an adequate distance between the 3D layers in z space." — [Adobe: animate a picture](https://www.adobe.com/learn/after-effects/web/animate-picture)
- When moving stills, "it is important to have larger images than the frame size of your video". DaVinci Resolve (free) has Dynamic Zoom for start-to-end moves without keyframes, and handles footage up to UHD 3840×2160. — [MakeUseOf on Resolve Dynamic Zoom](https://www.makeuseof.com/how-to-use-dynamic-zoom-davinci-resolve/); [Larry Jordan, Resolve 20 keyframes](https://larryjordan.com/articles/add-and-modify-keyframes-in-davinci-resolve-20/)
- Easing is the main polish step. CapCut desktop has a keyframe graph to ease motion "so it doesn't stop abruptly". In Premiere, easing is set with Temporal Interpolation → Ease In/Out. — [CapCut desktop tutorial](https://www.capcut.com/resource/capcut-desktop-tutorial); [Rapidemo](https://getrapidemo.com/how-to/zoom-in-on-a-video)
- Ken Burns numbers: one author's medians from published slideshow recipes were **5 s per photo and an 8% zoom**. The longer an image stays on screen, the slower the zoom feels. Neither is a documentary standard. — [DaVinci Resolve Club](https://davinciresolveclub.com/davinci-resolve-ken-burns-effect/); [Animoto](https://animoto.com/blog/how-to-news/ken-burns-effect-zoom-video)

### Inferences
- Read 12.7 s per page with panels revealed one at a time against the 5 s / 8% slideshow median. Top comic channels hold each *panel* for roughly 3–5 s, with gentle continuous drift inside it. The page itself changes about every 13 s. The prototype's 9 s per page probably feels rushed against narration of about 180 wpm (see the intro section). Better to let page time follow the narration than to fix it.
- Flat 2D moves are the standard for page-screenshot channels. Parallax pop-outs need every panel cut into layers, which is impractical at the near-daily cadence of Comics Explained (about 30 uploads a month) and Variant (about 23 a month), per earlier notes. Use parallax only for 3–6 "hero" splash pages per video, as a premium touch.
- Motion blur on the whip between pages hides the cut. On slow drifts it is barely visible, so it is optional there.

### Gaps
- None of the named channels has published zoom percentages, easing curves, motion-blur settings, or a choice between in-place panel zooms and cut-out panels. The videos would have to be watched frame by frame (vidIQ `video_watch`, 25 credits each, needs user approval) to measure this.
- Whether Variant, Comicstorian, Comic Drake and Nerd All Stars use a full-page establishing shot first could not be confirmed.

## Transitions between pages and issues; title cards; how covers are shown

### Takeaway
Chapters are near-universal on the breakout channels: every 20 s to 2 min, used as named beats. Comicsology structures a whole 29-minute video as "Round 1…10", and each round ends on a spoken bridge into the next. Covers are clearly shown: World Of Comics credits "comic pages and covers", and a top Comicsology comment cites the Secret Wars #4 cover the video featured. No source confirmed the visual form of title cards.

### Cited Findings
- Committee Of Comics: 28 chapters in 36:04, about one every 1:17 (e.g. "0:00 The end of everything … 35:06 The whole story, simply"). — [YouTube `VO7E5kmD-oo`](https://www.youtube.com/watch?v=VO7E5kmD-oo)
- Superior (116 subs, 231K views): 42 chapters in 15:01, about one every 20 s, one per map location. — [YouTube `zAYnc8Fb09Q`](https://www.youtube.com/watch?v=zAYnc8Fb09Q)
- World Of Comics: 10 chapters in 11:13, including a flagged "How it ends (spoilers)" chapter at 10:08. — [YouTube `Lmhtzuab5iE`](https://www.youtube.com/watch?v=Lmhtzuab5iE)
- Tsaava: 8 chapters in 61:15, named by story arc ("The First Incursion … The Secret Wars"). — [YouTube `LeRNl2tFkSY`](https://www.youtube.com/watch?v=LeRNl2tFkSY)
- Comicsology's structure, in the narration: "10 rounds and a winner for each … Round one, why each Secret Wars exists … Round one goes to 2015. But the toy commercial still invented the idea the remake runs on… Round two, the premise." Each round ends with a verdict and a teaser sentence into the next. — [YouTube `RXGtAl3A1_U`](https://www.youtube.com/watch?v=RXGtAl3A1_U)
- Variant and Comics Explained put no chapters in their descriptions. Variant lists an "In this breakdown:" bullet outline instead. — [YouTube `_UYEcDn-mCU`](https://www.youtube.com/watch?v=_UYEcDn-mCU); [YouTube `hgJu_O7IJUI`](https://www.youtube.com/watch?v=hgJu_O7IJUI)
- A top comment on Comicsology (50 likes) names the Secret Wars #4 cover ("Hulk holding up a whole Mountain Range"), which the narration describes: "The cover tells you what's holding it up". — [YouTube `RXGtAl3A1_U`](https://www.youtube.com/watch?v=RXGtAl3A1_U)

### Inferences
- A 10/10 structure gives each chapter a short title card of 1–2 s (chapter name plus issue or cover), synced to the YouTube chapter timestamps. Spoken bridge lines then carry the viewer across the cut ("…and that man is the next round").
- Use a distinct, slower transition, such as a cover reveal or a push-in to the cover, for *issue/chapter* changes. That keeps the fast whip reserved for page-to-page cuts inside an issue, so viewers feel the hierarchy.

### Gaps
- The visual design of title cards (font, duration, animation) at any named channel was not observed.

## Music: type, loudness vs voice, mood changes, free libraries safe for monetization

### Takeaway
Music is standard: Variant's transcript shows music at the open, under the sponsor read and at the close. World Of Comics lists 9 tracks in 11 minutes, and Comic Book Theatre sells itself on "cinematic music". But several channels use paid Epidemic Sound or (riskily) game soundtracks. For a free and safe setup, use the YouTube Audio Library, whose tracks aren't claimed by Content ID, and mix music about 18–25 dB under the voice. YouTube normalises to about −14 LUFS.

### Cited Findings
- World Of Comics credits 9 Epidemic Sound tracks in an 11:13 video (e.g. "Expiation – Christoffer Moe Ditlevsen", "Blade of Light – Dian Shuai", "Last Journey Home – Edgar Hopp"). That works out to a new cue about every 75 s on average. The track names point to dark, cinematic, fantasy-adventure scoring. Epidemic Sound is a paid subscription. — [YouTube `Lmhtzuab5iE`](https://www.youtube.com/watch?v=Lmhtzuab5iE)
- Tsaava (581K views) uses 10 tracks from video-game soundtracks in a 61-minute video: Ace Attorney, Celeste, Sonic Adventure and Smash Bros. — [YouTube `LeRNl2tFkSY`](https://www.youtube.com/watch?v=LeRNl2tFkSY)
- Variant's transcript marks "[music]" at 0:03, again under the sponsor segment at about 6:42, and at the end (22:12). — [YouTube `KcOu2_gyMcs`](https://www.youtube.com/watch?v=KcOu2_gyMcs)
- Comics Explained used AudioBlocks for royalty-free music in 2018. — [YouTube Creators Hub ep. 147 (snippet only)](https://www.youtubecreatorshub.com/147-comic-books-and-committment-led-to-1-5-million-subscribers-with-rob-from-comics-explained/)
- A viewer on a comic-fight channel wrote: "I know how copyright issues work and how limited your options for music can be." Music licensing is a known limit in this niche. — [YouTube comment via vidIQ](https://www.youtube.com/watch?v=1-eMlaqig4k&lc=UgwhtcorrHTYPkl5hEZ4AaABAg)
- **YouTube Audio Library:** partner-program creators can monetize videos that use its music and SFX. Its tracks "won't be claimed by a rights holder through the Content ID system". Creative Commons tracks must be credited in the description; standard-licence tracks need no credit. "Only music and sound effects from the Audio Library are known to YouTube to be copyright-safe." — [YouTube Help](https://support.google.com/youtube/answer/3376882?hl=en)
- **Pixabay Music:** free for commercial use without credit, but some tracks are registered in Content ID, so legal use can still draw a claim. A claim is not a strike. Pixabay offers a downloadable licence certificate to dispute a claim, and you should save it the day you download the track. These are third-party summaries of Pixabay's FAQ. — [Mubert blog](https://mubert.com/blog/pixabay-music-licence-content-id-claims)
- **Mix levels.** There is no official YouTube number, and the sources conflict. Common advice puts music 18–24 dB under the voice while someone speaks (Overseer). Other figures: −18 to −25 dB (Vidpros); −18 to −22 dB (Storyblocks); 15–20 dB below the voice (a mastering blog). Another source says −30 to −35 dB during talking, citing W3C guidance on a ≥20 dB gap (Unanswered.io). Audacity's auto-duck default is about 12 dB (Mubert). YouTube normalises to −14 LUFS (Youlean). — [Overseer](https://www.overseeros.com/blog/background-music-volume-under-voiceover); [Vidpros](https://vidpros.com/fix-background-music-too-loud-video/); [Storyblocks](https://www.storyblocks.com/resources/tutorials/how-to-balance-audio-premiere-pro); [Mubert](https://mubert.com/blog/background-music-for-videos-podcasts-levels); [Youlean](https://youlean.co/?p=30813); [Unanswered.io](https://unanswered.io/guide/best-audio-levels-for-youtube-videos)

### Inferences
- The prototype has no music, and that is the single biggest gap against every benchmarked channel. Target spec: voice at about −14 to −16 LUFS integrated, music bed about 20 dB under the voice (around −34 to −36 LUFS) while narration runs. Let the music rise about 8–10 dB in narration gaps of 1 s or more and at chapter cards. Change the cue at each chapter or mood shift, roughly every 1–3 minutes (World Of Comics averages about 75 s per cue).
- Mood palette for a Marvel-event explainer: dark orchestral or hybrid trailer pads for doom and tragedy; pulsing low-string ostinatos for explanation; a lighter cue for comedic asides. Avoid game OSTs (Tsaava's approach) on a new channel, because Content ID can claim or demonetise.

### Gaps
- Exact music loudness at the named channels was not measured, which would need the audio.
- No primary Pixabay page was read. The claims summary is third-party, and one blog mentions a 20 Oct 2026 licence update I couldn't verify.

## Sound effects: whooshes, page turns, impacts — how often

### Takeaway
Comic Book Theatre markets "immersive sound effects", and a viewer singled out "the audio foley adds a lot to the presentation". The big explainer channels' transcripts show no SFX tags, but transcripts don't capture SFX. How often effects occur was not measurable.

### Cited Findings
- Comic Book Theatre: "brought to life with cinematic music, immersive sound effects, and dramatic narration". — [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- A viewer on the same video: "The audio foley adds a lot to the presentation, and the video editing is well done in how it presents scenes as they play-out with dramatic timing." — [YouTube comment](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- The YouTube Audio Library has a searchable "Sound effects" tab with category and duration filters, safe for monetized use. — [YouTube Help](https://support.google.com/youtube/answer/3376882?hl=en)

### Inferences
- A sensible spec: a soft whoosh on every page whip (about every 10–15 s, kept quiet, around −28 to −30 dB under the voice so it doesn't get tiring); a low impact or boom on splash pages and big reveals (a few per chapter); and a subtle paper or page-turn on issue changes. Avoid an SFX on every panel slide-in. Over a 20-minute video that adds up to about 100 whooshes, which only works if they are very soft and varied, using 4–6 alternates.

### Gaps
- SFX frequency at Comics Explained, Variant, Comicstorian and the other big channels was not observed. Measuring it would need `video_watch` or the audio files.

## On-screen text: name labels, issue numbers, captions, highlights/arrows, callouts

### Takeaway
No source documented on-screen text at the named channels. The text evidence is in descriptions and chapters. Variant and Superior credit the issue, writer and artist in the description. A viewer explicitly asked for creator credits during the video.

### Cited Findings
- Variant's descriptions carry a "Credits" block, e.g. "Secret Wars (2015) #1-9 — Writer: Jonathan Hickman. Artist: Esad Ribic. Colors: Ive Svorcina. Letters: Chris Eliopoulos." — [YouTube `_UYEcDn-mCU`](https://www.youtube.com/watch?v=_UYEcDn-mCU)
- Superior lists the "Selected comics" with issue numbers and creators. — [YouTube `zAYnc8Fb09Q`](https://www.youtube.com/watch?v=zAYnc8Fb09Q)
- A viewer comment (6 likes) on a comic-retelling channel asked for "a brief mention at the beginning or middle of a video highlighting the writer and artist, along with a few other series they've worked on". — [YouTube comment via vidIQ](https://www.youtube.com/watch?v=hVtuI61P3cY&lc=UgyhlVIQlmqgySG9NzF4AaABAg)
- A muted-viewing test is recommended for comic explainers: the video should still make sense from the panels alone with captions on. This is a vendor tutorial. — [Pexo](https://pexo.ai/tutorial/how-to-make-a-comic-explainer-video)

### Inferences
- A cheap step from 6.5 to 9 is a small lower-third issue tag on every new issue, e.g. "SECRET WARS #4 (2015) · Hickman / Ribić", shown 3–4 s. Add a character name label the first time each major character appears (2–3 s, with a small arrow or circle) and an occasional highlight ring on the exact panel detail being discussed. This also adds visible "transformation", which helps on reused content (below).
- Burned-in running captions are uncommon on long-form comic explainers; YouTube closed captions do that job. That is an inference from the format, not verified.

### Gaps
- Whether Comics Explained or Variant use name labels or callouts on screen was not observed.

## Intro hook (first 30 s), branding, outro/end screen, mid-roll positions

### Takeaway
There are two intro schools. The big established channels open conversationally and go straight to the point: Comics Explained's "Let's explain Battleworld…" and Variant's "What's good everybody" plus a spoiler warning. The breakout small channel (Comicsology, 1,665× outlier) opens with a scripted cold open: a paradox or contrast, a roadmap ("10 rounds and a winner for each"), a reason for the timing, and an open loop ("stay for the endings"). It ends by pointing at the end screen ("That's the video on screen now"). Narration pace runs about 155–200 wpm.

### Cited Findings
- **Comics Explained** (1.16M views): no cold open. "[0:00] Let's explain Battleworld in Marvel Comics so you guys have an idea of what to expect going into Avengers Secret Wars…" It is unscripted, with asides and laughter, and ends with "let me know if you guys want me to … I will catch you all later. Peace." In a sample, about 53 words in the first 16 s, roughly 200 wpm. There are no chapters and no outro beyond that. — [YouTube `hgJu_O7IJUI`](https://www.youtube.com/watch?v=hgJu_O7IJUI)
- **Variant** (587K views): "[0:03] [music] What's good everybody? Avengers: Doomsday has hit theaters…", then a spoiler disclaimer ("now is your time to bail"). It links a previous video at about 1:45 ("check out our breakdown … in this video right here"). The sponsor read runs about 5:54–7:13, roughly 26–32% in, and opens with "But before we move on". It ends with a comment prompt ("what domains … do you want to see … Let me know in the comments") and a tease of upcoming coverage. About 184 wpm in a sample. — [YouTube `KcOu2_gyMcs`](https://www.youtube.com/watch?v=KcOu2_gyMcs)
- **Comicsology** (460K views; vidIQ outlier score 10.7; a 16.3K-sub channel). The 0:00–1:24 cold open: "In 1984, a voice from nowhere told Marvel's heroes and villains to kill each other. In 2015, the whole Marvel multiverse died… Both stories are called Secret Wars… Most fans treat the 2015 version as a remake with better art. It isn't." A roadmap follows ("10 rounds and a winner for each"), then a timing hook (Doomsday on 18 December), then an open loop ("So stay for the endings because both comics end the same way"). The close is "That's the video on screen now." The opener is slow (about 127 wpm in the first 18 s), then about 155 wpm. — [YouTube `RXGtAl3A1_U`](https://www.youtube.com/watch?v=RXGtAl3A1_U)
- A Comicsology comment with 44 likes praised the opening: "Your opening line is the key point for me, same name and same Battleworld premise, but two very different stories." — [YouTube comment](https://www.youtube.com/watch?v=RXGtAl3A1_U&lc=Ugx68tHHI4iMh2cr4_V4AaABAg)
- On a Comic Book Theatre video, critics wrote "16 seconds in and I'm gone" and "Haha sounds like Chris from family guy doing every voice" (8 likes). The voice and the first seconds decide drop-off. — [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- **Mid-rolls:** available on monetized videos of 8 minutes or longer. "Ad slots placed at natural breakpoints, such as a pause in audio or transition in visual, are more likely to serve ads"; mid-sentence slots are less likely to serve. YouTube gives no spacing guidance. — [YouTube Help](https://support.google.com/youtube/answer/6175006?hl=en)
- **Branding:** Comics Explained's description is a fixed template (subscribe, Twitter, Patreon, Discord, four "Videos Everyone Loves" playlists, and a "What Is Comics Explained" line). Variant's template includes "Watch next" links and shop links. — [YouTube `lk8NcAQqRg8`](https://www.youtube.com/watch?v=lk8NcAQqRg8); [YouTube `KcOu2_gyMcs`](https://www.youtube.com/watch?v=KcOu2_gyMcs)

### Inferences
- A new channel with no audience loyalty should copy Comicsology's scripted cold open, not Comics Explained's chatty start. Established channels can open casually because subscribers already trust them. Suggested intro: 0–10 s, a paradox or shocking claim over the strongest splash page; 10–25 s, the roadmap; 25–35 s, "why now" plus an open loop; logo sting under 1 s or none.
- Mid-rolls in a 20–30-minute video: place manual slots at chapter cards (natural visual and audio breaks), about every 4–6 minutes. That interval is my inference, since YouTube gives none. Leave a 0.5–1 s narration pause at each slot.
- Outro: a spoken end-screen pointer over the last 15–20 s, matching Comicsology. Keep the logo in a corner at about 60–70% opacity throughout, as Comics Explained does.

### Gaps
- No public retention graphs for these channels were found. The intro lengths of Comicstorian, Comic Drake and Nerd All Stars weren't transcribed.

## How they make it: software, templates, workflow, team

### Takeaway
There's little published detail. Comics Explained's 2018 stack was Screenflow, Audition and AudioBlocks. Nerd All Stars credits a separate scriptwriter and editor. Tsaava hires a voiceover artist, and Comic Book Theatre has added voice actors. World Of Comics reads pages in the Marvel Comics app. All-free equivalents: DaVinci Resolve (free) or CapCut desktop for editing, Audacity for ducking, and the YouTube Audio Library for music and SFX.

### Cited Findings
- Comics Explained in 2018: Screenflow, Adobe Audition, AudioBlocks, Canon 70D. — [YouTube Creators Hub ep. 147 (snippet only)](https://www.youtubecreatorshub.com/147-comic-books-and-committment-led-to-1-5-million-subscribers-with-rob-from-comics-explained/)
- Nerd All Stars: "▶ Roteiro: @NerdAllStars ▶ Edição: @URBANO_XI @NerdAllStars", meaning script and editing are credited separately. — [YouTube `Bs7NngUxJ_A`](https://www.youtube.com/watch?v=Bs7NngUxJ_A)
- Tsaava: "The voiceover was provided by: x.com/@cilanva". — [YouTube `LeRNl2tFkSY`](https://www.youtube.com/watch?v=LeRNl2tFkSY)
- Comic Book Theatre: "A lot of work and additional voice actors are now on board" (owner reply). — [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- Comicstorian split into two channels "due to the algorithm not liking the amount of videos we make". After founder Ben Potter died (8 June 2024), the team continued the channel. — [Comicstorian on X](https://x.com/Comicstorian/status/1787656660720255337); [Documentary Tube](https://www.documentarytube.com/blog/ben-potter-comicstorian-youtube-star-dies-at-40-after-unfortunate-accident/)
- An Upwork posting sought an After Effects editor for a "YouTube Automation Channel [DC and Marvel Comics]" at $20–40/hr. Only the search snippet was readable because the host is blocked. — [Upwork](https://www.upwork.com/freelance-jobs/apply/Experienced-Video-Editor-for-YouTube-Automation-Channel-and-Marvel-Comics_~022033678380684120468/)

### Inferences
- Free pipeline that matches the format: crop panels (any image tool or scripted) → DaVinci Resolve free (Transform keyframes with ease in/out, Dynamic Zoom, Fusion for the blur-background plate) or a scripted renderer → Audacity or Resolve Fairlight for ducking and loudness → YouTube Audio Library for music and SFX. Parallax in Blender (free) is possible for hero pages only.

### Gaps
- No current (2025–26) workflow interview from Comics Explained, Variant (Tim Connolly) or the Comicstorian team was found. The one Comics Explained interview host was blocked.

## Fair use / reused-content practice that keeps monetization

### Takeaway
YouTube explicitly lists "content that exclusively features readings of other materials you did not originally create" and "image slideshows … with minimal or no narrative, commentary, or educational value" as not monetizable. Summary plus analysis, as Comics Explained, Variant and Comicsology do, is the safe lane. Verbatim line-by-line reading, as in Comic Book Theatre, is riskier. Templated, mass-produced-looking channels are now flagged as "inauthentic content".

### Cited Findings
- Reused content means repurposing content "without adding significant original commentary, substantive modifications, or educational or entertainment value." Allowed: "Edited footage from other creators where you add a storyline and commentary". Not allowed: "Content that exclusively features readings of other materials you did not originally create"; "Image slideshows, templated storylines, or scrolling text with minimal or no narrative, commentary, or educational value". From July 2025 the "repetitious content" policy is named "inauthentic content": "your channel shouldn't have content that appears to be produced using a template". The page's last dated update is 15 July 2025. — [YouTube Help 1311392](https://support.google.com/youtube/answer/1311392?hl=en)
- The policy applies to the whole channel: "monetization may be removed from your entire channel". YouTube says reaction, clip and commentary channels are not specifically targeted. — [vidIQ blog](https://vidiq.com/blog/post/youtube-reused-content-policy-guide/); [Search Engine Journal](https://www.searchenginejournal.com/youtube-clarifies-monetization-update-targeting-spam-not-reaction-channels/550123/)
- The leaders' narration is heavy on commentary and opinion. Comics Explained: "It's really kind of one of those stories that was initially criticized … It was pretty dope." Variant: "I'm not saying it was a good movie, I'm just saying it's an important one." Comicsology gives verdicts per round ("Round one goes to 2015"). — [YouTube `hgJu_O7IJUI`](https://www.youtube.com/watch?v=hgJu_O7IJUI); [YouTube `KcOu2_gyMcs`](https://www.youtube.com/watch?v=KcOu2_gyMcs); [YouTube `RXGtAl3A1_U`](https://www.youtube.com/watch?v=RXGtAl3A1_U)
- Keepin It Comic: "We usually only share what we deem as the most important parts of the story … Please refer to the actual issue or issues to find out everything that happens word for word." World Of Comics: "Narration and edit are original commentary." Variant links a store to buy the collected edition. — [YouTube `pqTyZ6Unj24`](https://www.youtube.com/watch?v=pqTyZ6Unj24); [YouTube `Lmhtzuab5iE`](https://www.youtube.com/watch?v=Lmhtzuab5iE); [YouTube `KcOu2_gyMcs`](https://www.youtube.com/watch?v=KcOu2_gyMcs)

### Inferences
- Rules for the new channel: paraphrase, never read balloons verbatim except for short quoted key lines. Add analysis or verdicts in every chapter. Show selected panels and pages, not every page of an issue. Add visible transformation (crops, moves, labels, callouts, the music mix). Credit the creators in the description. Don't let every video look identical from a template; vary the openers and title-card designs. This is not legal advice, and copyright is separate from YouTube's monetization policy.

### Gaps
- No public case of a comic-page channel being demonetized for reused content was found.

## What viewers praise or complain about (editing/narration)

### Takeaway
In this sample, viewers judge narration first: voice quality, character voices, pace. Then come the hook and the foley or dramatic timing. Niche-wide comment mining surfaced almost no comments about editing. Most comments discuss the comics themselves.

### Cited Findings
- Praise: "I started this video, and could not stop. Played it ALL the way thru in one sitting" (21 likes); "The audio foley adds a lot … the video editing is well done … dramatic timing" (10 likes); "yours is the best because you don't tell us what happened, you read it to us" (7 likes). — [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- Complaints: "sounds like Chris from family guy doing every voice. A tough listen" (8 likes); "Every big bad guy sounds pretty much the same … practicing some accents and different styles of delivery"; "this is likely going to be second-monitor or sleep-aid material … Vocally adding-in things like scene transitions … describing what's happening on the panel"; "This … Feels ai" and "ai work so hard". — [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- Comicsology: the hook was praised (44 likes); "I don't think you needed to score them against each other"; "great vid but the thumbnail is not it tho". — [YouTube `RXGtAl3A1_U`](https://www.youtube.com/watch?v=RXGtAl3A1_U)
- Niche-wide (vidIQ discover, 254 channels, 240 threads sampled): the top themes were requests to cover specific characters or series and complaints about modern comics writing. No editing-specific pain point surfaced. — vidIQ comment insights (job `job_c142709a…`), e.g. [comment](https://www.youtube.com/watch?v=UU2RLlCa1Ms&lc=Ugy79ES-0HalHLmaMW54AaABAg)

### Inferences
- Viewers forgive simple visuals but not a voice that sounds forced, monotone or "AI". Narration quality is a bigger lever than any camera move, which matters for the parallel voice research. Many viewers listen without watching, so narration should verbally signal scene changes ("Cut to Castle Doom…").

### Gaps
- Comments on Comics Explained and Variant videos about editing weren't pulled, to save budget.

## What separates a 10/10 edit from an average one (consolidated spec)

### Takeaway
Against every benchmark found, the prototype (6.5/10) lacks four things the leaders have: a music bed with cue changes, light SFX, structural signposting (chapters, title cards, issue tags) and a scripted cold open. Camera grammar (blurred-page background, panel slide-ins, whip between pages) already matches the Comics Explained pattern measured earlier. Its main fix is pacing: about 12–13 s per page tied to narration, not a fixed 9 s.

### Cited Findings
- Comics Explained pacing: about 12.7 s median per page, panels sliding in one by one, slow pans, a fast whip, a corner logo (the coordinator's earlier measurement).
- Music bed and SFX are standard on the cinematic channels (World Of Comics: 9 Epidemic tracks in 11 min; Comic Book Theatre: "cinematic music, immersive sound effects"). — [YouTube `Lmhtzuab5iE`](https://www.youtube.com/watch?v=Lmhtzuab5iE); [YouTube `GFX2ly8y-3k`](https://www.youtube.com/watch?v=GFX2ly8y-3k)
- Breakout small channels use dense chapters, every 20 s to 1:17. — [YouTube `zAYnc8Fb09Q`](https://www.youtube.com/watch?v=zAYnc8Fb09Q); [YouTube `VO7E5kmD-oo`](https://www.youtube.com/watch?v=VO7E5kmD-oo)
- Scripted cold open with roadmap and open loop on the biggest small-channel outlier. — [YouTube `RXGtAl3A1_U`](https://www.youtube.com/watch?v=RXGtAl3A1_U)
- Eased keyframes over linear ones; source images larger than the frame. — [CapCut](https://www.capcut.com/resource/capcut-desktop-tutorial); [MakeUseOf](https://www.makeuseof.com/how-to-use-dynamic-zoom-davinci-resolve/)

### Inferences (recommended spec; numbers marked "rec." are my recommendations, not observed values)
- **Pacing:** page on screen about 10–15 s (rec.; matches the 12.7 s CE median), driven by narration sentences. Panel reveals about 3–5 s each (rec.). Hold a splash page 5–8 s with a slow push-in.
- **Camera:** blurred and dimmed page background (blur about 20–30 px, brightness about 40–50%, rec.). Panel slides in over about 0.35–0.5 s with ease-out and a little overshoot or settle, then drifts about 3–8% in scale over the hold (rec., consistent with the 8% Ken Burns median). Pans on tall or wide panels at a constant eased speed. Whip between pages about 0.25–0.35 s with directional motion blur. Use a full-page establishing view (about 1.5–2 s) when a new *issue* starts, not on every page (rec.).
- **Music:** always on. About 20 dB under the voice during narration, rising in gaps and at chapter cards, with a cue change per chapter or mood (every 1–3 min). Sourced from the YouTube Audio Library (rec.).
- **SFX:** soft whoosh on page whips, an impact on splash pages and reveals, a page-turn or paper sound on issue changes. 4–6 variants per type, quiet (rec.).
- **Text and graphics:** chapter title card 1–2 s per chapter; issue lower-third (title #, year, writer/artist) 3–4 s at each new issue; first-appearance name labels; occasional highlight ring or arrow; corner logo at 60–70% opacity (rec.).
- **Structure:** scripted 30–35 s cold open (paradox → roadmap → why now → open loop). Chapters every 1–2 min with YouTube timestamps. Spoken bridges between chapters. Manual mid-rolls at chapter breaks with a 0.5–1 s pause. A spoken end-screen pointer over the last 15–20 s.
- **Narration:** about 155–185 wpm. Paraphrase plus opinion in every chapter, with no verbatim balloon reading. Natural, non-"AI" delivery, the most-cited viewer criterion.
- **Rating logic (my judgment):** prototype 6.5. Adding music with ducking and cue changes brings it to about 7.5. Light SFX: about 8. Chapter cards, issue tags and labels: about 8.5–9. A scripted cold open, pacing tied to narration and a natural voice: 9.5–10. Parallax on a few splash pages is a bonus, not a requirement.

### Gaps
- Every camera number above is a recommendation built from generic guidance and one measured CE median. Frame-level measurements of the named channels are still the missing piece. They need `vidiq_video_watch` (25 credits per video, with user approval) or downloading the videos, which wasn't attempted.
