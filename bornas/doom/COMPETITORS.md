# Doctor Doom videos: competitors vs ours (v4)

Measured on the files the user sent. They were low-res downloads (144p–480p), so motion and cut rate were all measured at the same tiny 96×54 size. Art detail is judged from frames only. Rover's file is the first 15:05 of 23:56.

## Numbers

| | Born in Canon | Rover Explains | "Doom was your Dad" | Born in Fiction | **Ours v4** |
|---|---|---|---|---|---|
| Views | 526k / 2 wks | 3.2M / 1 mo | – | 38k / 1 mo | – |
| Length | 12:00 | 23:56 | 10:36 | 13:42 | **9:30** |
| Words | 1,869 | 2,894 (15 min) | 2,261 | 2,144 | **1,311** |
| Speaking rate, overall | 156 wpm | 192 wpm | 213 wpm | 156 wpm | **138 wpm** |
| Speaking rate, inside a line | 224 wpm | 254 wpm | 273 wpm | 216 wpm | **190 wpm** |
| Pauses over 1 s, per min | 2.8 | 0.3 | 0.1 | 2.6 | **3.9** |
| Cuts per min | 15.6 | 25.0 | 14.6 | 17.3 | **9.0** |
| Average shot length | 3.8 s | 2.4 s | 4.1 s | 3.5 s | **6.6 s** |
| Frozen frames (no motion) | 23% | 1% | 29% | 59% | 28% |
| Seconds with low motion | 19% | 1% | 21% | 56% | 41% |
| Median motion per frame | 1.61 | 2.98 | 1.22 | 0.42 | 1.01 |
| Loudness | −14.1 LUFS | −10.2 LUFS | −15.0 LUFS | −13.9 LUFS | −13.3 LUFS |
| Music and sound under the voice | −13 dB | −6 dB | −13 dB | −12 dB | −15 dB |

## The hook formula
Born in Canon and Born in Fiction open the same way. Born in Canon's video is the one at 526k.

> "If you were born as Doctor Doom, you'd **[shocking future fact]**. You'd **[shocking fact]**. One day you'd **[biggest fact]**.
> And the one life you'd die for? **[twist]**. But right now, you're a baby in Latveria."

That's three or four jaw-drop promises and a mystery question in 20 seconds, then the reset to the baby. Ours gives one line ("You became a king, a god, the ruler of the whole world") and then goes straight to the birth.

Rover opens with a mystery instead: "a god who could fix his face… so why does he keep the mask?" The video is the answer.

## Visual craft (from frames)
- **Born in Canon:**
  - Detailed, warmly lit illustration with rim light and fire glow.
  - Varied framing: close-ups, hands, over-the-shoulder, silhouettes, wide establishing shots.
  - Character design ages: a chibi baby becomes a realistic adult.
  - Name labels with arrows, chapter cards ("Prologue · Latveria").
  - A mid-video "Intermission: who's next?" card, and a theatre-curtain end card.
- **Rover:**
  - Polished, bright cutout style.
  - Busy sets with crowds and background characters.
  - Expressive faces, and something always moving.
  - The fastest cutting.
- **"Doom was your Dad":** 2.5D paper characters in 3D rooms, camera moves through space, depth of field, joke labels and speech bubbles.
- **Born in Fiction:** flat art close to our level. Lots of insert graphics (documents, maps, contracts, chalkboards), but mostly still frames. This is the 38k one.
- **Ours:**
  - Flat art.
  - Full-body figures, almost always centred and seen from the same distance.
  - Few close-ups or insert shots.
  - Long held shots with slow pans.

## Verdict
Against these videos, v4 rates about **7/10**, not 9. The 9 was measured against our own v3, not the market. The art and animation are mid-pack (better than Born in Fiction, below Born in Canon). What loses viewers is pace:
- our shots last about twice as long
- the voice is the slowest
- there are the most long pauses
- the script is the thinnest

## v5 priorities (biggest gain first)
1. **Cut faster: target 15+ cuts a minute.** Give each line two or three shots from the same drawing: a wide shot, a face close-up and an insert. Our vector art scales cleanly.
2. **Speak at a normal pace.** Drop the 3.1 words-a-second slow-down (stretching is also a quality risk). Shorten the pauses over 1 s.
3. **Use the hook formula** in the first 20 seconds.
4. **Write a denser, longer script:** about 1,900 words and 11–12 min, which also clears the 8-min mid-roll line.
5. **Add close-ups and inserts:** faces, hands, the mask, documents, newspaper.
6. **Add an "Intermission: who's next?" card** mid-video, and name labels with arrows.

## Shot-by-shot review (every shot, all four videos)

Method: every frame was decoded at full frame rate to find cuts and measure camera vs in-shot motion
(`shots.py`). One frame from the middle of each of the 1,055 shots was then viewed on contact sheets,
and 8-frame strips were checked across 33 key acting shots to see exactly what moves.

| | Shots | Avg shot | Shots with in-shot animation | Camera moving | Held, nothing moving |
|---|---|---|---|---|---|
| Born in Fiction | 257 | 3.2 s | 74% | 33% | 11% |
| Doom was your Dad | 233 | 2.7 s | 93% | 45% | 3% |
| Born in Canon | 141 | 5.1 s | 97% | 79% | 1% |
| Rover | 424 (first 15 min) | 2.1 s | 99% | 56% | 1% |
| Ours v4 | 103 | 5.5 s | 87% | 41% | 1% |

### What actually moves, per channel (from the 8-frame strips)

**Rover (3.2M views): real character acting, pose to pose.**
- Something on a face or hand changes every 0.3–0.5 s: brows drop from worried to angry, eyes dart sideways then back,
  blinks, a hand comes up to scratch the head, both hands slap the cheeks in shock, mouths open and close.
- Two characters in one shot act at the same time (one waves while the other laughs with eyes shut).
- Crowds cheer with arms up/down and open mouths.
- The mask-to-face reveal is a crossfade and then the bare face acts right away.
- Framing: about a third of shots are medium close-ups or closer. The pattern is wide → speaker close-up → reaction close-up, like a sitcom.
- Sets are reused a lot: throne room, lab, news stand, globe. Each set gets many angles, and only a few new backgrounds are drawn.
- Running visual gags: the globe orb in Doom's hand, the "1962/1984/1987" year sign on the news stand to show time passing,
  the TV news ("Heroes save the city" / "Hero of the hour"), the blueprint checklist screen.
- Lowercase hand-written name labels with a curved arrow ("victor", "the baron", "werner").
- Insert graphics: an equation sheet with red circles drawn on, a diploma stamped EXPELLED, a gravestone, a zoom to Latveria on the globe.

**Born in Canon (526k): cinema, not acting.**
- Faces are mostly still. Motion comes from expression swaps (baby Victor angry → surprised → angry), slight mouth movement,
  and a slow push-in on 79% of shots.
- FX carry the energy: crackling purple lightning in Cynthia's hands, a flickering beam between Doom and Strange,
  a glowing gauntlet with sparks, and a crossfade costume change into the white God Emperor robe.
- Cinematic framing:
  - extreme close-ups of hands (holding a candle, a metal finger pointing)
  - over-the-shoulder shots, silhouettes against moonlight, blurred foregrounds
  - head-and-shoulders portraits filling the frame
- Kinetic text on key lines only: serif caps "NOT YOURS." fades in, then a hard cut to a split frame with "REED'S." in red.
- Devices:
  - a cold-open flash-forward, then a VHS "◀◀ REW" rewind into the birth
  - a "Prologue / Latveria" title card with a tape look
  - a newspaper-clipping sticker pinned top-left as a running reminder ("Her soul belongs to Mephisto")
  - "Chapter VIII / Yes" cards
  - an intermission ticket card ("Who's next?") at about 4:36
  - a theatre-curtain end card
- Inserts: journal pages with sketches, a letter, a newspaper, a radio, polaroids, a map with a travel line.

**Doom was your Dad (2.0M on channel average): pop-in graphics every 1–2 s.**
- Characters are mostly still paper cut-outs in 3D rooms. The camera dollies and racks focus.
- The energy comes from things popping in: white caption labels ("VERY CAREFULLY", "TOO PROUD", "4 PAGES (for one word)"),
  speech bubbles, red stamps ("NOT HELPFUL", "AGREED: NEVER"), "AGE 3" chapter stickers, and a sepia flashback grade.
- A comment prompt mid-video: "Who should be my dad next? Most liked = next".

**Born in Fiction: callbacks and inserts.**
- Mostly static figures (59% of frames frozen). Motion is pop-ins: thought bubbles, a 1-star "Being born" review card, "GOOD CALL" stickers.
- Hand animation shows up on key props only, like hands lifting the glowing mask onto the hood.
- Its best device is the running callback:
  - the same equation page returns with a red circle on the "7"
  - a "REED WAS RIGHT" chalkboard tally goes up each time
  - Doom's résumé checklist grows (A COUNTRY → THE PLANET → REALITY → GOD → RULER OF HELL → GODFATHER)
  - the ending rewinds through film-strip frames back to the angry baby face it opened on
- Chapter cards: "Dr. Doom — THE MATH — Chapter I", in green.

**Ours (v4), the same strips:**
- Figures are small and centred in wide shots. Over 6–8 s the only changes are a blink, breathing and a slow push.
- No close-ups of faces or hands, no expression changes, no pop-in graphics, no running callbacks.
- We burn word-by-word captions on every line. **None of the four competitors do this**: they use text only for labels and the odd punchline.
  The captions make ours read as a Shorts edit and cover the lower third.

### The common rule
Across all four, something new reaches the eye every 1–2 seconds. It can be a cut, an expression change, a gesture,
a pop-in label, bubble or stamp, an FX burst, or a new insert. Ours averages one change every 5.5 s.

## v5 build plan (from this review)
1. **Faces that act.** Add brows, eye-direction and mouth layers to every face (angry/worried/shock/smile/talk), with
   keyed changes every 0.5–1.5 s on the main character, and reactions on everyone else in frame.
2. **Cut inside lines.** Keep each line's figures animating while the camera cuts between wide, face close-up, second character and an insert.
   That gives about 15–20 cuts a minute without redrawing scenes. At least a quarter of shots should be face close-ups.
3. **Pop-ins.** Hand-written name labels with curved arrows, stamps (EXPELLED, DENIED), small sticker captions on jokes,
   and age/place stickers.
4. **Running callbacks** that build the story:
   - Reed's math page with the red circle
   - a "Reed was right" tally
   - Doom's résumé checklist that grows
   - an ending that rewinds back to the opening shot
5. **FX:** magic crackle in hands, beams, glow, costume crossfades, and a mask-on reveal with hands.
6. **Devices:** cold open → "◀◀ REW" into the birth; a chapter-card style; an intermission "Who's next?" card around 5:00;
   a theatre end card.
7. **Captions:** drop the running word captions. Keep big kinetic text for the 6–10 strongest lines only.
8. **Script and voice:** the hook formula, about 1,900 words, no slow-down stretch, pauses capped at about 0.8 s (see above).
