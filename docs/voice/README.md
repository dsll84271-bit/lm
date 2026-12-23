# The Detective's voice

`detective_ref.wav` is the Fiction Files narrator. Every episode clones this exact clip with
Qwen3-TTS Base 1.7B (`whatif/tools/detective_vo.py`), so the voice stays the same across videos.

- **Current voice (v2, chosen 24 Nov 2026):** the "Welcome to the Fiction Files" take from Case File 001.
  Reference text: "Welcome to the Fiction Files. I'm your Detective. Every story is built on something real, and on this channel, we find it. Today's case file is… number one. The Reaping."
- **v1 (`detective_ref_v1.wav`):** No. 22 "Noir Detective", made with Qwen3-TTS VoiceDesign 1.7B from:
  "A deep, slightly gravelly male voice in his forties, like a seasoned detective narrating a noir film. Low pitch, slow and deliberate pace, calm but full of quiet intrigue, with dramatic pauses."

Qwen3-TTS is Apache 2.0, free for commercial use.

Lesson: when a paragraph repeats the reference clip's own words, the clone can drift to a different voice. Check every paragraph's pitch (median about the same as the reference) as well as its words.

# bella's voice candidates (15 Dec 2026)

`docs/voice/bella/` holds three original voices made with Qwen3-TTS VoiceDesign 1.7B, then cloned with Base 1.7B
(`whatif/tools/bella_voices.py`, run with `whatif/.venv-qwen`). Each `*_ref.wav` is the voice to clone; the reference text is
"Okay, so I have to tell you about this, because honestly? I still can't believe it. Like, who does that? Haha, no, seriously. Get comfy, because this one is wild."
- A_bestie: bright, animated, gossipy. Pitch moves a lot between paragraphs (229–314 Hz), so check for drift.
- B_chill: soft, slightly husky, cozy. Steady (200–213 Hz).
- C_drama: theatrical storyteller. Steady (296–314 Hz).

Round 2 (`whatif/tools/bella_voices2.py`): one sentence at a time, 0.42 s between sentences, 0.85 s between beats.
Target was the vidIQ clip the user liked (about 166 wpm, about 200 Hz, about 0.48 s pauses).
- E_calm: 169 wpm, 190 Hz, steady (182–203). Closest to the target.
- B_chill_slow: 166 wpm, 213 Hz, steady.
- D_low: 165 wpm, 219 Hz (came out less low than described).
Reference text for D and E (no "Haha"): "Okay, so I have to tell you about this, because honestly? I still can't believe it. Like, who does that? No, seriously. Get comfy, because this one is wild."

**Chosen (16 Dec 2026): `bella_E_natural`** = voice E (`E_calm_ref.wav`) made with `whatif/tools/bella_voices3.py`
(2–3 sentences per take, hand-set pauses per phrase with slight variation, two takes keeping the steadier one),
then `stories/tools/humanize.sh` (room tone, mic warmth). Do NOT run `stories/tools/repause.py` on it:
the user found the automatically reset pauses awful and preferred the original phrase pauses.

# Comic explainer narrator candidates (23 Dec 2026)

`docs/voice/comics/` holds three original voices made with Qwen3-TTS VoiceDesign 1.7B, then cloned with Base 1.7B
(`comics/tools/narrator_voices.py`). Reference text: "Alright, so this is one of the craziest comics Marvel ever made.
The whole multiverse is dying, and only one man has a plan. Let's get into it."
- N1_hype: young American, energetic comic YouTuber, 183 wpm.
- N2_epic: deep British documentary narrator, 151 wpm.
- N3_story: relaxed American storyteller, 154 wpm.
N0_current_sample is the prototype's narrator (`docs/voice/bornas/narrator.wav`) reading the same lines, for comparison.
