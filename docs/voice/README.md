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
