# Most realistic free TTS / voice cloning for long-form comic narration (as of 23 Dec 2026)

Scope: an update to `/home/user/lm/reports/Best free narrator voice 2026.md` (late Nov 2026) and its notes. This file covers what is new or changed since then, re-checks the top picks, and refocuses on the user's new goal: the narration should sound as much like the user's own voice as possible (cloning their own voice is allowed).

Method and access notes:
- Hugging Face model cards, raw files and the HF API were reachable this session. That is new: the November research could not open huggingface.co. Licence and size claims below marked "HF card" or "HF LICENSE" were read directly.
- Blocked by the network allowlist (not retried by other routes): artificialanalysis.ai, fish.audio, openrouter.ai, local-ai-zone.github.io. The GitHub API refused repos not attached to this session (Seed-VC, RVC, Chatterbox licence lookups), and the Ming-3.0-tts HF card returned HTTP 401.
- Leaderboard Elo figures are therefore second-hand, from search snippets, and not read from the live board.
- I found no Reddit/r/LocalLLaMA material in search results.

---

## 1. Which open models top blind human-preference rankings now, and which are open-weight / commercially usable?

### Takeaway
The top open-weight model in blind tests is still Fish Audio Drama 3. Snippets put it at about 1279–1281 Elo on Artificial Analysis. It is a 36B mixture-of-experts model (3B active), so it needs a GPU. Its own LICENSE allows free commercial use only below a revenue threshold. The best fully permissive (MIT) entry on the boards is still Ming-3.0-tts. New since November:
- **ZONOS3-Mini** (Zyphra, Nov 2026): Apache-2.0, 800M total / ~100M active, has a CPU runtime. This is the most important new candidate for this machine.
- **ZONOS3-Small** (Zyphra, 22–23 Dec 2026): Apache-2.0, 61B MoE. Datacenter GPU only.
- **Caramel-2** (16 Dec 2026): Apache-2.0, 1.1B. Very human-sounding claims, but only two fixed voices and no cloning.

None of the new models has a published arena Elo that I could find.

### Cited Findings
**Leaderboards (second-hand, Dec 2026 snapshots):**
- An Artificial Analysis snapshot lists Fish Audio Drama 3 (Elo 1281) first among open weights, then Drama 3 Preview, Breeze TTS 2 and Ming-3.0-tts. Another AA-based page gives Drama 3 1279 and says AA lists 20 open-weight models. Breeze TTS 2 appears at 1215, 1229 and 1234 on different pages — [Artificial Analysis leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard) (search snippet; site blocked); [17nas board](https://17nas.com/tts-leaderboard.php?lang=en-US); [texttolab](https://texttolab.com/blog/open-source-text-to-speech)
- One page says the overall #1 on AA is Alibaba's **Qwen-Audio-3.1-TTS-Plus (1359 ±17)**, which is closed-weight. No source I found says it is open or free — [Artificial Analysis provider-voice](https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice) (search snippet)
- The same snippets say the best permissively licensed option on the board is Ming-3.0-tts (MIT), and that Breeze TTS 2's licence does not allow free commercial use — [pinggy](https://pinggy.io/blog/best_open_source_self_hosted_text_to_speech_models/); [getleadwave](https://getleadwave.io/blog/best-ai-voice-generators) (search snippets)
- In November, Ming-3.0-tts was #1 on the Controlled Voice (same-voice cloning) arena at 1,069, with Drama 3 Preview at 1,059. This is the board that measures cloning quality — [Artificial Analysis on X](https://x.com/ArtificialAnlys/status/2112389514404462613) (from the prior report; Oct–Nov 2026)
- The HF trending list for text-to-speech (read via the HF API on 23 Dec 2026) includes these new entries: naklecha/caramel-2 (created 16 Dec), neuphonic/neutts-mini-1 (15 Dec), gradium/phonon-13.3m-en and phonon-4.5m-en (14 Dec), Zyphra/ZONOS3-Mini (9 Nov), k2-fsa/OmniVoice (~2.97M downloads), fishaudio/drama-3 (~186k downloads) and openbmb/VoxCPM2 (~1.45M downloads) — [HF API, TTS trending](https://huggingface.co/models?pipeline_tag=text-to-speech&sort=trending)

**Fish Audio Drama 3 (re-verified):**
- `fishaudio/drama-3` is 36B parameters (3B active per token), BF16/F8. HF lists it as updated "1 day ago" (about 22 Dec 2026), and it has had ~186k downloads. An int4 variant `drama-3-int4` is listed at "7B" and was updated 14 Oct — [HF fishaudio org](https://huggingface.co/fishaudio)
- Controls: inline tags such as `[sighs]` and `[laughs]`, speaker tags for up to 16 speakers, and "natural-language control". The card says it is built for "multi-character scenes and long-form content", chunks long text automatically, and supports "editing as continuation" (previous takes are used as context). The example cloning reference is 3.9 s. Serving benchmarks were run on H200 GPUs (RTF 0.131 at concurrency 1), and no consumer VRAM figure is given — [HF card](https://huggingface.co/fishaudio/drama-3)
- Licence: the **Fish Audio Community License v1.0 (updated 13 Oct 2026)**. Research and non-commercial use is free. Section III(a) grants a "Community Commercial License" to licensees "whose Annual Revenue is less than the Revenue Threshold". Annual Revenue counts total gross revenue from all sources. You must notify business@fish.audio within 30 days of crossing the threshold. Hosted services need a separate licence. The terms forbid generating speech "that imitates the voice of an identifiable natural person without that person's prior consent" — [HF LICENSE](https://huggingface.co/fishaudio/drama-3/blob/main/LICENSE)
- The threshold amount is reported as **US$500k**, with a required "Built with Fish Audio" notice — [eesel](https://www.eesel.ai/blog/fish-audio-drama-3-review) (secondary; I did not extract the dollar figure from the LICENSE text)

**ZONOS3-Mini (new, Nov 2026):**
- Weights are Apache-2.0. The model is 800M total / ~100M active (MoE; HF metadata says 0.9B) and covers 43 languages. Reference clip: "5-10s" recommended, up to 60 s, or a 192-d speaker embedding. Controls: `speaking_rate`, `loudness`, `fmax` and `guidance_scale`. The intro claims control of "emotion, pace and delivery down to individual words", but the card specifies no emotion parameter. It runs in the browser via WebGPU, and a **C++/ggml server and CLI run on CPU**, CUDA, Metal and Vulkan. No MOS, Elo or CPU speed figures are given. Technical report published 12 Nov 2026 — [HF card](https://huggingface.co/Zyphra/ZONOS3-Mini)
- Secondary coverage gives 9 Nov 2026 as the release date and says the inference runtimes are MIT. One source says 21 languages, not 43 — [alphasignal](https://alphasignal.ai/news/zyphra-s-zonos3-mini-clones-voices-in-43-languages-directly-on-your-phone); [ai-tldr](https://ai-tldr.dev/models/zonos3-mini/)

**ZONOS3-Small (new, 22–23 Dec 2026):**
- Apache-2.0. 61B total / 3.9B active MoE, 44.1 kHz codec. It does TTS, ASR and audio understanding in one model. Cloning uses "one or several reference clips (up to 240 seconds total, with or without transcripts)". It also supports voice design from a text description and inline tags like `[seething and growling with rage]`, `[clears throat and pauses]`, 65 canonical non-speech events (`[Sigh]`, `[Gasp]`…) and timed `[pause:x]`. The recommended engine targets NVIDIA Hopper (sm_90a, q8 default; 2-GPU bf16). For laptops the card says to use ZONOS3-Mini. HF lastModified is 23 Dec 2026 — [HF card](https://huggingface.co/Zyphra/ZONOS3-Small); [HF API](https://huggingface.co/api/models/Zyphra/ZONOS3-Small); [hol.org](https://hol.org/blog/zyphra-zonos3-small)

**Caramel-2 (new, 16 Dec 2026):**
- Apache-2.0, 1.1B. "Free to use, including commercially." The authors claim "state-of-the-art at producing human-sounding audio": it can "laugh, hesitate and stutter". It has **two fixed English voices (female, male) and no cloning**, and has only been tested on Apple Silicon Macs (MLX); NVIDIA needs a port. Pause hints are `<p:200>/<p:500>/<p:900>`, but only 23 of 145 takes landed within 0.1 s of the requested pause. UTMOS is 3.74. On "long replies" it scored 8.5% WER. The authors advise one to three sentences per file because "long text causes more mistakes" — [HF card](https://huggingface.co/naklecha/caramel-2)

**Other new or rechecked entries:**
- **OmniVoice (k2-fsa):** 600+ languages, cloning plus voice design, RTF as low as 0.025. But "the pre-trained model is licensed under the CC-BY-NC" because of its Emilia training data, so it is **not usable for monetized YouTube** — [HF card](https://huggingface.co/k2-fsa/OmniVoice)
- **neutts-mini-1 (Neuphonic, 15 Dec 2026):** licence "other", gated. Terms not read — [HF API](https://huggingface.co/api/models/neuphonic/neutts-mini-1)
- **VoxCPM2:** Apache-2.0, last modified 9 Nov 2026 — [HF API](https://huggingface.co/api/models/openbmb/VoxCPM2)
- **Qwen3-TTS 1.7B Base:** Apache-2.0, weights last modified 23 Jan 2026. No newer open Qwen TTS weights found — [HF API](https://huggingface.co/api/models/Qwen/Qwen3-TTS-12Hz-1.7B-Base)
- **Chatterbox (Resemble):** the newest ResembleAI HF TTS repos are chatterbox-nano (Jul 2026) and chatterbox-flash (Jul 2026); main chatterbox was last modified Jun 2026 — [HF API](https://huggingface.co/api/models?author=ResembleAI&sort=lastModified). A search snippet claims "Chatterbox Turbo released December 22, 2026" on OpenRouter — [OpenRouter](https://openrouter.ai/resembleai/chatterbox-turbo) (blocked; probably a hosted-API listing date, not new weights; unverified). The prior report notes Resemble retired Chatterbox commercially in Aug 2026 — [Resemble](https://www.resemble.ai/chatterbox-turbo/?id=ChatterboxTurbo)

### Inferences
- For "sounds like a real human" among open models, the evidence order is still: Fish Drama 3 > Ming-3.0-tts ≈ Breeze TTS 2 (non-commercial) > Step-Audio-EditX / VoxCPM2 / Qwen3-TTS > small models. ZONOS3-Mini/Small and Caramel-2 are unranked, so their quality is unknown until we listen.
- For cloning the user's own voice, the most relevant board is Controlled Voice, where Ming-3.0-tts (MIT) led in Oct–Nov.
- ZONOS3-Small's long reference window (up to 240 s of the user's voice) and its breath and emotion tags fit this use case on paper. But it is a 61B model aimed at H100s, so it is out of reach for free hardware (q8 ≈ 61 GB of weights is my arithmetic, not a sourced figure).
- Drama 3's licence allows a small channel to monetize, provided total revenue stays under the threshold and the voice being cloned is the user's own (consent).

### Gaps
- The live Artificial Analysis open-weights board, the TTS Arena V2 standings, and the Controlled Voice board for Dec 2026 could not be read (host blocked).
- No Elo, MOS or human-preference data exists yet for ZONOS3-Mini, ZONOS3-Small or Caramel-2.
- The Ming-3.0-tts HF card returned 401, so its LICENSE file status could not be rechecked.
- I did not extract the dollar amount of Drama 3's Revenue Threshold from the LICENSE text.

---

## 2. Per-candidate practicalities: hardware, CPU speed for ~3,000 words, GPU needs, cloning clip length, controls, long-form artifacts

### Takeaway
On this 4-core / 15 GB / no-GPU box, only small models are realistic: ZONOS3-Mini (ggml CPU runtime, ~100M active), Qwen3-TTS (the current setup, ~40 s per sentence), Kokoro (no cloning) and Pocket-class models. Everything that leads the arenas (Drama 3, Ming MoE, ZONOS3-Small, Step-Audio-EditX, VoxCPM2) needs a GPU. Free Kaggle (about 30 GPU-h/week on T4/P100) or Colab free T4 sessions can run 1–4B models and Seed-VC. Whether Drama 3 fits a 16 GB T4 is unverified and unlikely at full size.

### Cited Findings
- **Free GPU:** Kaggle gives about **30 GPU hours/week** (some reports say 30–41; Kaggle's docs give no number), on a P100 or 2×T4, with sessions of about 9–12 h. The quota counts wall-clock time, so idle notebooks burn it. Colab free tier: Google "does not publish these limits"; users report a T4, ~12 h sessions and ~90 min idle disconnects — [gpuperhour](https://gpuperhour.com/blog/free-cloud-gpus-and-credits); [aicreditmart](https://aicreditmart.com/ai-credits-providers/kaggle-free-gpu-tpu-30-hours-week-access-guide-2026/); [Colab FAQ](https://research.google.com/colaboratory/faq.html)
- **Qwen3-TTS on this box:** about 40 s per sentence for 1.7B (coordinator's measurement). In earlier research, the 0.6B int8 model measured RTF ≈3.07 on a 4-vCPU/15 GB machine — [OCDevel](https://ocdevel.com/blog/20260711-quantized-cpu-tts)
- **ZONOS3-Mini:** CPU through C++/ggml. Clone from 5–10 s (up to 60 s). Pace control via `speaking_rate` — [HF card](https://huggingface.co/Zyphra/ZONOS3-Mini)
- **Fish Drama 3:** 36B/3B-active, with H200 serving benchmarks. Inline `[sighs]`/`[laughs]`, long-form chunking, ~4 s reference example — [HF card](https://huggingface.co/fishaudio/drama-3)
- **ZONOS3-Small:** Hopper GPU engine, cloning from up to 240 s, voice design, breath/emotion/pause tags — [HF card](https://huggingface.co/Zyphra/ZONOS3-Small)
- **Caramel-2:** runs on Apple Silicon at about real time with default settings, about 2× faster when streaming on an M3 Pro. Untested elsewhere — [HF card](https://huggingface.co/naklecha/caramel-2)
- **Cloning clip lengths (prior research, still current):** Qwen3-TTS ~3 s minimum. 10–15 s of clean, uncompressed audio with an exact transcript (ICL mode) is recommended — [OCDevel](https://ocdevel.com/blog/20260302-qwen-tts-voice-cloning); [Qwen3-TTS docs](https://mintlify.com/QwenLM/Qwen3-TTS/guides/voice-cloning). Models copy codec artifacts and room sound from the reference — [El Farssi](https://amineelfarssi.github.io/blog/voice-cloning-f5-tts-experiment/)

### Inferences
- Speed for ~3,000 words (~20–23 min of audio at 130–150 wpm):
  - Qwen3-TTS 1.7B: about 200 sentences × 40 s ≈ 2.2 h of CPU. Feasible, but the user rejected the sound.
  - ZONOS3-Mini: likely much faster with only ~100M active parameters, but this is unmeasured.
  - A 1–4B model on a free T4 would probably take minutes to tens of minutes (unmeasured).
- **Plan by hardware:**
  - This CPU box: ZONOS3-Mini clone test first.
  - Kaggle/Colab T4: Ming-3.0-tts 0.5B and 7.9B-A1.3B, VoxCPM2 (2B), Step-Audio-EditX AWQ-4bit, and Seed-VC fine-tuning.
  - Drama 3 int4 (listed at "7B"; storage likely ~18–20 GB for 36B params at 4 bits): may fit Kaggle's 2×T4 (32 GB) with multi-GPU loading. This is speculative; test before relying on it.
- The ZONOS3-Mini ggml runtime may need a GitHub build or binary. GitHub release binaries may be blocked here, but the HF weights download fine.

### Gaps
- No measured CPU RTF for ZONOS3-Mini, Ming-3.0-tts 0.5B or Caramel-2.
- No confirmed VRAM requirement for Drama 3 / drama-3-int4.
- The user's HP laptop GPU is unknown.

---

## 3. Long-form consistency (30 minutes, no voice drift)

### Takeaway
No open model is proven drift-free over 20–30 minutes. Independent studies show Qwen3-TTS and VoxCPM2 degrade on long inputs, and Chatterbox and VoxCPM2 were among the least consistent in a Turkish long-form study. Every model card, including the newest, recommends chunking (one to three sentences) with a single fixed reference. Drama 3 and ZONOS3-Small are designed for long-form and multi-take context, but there is no independent drift data for them.

### Cited Findings
- Qwen3-TTS and VoxCPM2 reach SOTA WER/SIM on short prompts but "significantly deteriorate when used with long-form prompts", which the authors attribute to attention misalignment. The proposed LACI fix narrows the gap but does not close it (preprint) — [Taming Long-form TTS](https://huggingface.co/papers/2609.16989.md)
- A Turkish long-form evaluation using drift slopes found Chatterbox and OmniVoice least stable, with VoxCPM2 also among the least consistent (Turkish, zero-shot; may not transfer to English) — [arXiv 2610.06057](https://arxiv.org/pdf/2610.06057)
- The Qwen3-TTS technical report claims it can synthesize "over 10 minutes of natural and fluent speech" (self-reported) — [arXiv 2601.15621](https://arxiv.org/pdf/2601.15621)
- Caramel-2 shows 8.5% WER on long replies versus lower WER on short ones, and the authors advise one to three sentences per file — [HF card](https://huggingface.co/naklecha/caramel-2)
- Drama 3 auto-chunks long text and offers "editing as continuation" using previous takes as context — [HF card](https://huggingface.co/fishaudio/drama-3)
- SwanBench-Speech is a long-form benchmark (1,101 samples), but no results were found for these models — [alphaxiv 2605.28618](https://www.alphaxiv.org/abs/2605.28618.md)

### Inferences
- In practice, consistency over 30 minutes comes from the pipeline more than the model: one fixed reference or clone prompt, chunks of one to three sentences, two or three takes per chunk with ASR-based rejection, and fixed seeds and settings.
- Running voice conversion (section 4) as a final pass over all chunks also flattens timbre drift, because every chunk is re-mapped to the same target voice.

### Gaps
- No English long-form drift benchmark covers Drama 3, Ming-3.0-tts, ZONOS3-Mini/Small or Caramel-2.

---

## 4. Speech-to-speech / voice conversion to make audio sound like the user's own voice

### Takeaway
The most realistic way to get "sounds like me" is a hybrid. Generate expressive speech with the best TTS available, or have the user read the script, then run **Seed-VC fine-tuned on the user's own recordings** (zero-shot from 1–30 s; fine-tuning needs only ~100 steps, about 2 minutes on a free T4). RVC (MIT code) is the older alternative and needs a trained model of the user's voice. Seed-VC's licence is reported as GPL-3.0, which governs redistributing the software, not the audio you produce. That is my inference, not legal advice.

### Cited Findings
- **Seed-VC:**
  - Zero-shot from "a reference speech of 1~30 seconds".
  - Fine-tuning needs at least one clean utterance per speaker (1–30 s files), and "more data generally performs better". The minimum of 100 steps takes about 2 min on a T4.
  - There is a real-time model (seed-uvit-tat-xlsr-tiny, ~300–430 ms latency) and an offline quality model (seed-uvit-whisper-small-wavenet). A V2 model handles voice and accent conversion, "best in suppressing source speaker traits".
  - "Strongly recommended to use a GPU" for real time; CPU is not stated.
  - The latest changelog entry is Mar 2025, so the project may be dormant; **flag as older than mid-2026**.
  — [Seed-VC README](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/README.md)
- Seed-VC licence: GPL-3.0 per a Gitee mirror and an HF weights mirror; an older HF README revision says MIT. Not verified upstream (GitHub API not enabled) — [Gitee mirror](https://gitee.com/LeeBaye/seed-vc); [HF mirror](https://huggingface.co/rtikw/Seed-VC); [HF README history](https://huggingface.co/Plachta/Seed-VC/blame/00edd3ad7e8397150c27e7c25f95047721b050d0/README.md)
- Seed-VC is on PyPI (`seed-vc`), so it can be installed here despite GitHub limits — [PyPI](https://pypi.org/project/seed-vc/)
- RVC software is MIT. Individual RVC voice models carry their own terms — [Wikipedia: RVC](https://en.wikipedia.org/wiki/Retrieval-based_Voice_Conversion); [example model licence](https://huggingface.co/FurnTheFurnace/rvc-v2-models/blob/main/LICENSE)
- Fish Drama 3's licence bans imitating an identifiable person without consent. Cloning your own voice is consent by definition — [HF LICENSE](https://huggingface.co/fishaudio/drama-3/blob/main/LICENSE)

### Inferences
- For the user's goal, the best-quality route is **the user reads the script themselves, then light cleanup**. That is 100% their voice with no AI artifacts. The next best is TTS followed by Seed-VC fine-tuned on 5–15 minutes of the user's clean speech, run on Kaggle or Colab.
- Voice conversion keeps the source's prosody. If Qwen's rhythm is what sounds robotic, VC alone won't fix it. The expressive source (Drama 3, Ming, ZONOS3, or a human read) matters most.
- An RVC model trained on the user's voice is an alternative to Seed-VC fine-tuning. Training would need a free GPU notebook, and I found no 2026 quality comparison.
- OpenVoice was not researched this round. Earlier sources suggest it is lower quality than Seed-VC.

### Gaps
- Seed-VC's upstream LICENSE and any 2026 activity are unverified.
- No 2026 blind comparison of Seed-VC vs RVC vs newer VC models was found.
- CPU speed for Seed-VC offline conversion is unknown.

---

## 5. Post-processing that makes TTS sound more human

### Takeaway
Nothing new was found beyond the November research.
- **Pauses:** vary them (~250–400 ms between sentences, 600–900 ms at paragraph breaks).
- **EQ and dynamics:** light subtractive EQ at 300–500 Hz, de-ess before gentle 2:1–4:1 compression, and faint room tone. Avoid hard gates.
- **Breaths and non-verbals:** use the model's own inline tags where they exist (Drama 3 `[sighs]`, ZONOS3-Small `[Sigh]`/`[clears throat and pauses]`, Caramel-2 hesitations) instead of splicing in breath samples.

### Cited Findings
- Inter-sentence 250–400 ms and paragraph 600–900 ms gaps — [voicebox #363](https://github.com/jamiepine/voicebox/issues/363); listen paragraph by paragraph, because sentence QA misses intonation drift — [Bland.ai](https://www.bland.ai/blog/how-to-make-text-to-speech-sound-more-natural)
- 300–500 Hz cut, light de-ess, then 2:1–4:1 compression — [Voice.ai](https://voice.ai/hub/tts/how-to-make-text-to-speech-sound-less-robotic/); [Slate Digital](https://slatedigital.com/how-to-build-the-perfect-vocal-chain-with-plugins/); avoid hard gates, which clip word endings — [Sonarworks](https://www.sonarworks.com/blog/learn/how-to-achieve-a-natural-sound-using-vocal-effects-plugins)
- Inline non-verbal and breath tags: [Drama 3 card](https://huggingface.co/fishaudio/drama-3); [ZONOS3-Small card](https://huggingface.co/Zyphra/ZONOS3-Small); [Caramel-2 card](https://huggingface.co/naklecha/caramel-2)
- Narration pace of ~130–150 wpm — [StudioBinder](https://www.studiobinder.com/blog/narration-in-documentary/)
- Caramel-2's measurement (23 of 145 pause tags within 0.1 s) shows model pause tags are only hints. Set exact pauses in the edit — [HF card](https://huggingface.co/naklecha/caramel-2)

### Inferences
- Pause and gap control belongs in assembly, where it is exact. Breaths are better generated in context by a tag-capable model than spliced in.

### Gaps
- No controlled study quantifies how much each post-processing step improves perceived realism.

---

## 6. Free hosted options, genuinely free for commercial use without a card

### Takeaway
Nothing new and verifiable was found. Last month's conclusions stand:
- **ElevenLabs, Hume, Murf, PlayHT, Fish Audio:** free plans ban commercial use.
- **Gemini 3.8 Flash TTS (AI Studio free tier):** free and card-free, but Google does not explicitly state commercial rights on the free tier. Its voice replication needs a 30 s sample plus a spoken consent recording, which works for the user's own voice. It is not offered in the EEA, UK or Switzerland.
- **Google Cloud Chirp 3 HD and Azure F0:** need a billing account, which **fails the no-card rule**.

### Cited Findings
- ElevenLabs free plan "does not include a commercial license" — [ElevenLabs](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
- Gemini terms: Google "won't claim ownership" of output; free-tier prompts may be used for training — [Gemini API terms](https://ai.google.dev/gemini-api/terms); 30 s sample plus consent recording, not available in EEA/UK/CH — [arwriterai](https://arwriterai.com/en/blog/gemini-3-8-flash-tts-voice-studio-2026/) (from the prior report, Nov 2026)
- Chirp 3 HD: 1M free characters a month, but requires a Cloud billing account — [Google Cloud pricing](https://cloud.google.com/text-to-speech/pricing?hl=en)
- The free Zyphra ZONOS3-Mini runs in the browser on the user's own GPU via WebGPU. This is local compute, not a hosted service, so its Apache-2.0 terms apply — [HF card](https://huggingface.co/Zyphra/ZONOS3-Mini)

### Inferences
- If the HP laptop has any WebGPU-capable GPU, ZONOS3-Mini in the browser may be the lowest-friction free, commercial-OK way to clone the user's own voice.
- Gemini is the only card-free hosted path that can clone the user's own voice, but its commercial status is ambiguous.

### Gaps
- I did not recheck the Gemini free-tier commercial clause, the 3.8 TTS arena rank, or any December changes to hosted free tiers.

---

## Ranked shortlist for "most realistic AND most like the user's voice" (synthesis for the report writer)

1. **The user records the narration in their own voice**, then cleans it up (EQ, de-ess, compression, room tone). This beats any TTS for realism and identity. Optionally use Seed-VC on any retakes or pickups.
2. **Fish Drama 3, cloned from the user's voice**, on Kaggle 2×T4 (int4) if it fits. This is the top open blind-test model. The licence allows commercial use under the revenue threshold with consent, and the clone is of the user's own voice. VRAM feasibility is unverified.
3. **Ming-3.0-tts** (MIT; led the cloning-focused Controlled Voice arena in Oct) on a free T4. The 0.5B model may also run on CPU.
4. **ZONOS3-Mini** (Apache-2.0, Nov 2026). It is the only new model with a CPU runtime and browser mode. Clone from 5–60 s of the user's voice. Quality is unranked, so test first because it is cheap.
5. **Any of the above + Seed-VC fine-tuned on the user's recordings** as a final pass. This brings timbre closer to the user's voice and reduces drift between chunks.
6. **Qwen3-TTS 1.7B** (current; rejected by the user) and VoxCPM2: both Apache, both show long-form degradation.

Excluded for licence reasons: OmniVoice (CC-BY-NC), Breeze TTS 2, Fish S2 Pro, Voxtral, Higgs V3, F5-TTS official weights, IndexTTS-2 (commercial use needs written authorization), XTTS v2 (Coqui non-commercial). Excluded for hardware: ZONOS3-Small (61B, Hopper GPUs). Caramel-2 is commercial-OK and sounds very human by its authors' account, but it cannot clone the user's voice (two fixed voices only, Mac-tested).
