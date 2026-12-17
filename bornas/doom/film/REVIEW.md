# Review: What if you were born as Doctor Doom? (5:34, 1920×1080, 30 fps)

## Creative calls
- One flat comic drawing per narration line (44 drawings, `../art/scenes.py` on `../art/kit.py`), each with a slow camera move; cuts land in the pause between lines.
- Chapter cards on black between chapters (age or place over a big title). An age/place tag stays in the corner, and name labels appear the first time each person shows up.
- Four map shots on a public-domain world map (BlankMap-World Equirectangular), with a red route that draws itself: Latveria (marked as fictional) → New York → Tibet → home.
- Big moments: a white flash and seeded shake on the explosion, a reveal pulling back from Doom's eyes, and a "DOCTOR DOOM" text beat.
- Sound: narrator B (an original designed voice, Qwen3-TTS) plus an original dark orchestral bed (`../music.py`, FluidSynth) at volume 0.14 with fades.
- I didn't build alternative storylines. The script was written first, from sources, and the film follows it.

## Measured vs looked at
- `check`: 0 errors. Warnings kept on purpose:
  - `timeline_track_too_dense`: each chapter is one file by design.
  - `duplicate_media_discovery_risk`: some drawings are reused with a different framing, on purpose.
- Word check (faster-whisper): every line matches the script. The only flags were digits, "Dr", the Reed/read homophone, and one line where the checker cut the audio short (I verified that line separately).
- Snapshot review sheets (beats, seams, phone width): looked at. Text is readable at phone width.
- Sound: measured only, not heard.

## Weakest shots
- The figures are busts (no legs or hands), so actions like the horse bolting, the climb and the firing squad are told by the voice more than shown.
- The mirror "monster" is only an angry, scarred reflection.
- With more time: hands and poses in the kit, and a few in-scene animations (snow falling, torches flickering).
