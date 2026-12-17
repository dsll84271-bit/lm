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
