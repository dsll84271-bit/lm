# Review: What if you were born as Doctor Doom? v5 (10:25, 1920×1080, 30 fps)

Built from the shot-by-shot study of the four competitor videos (`COMPETITORS.md`).

## What changed, measured
| | v4 | v5 | Competitors (Fiction / Dad / Canon / Rover) |
|---|---|---|---|
| Average shot | 5.5 s | **2.9 s** | 3.2 / 2.7 / 5.1 / 2.1 s |
| Shots per minute | 11 | **21** | 19 / 22 / 12 / 29 |
| Narration | 1,297 words, slowed to fit | **1,532 words at 155 wpm**, no slow-down stretch | |
| Pauses written into the script | up to 1.2 s | **0.3–0.85 s** (longest measured gap 0.96 s) | |
| Burned-in captions | yes | **no** (none of the four use them; `doom.srt` goes to YouTube CC) | none |

## The new pieces
- **Hook:** the first 30 s now promise the whole life (robot army, war with the devil, god, ruler of the planet, the girl he gives it all up for), then a ◀◀ REW tape rewind to the baby in the wagon. The old flash-forward cold open is gone.
- **Faces that act:** every human character has seven expression layers (neutral, angry, worried, shock, smile, determined, sad) swapped pose to pose on the beat, pupils that dart and follow head turns, and blinks.
  - About 30 shots carry acted expressions. Examples: sad → angry on the vow, shock → sad at the portal, worried → sad at the window, Valeria shocked at the mask, Reed sad at the end.
- **Cuts inside lines:** long lines cut wide → close-up on the acting face → the other face (or a medium) → wide again. The framing comes from measured head and eye boxes in every drawing.
- **Running callback:** a "THINGS YOU'VE LOST" notebook slides in and a new line is written on with a pen sound at "mom", "That's two", "Your face" and "lost her twice". The ending brings it back and each item turns red as it is named.
- **Pop-ins:** handwritten name labels with drawn-on arrows (placed clear of other characters), an EXPELLED stamp, a FANTASTIC FOUR 37 / DOOM 0 scoreboard that counts up, and a "who should be born next?" ticket at the start of the Return chapter.
- **Kinetic words on the big lines,** timed to the spoken words: THE KING WILL PAY. / WORTH IT. / VALERIA. / TAKE GOOD CARE OF MY WORLD. (plus DOCTOR DOOM and YES. from v4).
- **New scenes:** Victor tinkering at four, the campfire with Valeria, the Doombot army, the Latveria "utopia" and the statue, the hospital, the save and the naming of baby Valeria, Doom as Iron Man and nobody trusting him.
- **New sounds** (synthesised, no samples): stamp thud, pop, marker scribble, tape rewind.

## Check
`hyperframes check`: 0 errors.
- The runtime warnings are the forge sequence's tween overlaps, unchanged since v4.
- Layout flags one kinetic line crossing drawing strokes behind it; the text is outlined and reads.

## Honest rating: 8/10 against those four channels (v4 was about 7)
- **Now level with them:** pacing and cut rate, the hook, running callbacks and pop-ins, name labels, on-the-beat expressions.
- **Still behind them,** which keeps it off 9:
  - The characters are still puppet rigs with fixed mouths: no lip movement, no squash and stretch. Rover's figures change pose every 0.3–0.5 s; ours act on the key beats only.
  - The art is clean but flatter than Canon's lighting and FX.
  - The voice is still a synthetic narrator.

# Review: What if you were born as Doctor Doom? v4 (9:30, 1920×1080, 30 fps)

## The fizz: what it was and what changed
Found by measurement, not by ear:
- **Fire bed (every torch, forge and Hell scene):** the old crackle was about 70 high-passed pops a second at +8 dB, which reads as frying or fizzing.
  - Now a low, breathing roar with about 2.5 soft wood knocks a second.
  - Energy above 3 kHz in fire scenes went from about −27 dB to −71 dB.
- **Snow wind:** the hissy 1.2–2.6 kHz band is gone. Above 3 kHz it went from −33 dB to −68 dB.
- **Steam hiss on the mask:** now a band-limited breathy rush with rounded sizzles. It was white noise above 3 kHz.
- **Magic shimmer:** the 14 high sines with clicky onsets, at +8 dB, are now softer bell partials that bloom in, at +4 dB.
- **Narration:**
  - every chapter is de-essed (s-sound peaks about 7 dB lower)
  - a 2 dB high shelf cut above 6.5 kHz
  - resampled 24 → 48 kHz with soxr
  - the noisiest take ("They trick you. They beat you…", 3.5 standard deviations above the median) was re-voiced and checked with whisper
- **Checked and cleared:**
  - the rubberband slow-downs add no measurable noise
  - the room-tone bed is low-passed at 3 kHz
  - the score has no high-frequency content

## Acting
- **Key beats are keyframed to the narration:**
  - the vow fist on "The king will pay"
  - the king's point on "orders your father's death"
  - Valeria's hands to her face on "horrified"
  - "Doctor Doom" arms thrown up
  - "You throw him out"
  - Doom's slow reach to Valeria
  - the arms opening for the deal and the promise
  - the heads bowing at Reed
  - Boris offering the coat
  - the father's promise and Victor's nod
  - Strange recoiling
- **Props move too:** the robot army stomps out of step, Mom's spirit floats, the yeti breathes, Mephisto and the demon loom.

## Measured
- `check`: 0 errors.
- Acted beats were snapshot-checked.

---

# Review: What if you were born as Doctor Doom? v3 (9:31, 1920×1080, 30 fps)

## What changed from v2 (9:28, rated 8/10)
- **Characters are rigged puppets.** Every figure is drawn with jointed shoulders, elbows, hips, knees, head and waist (`art/kit.py`). Faces have shaded skin, brows and eyes that blink. Doom's mask has a brow ridge, nose plate, seams, grille, rivets and scratches. The cloak has folds, and the pauldrons are built from plates. 147 rigged figures across 78 drawings.
- **Every figure moves** (`film/life.py`). They breathe, glance and blink. Walkers and runners use a real stride cycle and move across the frame. Cast, raise, point, fist, climb, reach and hammer poses each have their own motion loop. Doom's eye glow and hand magic pulse.
- **Custom motion on key beats:** the blast throws Victor back and spins him; Sue drifts inside her bubble; Victor recoils from the portal; Boris, Doom and Victor step toward the person they're talking to.
- **Chapter 07 (The Mask)** is the forge sequence from the approved sample:
  - the hammer is solved to land exactly on the glowing slab
  - the monk lifts the mask from the coals with tongs
  - the mask cools with steam
  - a detailed Doom bust whose eyes light up
- **Backgrounds:**
  - mountains with shadow faces, ridge lines and haze
  - hills with grass tufts; two-tone pines
  - wagons with planks and glowing windows
  - houses, castles with stone courses and lit windows, the city, the temple and the ground
  - film grain, a key light and a floor shadow on every shot

## Measured vs looked at
- `check`: 0 errors. Warnings kept:
  - rounding-level tween overlaps from the joint loops
  - dense tracks and large files (one file per chapter)
- All 78 drawings were viewed on contact sheets.
- The new motion beats were snapshot-checked. The portal recoil went off-frame, so I reduced it.
- After the render, 24 frames across the film were viewed.
- Loudness: −13.1 LUFS integrated, −1.0 dBTP peak.

## Weakest spots
- The motion is procedural loops, not keyframed acting. Outside the forge sequence and a few key beats, figures sway, blink and walk but don't act out the lines.
- Some scenes are still static props with no figures: the ghost, the robot army and the rocket.
- Voice and sound effects are unchanged from v2.

---

# Review: What if you were born as Doctor Doom? v2 (9:28, 1920×1080, 30 fps)

## What changed from v1 (5:34)
- **Length:** four new chapters, all sourced: The Fantastic Four (FF #5), Your Mother (Triumph and Torment, 1989), God Emperor (Secret Wars, 2015), Emperor Doom (One World Under Doom, 2025). The ending was rewritten around the coat callback. The film is now over 8 minutes, so mid-roll ads are allowed.
- **Cold open:** a 6-second flash-forward. The ending's line "You became a king. A god. The ruler of the whole world." plays over the throne, then Battleworld, then the globe, before the film cuts to the wagon.
- **Characters:** full bodies with 15 poses (run, aim, cast, climb, hammer…). 78 drawings, about 40 of them new. The action scenes are now shown, not only told.
- **Life in shots:** every drawing has a background layer and a character layer. The characters move about 45% more than the world behind them, scaled from the feet so they stay planted. There is falling snow, rising embers, twinkling magic and a seeded firelight flicker.
- **Captions:** big words, two to five per group and split at phrase breaks, with the spoken word highlighted in yellow. Timing comes from whisper word timestamps matched to the script text. Captions are hidden behind title cards. Name labels moved to the top.
- **Sound:** 80 sound-effect cues synthesized from scratch (`sfx.py`):
  - hits: explosion, firing-squad volley, forge clangs, hot-mask hiss, magic shimmer, demon rumble, heartbeat, braam hits, whooshes on cards and map routes
  - beds: wind, fire crackle, low drone
- **Music:** one through-composed score (`../music.py`) that follows the story and never loops: epic for the cold open, then warm, mystery, rise, dark, epic and elegy.
- **Voice pacing:** lines faster than 3.1 words a second are slowed with the pitch kept (rubberband). 11 rushed v1 lines were re-taken, and three dramatic pauses were lengthened.

## Measured vs looked at
- `check`: 0 errors. Warnings kept on purpose:
  - `timeline_track_too_dense`, `composition_file_too_large`: one file per chapter.
  - `duplicate_media_discovery_risk`: some drawings are reused with a different framing.
- `check` caught a real bug: the cold-open voice clip was silent (wrong ffmpeg seek order). It's fixed, and the re-transcribed clip matches the line.
- Word check: every segment matches, apart from digits, "Dr" and the Reed/read homophone.
  - In chapter 7, "mask" was heard as "mass". I re-took the line ("When the mask finally comes out…") and it now matches 100%.
  - Chapter 12 may say "you promised" rather than "you promise". I kept it, because the meaning is the same.
- Snapshot sheets were viewed: the cold open, every new chapter, the caption groups and the end card.
- A 10 s test render of the snow sequence was checked frame by frame for parallax, snow and caption sync.
- **Sound is measured, not heard:**
  - narration RMS is about −15 dBFS
  - wind is about 18 dB under the voice; the drone is about 18 dB under
  - hits peak 4–8 dB under the voice peaks
  - score sections run from −25 to −17 dBFS before the 0.14 mix volume

## Weakest spots
- The drawings are still simple flat art: faces are a few lines, and the Battleworld planet is blocks.
- The sound effects are synthetic: good for impacts and beds, thinner than library foley.
- The narrator is still an AI voice. Pacing is better, but long lines can sound even.
