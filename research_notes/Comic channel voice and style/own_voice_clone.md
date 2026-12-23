# Getting narration that sounds like the creator's own voice (free tools only, as of 23 Dec 2026)

Network note: these hosts could not be reached from this session and were skipped: arxiv.org (so papers were read through GitHub and Hugging Face cards or search snippets), terryl.in (an 11-model listening comparison), pinggy.io (a 2026 TTS roundup), podcast.adobe.com, revid.ai and scalelab.com. Claims that come only from search-result snippets of those pages are marked "(snippet only)".

## Q1. Zero-shot cloning vs fine-tuning: which free, commercially usable open models sound most like a specific person, and how much audio does each need?

### Takeaway
Among models whose licences allow monetized use, **VoxCPM2 (Apache-2.0, released Apr 2026)** has the highest published speaker similarity: 75.3 SIM on Seed-TTS-eval English, against 71.7 for Qwen3-TTS 1.7B, 70.6 for IndexTTS2 and about 72 for CosyVoice3, using the same protocol. It is also the only one whose authors say it fine-tunes from **5–10 minutes** of audio. For the closest likeness, fine-tune on 10–30 minutes of the creator's own clean narration; zero-shot from 10–20 s is a fallback. Several popular models are **non-commercial** and should be excluded: F5-TTS weights, XTTS-v2, Fish Audio S2 Pro / OpenAudio, and Voxtral TTS weights.

### Cited Findings
**Speaker similarity, same protocol (Seed-TTS-eval SIM, higher is better; table from the VoxCPM repo):**
- test-EN SIM: VoxCPM2 (2B) **75.3**; LongCat-Audio-DiT (3.5B) 78.6; MegaTTS3 77.1; Seed-TTS (closed) 76.2; MOS-TTS 73.4; VoxCPM-0.5B 72.9; CosyVoice3-1.5B 72.0; CosyVoice3-0.5B 71.8; Qwen3-TTS 1.7B 71.7; MaskGCT 71.7; IndexTTS2 70.6; VibeVoice 1.5B 68.9; HiggsAudio-v2 67.7; F5-TTS 67.0; FireRedTTS-2 66.5; OpenAudio-s1-mini 55.0; SparkTTS 57.3. Fish Audio S2 has no SIM listed. The human ground-truth baseline on test-EN is 73.4 per the CosyVoice3 card — [VoxCPM GitHub](https://github.com/OpenBMB/VoxCPM); [Fun-CosyVoice3 card](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512)
- test-ZH SIM: VoxCPM2 79.5, CosyVoice3 78.0–78.1, Qwen3-TTS 77.0, IndexTTS2 76.5 — [VoxCPM GitHub](https://github.com/OpenBMB/VoxCPM)
- Qwen3-TTS's own card reports a higher English SIM (0.775 for 1.7B-Base, against MiniMax 0.756 and ElevenLabs 0.613) on its multilingual test set. That is a different protocol from the table above, so the two figures cannot be compared directly — [Qwen3-TTS-12Hz-1.7B-Base card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base)
- The GLM-TTS report warns that SIM depends on which embedding model computes it (for example, a fine-tuned WavLM-large), so scores are only comparable within one protocol — [GLM-TTS report (search snippet)](https://arxiv.org/pdf/2512.14291)
- Listening comparisons (snippets only, pages blocked): a single-author test of 11 open models found VoxCPM2 and IndexTTS-2.5 tied for the highest similarity, followed closely by CosyVoice 3, OmniVoice and GLM-TTS, and said the gaps were small enough to test on your own recording — [terryl.in (snippet only)](https://terryl.in/en/blog/open-source-tts-voice-cloning). One roundup puts Voxtral TTS top among open weights on a "Controlled Voice Arena" (1,010) ahead of Breeze TTS 2 (1,002, non-commercial) and Fish S2 Pro (1,000) — [pinggy.io (snippet only)](https://pinggy.io/blog/best_open_source_self_hosted_text_to_speech_models/)
- VIPBench (arXiv 2611.05638), a "human-aligned benchmark for voice identity perception," exists, but its results could not be read: arXiv is blocked and the HF papers page returned 404 — [arXiv listing](https://arxiv.org/pdf/2611.05638)

**Licences and audio requirements per model:**
- **VoxCPM2** (OpenBMB): Apache-2.0, "free for commercial use." 2B parameters, ~8 GB VRAM, 48 kHz output (accepts 16 kHz reference audio). RTF ~0.30 on an RTX 4090. "Ultimate Cloning" mode takes the reference clip plus its exact transcript, with the same clip passed as both reference and prompt for the highest similarity. LoRA (recommended) or full fine-tuning "with as little as 5–10 minutes of audio." A CPU device flag exists, and llama.cpp-omni has GGUF CPU support, but no CPU speed is published. The card forbids impersonation, fraud and disinformation — [HF card](https://huggingface.co/openbmb/VoxCPM2); [GitHub](https://github.com/OpenBMB/VoxCPM); release dated 2026.04 per [PyPI](https://pypi.org/project/voxcpm)
- **Qwen3-TTS 1.7B/0.6B Base** (released 22 Jan 2026): Apache-2.0. "3-second rapid voice clone." `ref_text` (the transcript) is required unless `x_vector_only_mode=True`, which "may reduce quality" — [HF card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base); [GitHub](https://github.com/QwenLM/Qwen3-TTS)
- **Qwen3-TTS fine-tuning:** official single-speaker SFT on the Base models. Data is JSONL with `audio`, `text` and `ref_audio`, "strongly recommended: use the same ref_audio for all samples." Example settings are 3–10 epochs. The output is a custom speaker called through `generate_custom_voice`. No minimum data amount or VRAM figure is given — [finetuning README](https://github.com/QwenLM/Qwen3-TTS/tree/main/finetuning)
- **CosyVoice3** (Fun-CosyVoice3-0.5B-2512): Apache-2.0, though the card also says content is "for academic purposes only." Training scripts were released in 2025/12 — [HF card](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512)
- **IndexTTS2 / IndexTTS-2.5:** weights under the "Bilibili Model License" (proprietary, free to use). Secondary sources say commercial use is allowed below 100M MAU or RMB 1B revenue, which was not verified against the official file. The licence bars using the model to improve other AI models — [HF card](https://huggingface.co/IndexTeam/IndexTTS-2.5); [scancode licence DB](https://scancode-licensedb.aboutcode.org/bilibili-model-ula-2025-09-09.html)
- **Chatterbox / Chatterbox Turbo / Multilingual** (Resemble AI): MIT, commercial use OK. Clones from "a few seconds" (Turbo: five seconds). **Every output carries Resemble's PerTh neural watermark**, detectable with the `perth` library — [Resemble](https://www.resemble.ai/learn/models/chatterbox-turbo); [The Decoder](https://the-decoder.com/resemble-ai-drops-chatterbox-turbo-an-open-source-text-to-speech-model-that-clones-voices-in-five-seconds/); [PyPI README](https://pypi.org/project/chatterbox-tts/)
- **GPT-SoVITS:** MIT. Zero-shot from a 5 s sample; few-shot fine-tuning with ~1 minute of data "improves voice similarity and realism." The newest version is V5 (better similarity without SoVITS fine-tuning); V4 outputs 48 kHz natively. Supports CPU and ships Colab notebooks. Includes dataset tools (UVR5 vocal/reverb removal, slicer, Faster-Whisper ASR, transcript proofreading) — [GitHub](https://github.com/RVC-Boss/GPT-SoVITS)
- **Higgs Audio v2** (Boson AI): Boson Higgs Audio 2 Community License (Llama-3-based). Commercial use is OK under 100k annual active users, but products must display "Built with Higgs Materials." ~6B parameters in BF16 — [LICENSE](https://huggingface.co/bosonai/higgs-audio-v2-generation-3B-base/blob/main/LICENSE); [card](https://huggingface.co/bosonai/higgs-audio-v2-generation-3B-base)
- **Not usable for monetized work:**
  - **F5-TTS:** checkpoints are CC-BY-NC-4.0; only the code is MIT — [HF](https://huggingface.co/SWivid/F5-TTS/blob/d0ac03c2b5ded76f302ada887ae0da5675e88a5d/README.md)
  - **XTTS-v2:** Coqui Public Model License, non-commercial, and it covers outputs too. Coqui shut down in Jan 2024, so no commercial licence can be bought — [XTTS licence](https://huggingface.co/coqui/XTTS-v1/raw/main/LICENSE); [localaimaster](https://localaimaster.com/blog/xtts-coqui-commercial-license)
  - **Fish Audio S2 Pro:** research licence, "no commercial rights are granted" — [LICENSE](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md); [TNW](https://thenextweb.com/news/fish-audio-52m-seed-open-voice-models)
  - **Voxtral TTS** (Mistral, Mar 2026): weights CC BY-NC 4.0, and DataCamp reports that open weights ship only 20 preset voices, with custom cloning available through the paid API — [Slator](https://slator.com/mistral-text-to-speech-model/); [DataCamp](https://datacamp.com/blog/voxtral-tts)
  - **Higgs TTS 3:** reported as research/non-commercial — [Cekura (snippet)](https://www.cekura.ai/blogs/open-source-tts)

**How much audio, by method (vendor guidance):**
- ElevenLabs: instant cloning 1–2 min of good audio. Professional cloning needs a minimum of 30 min, with 2–3 h recommended, and more than ~60 min gives diminishing returns — [ElevenLabs help](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/are-there-any-tips-to-get-good-quality-cloned-voices); [ElevenLabs PVC docs](https://elevenlabs.io/docs/voices/voice-lab/professional-voice-cloning)

### Inferences
- Rough audio needed per tier, pieced together from the sources above:
  - **10 s:** zero-shot works on Qwen3-TTS, VoxCPM2, Chatterbox and GPT-SoVITS. Timbre gets close, but accent, pacing and mannerisms come from the model's prior.
  - **~1 min:** GPT-SoVITS few-shot fine-tuning, or a better zero-shot reference.
  - **5–10 min:** VoxCPM2 LoRA, Qwen3-TTS SFT, RVC voice conversion.
  - **30–60 min:** the "professional clone" tier, where returns flatten.
  - For a person-specific likeness, a fine-tuned VoxCPM2 LoRA (or Qwen3-TTS SFT) on 15–30 min of the creator's narration-style reading is the strongest free, commercially clean option.
- The project already runs Qwen3-TTS (~40 s per sentence on the 4-core CPU). A 20–30 min script (~3,000–4,500 words, ~200–300 sentences) would take roughly 2–3.5 hours of CPU time per episode. VoxCPM2 at 2B is likely as slow or slower on CPU. Fine-tuning needs the free Colab/Kaggle GPU; inference can run on CPU overnight or on the GPU notebook.
- SIM differences of 2–4 points are small. A blind A/B test on the creator's own voice (the creator rating which clip sounds like them) should decide, not the tables.
- Chatterbox's watermark is invisible to listeners and does not block monetization, but it makes the audio machine-detectable as AI.

### Gaps
- Human listening-test (MOS/SMOS) data for the open models could not be read (arXiv blocked; VIPBench not reachable).
- Not checked: licences for LongCat-Audio-DiT, MegaTTS3 (high SIM, but from memory its public release may not support arbitrary-speaker cloning; unverified), OmniVoice, GLM-TTS and MOSS-TTS.
- No published CPU speeds for VoxCPM2 or Chatterbox on a 4-core machine.
- Qwen3-TTS fine-tuning gives no minimum data amount or VRAM requirement.

## Q2. How should the creator record reference/training audio on a phone?

### Takeaway
Use one consistent setup: a phone on a stand about 10 cm from the mouth, in a small room with soft furnishings, no music or effects, reading in the actual narration style with varied emotion. Record lossless WAV, cut out long pauses and stumbles, and keep exact transcripts. Expect the model to copy everything in the reference, including echo and noise.

### Cited Findings
- Hold the phone steady or put it on a stand, because handling noise can ruin a take — [Typecast](https://typecast.ai/learn/how-to-record-a-voice-cloning-sample/)
- Stay about 10 cm from the phone to avoid popping and electrical noise. Use a small room (under 10 m²) with soft furnishings — [Alibaba Cloud recording guide](https://help.aliyun.com/en/isi/user-guide/recording-operation-guide)
- Training audio should be clean (no effects or noise) and monophonic (one voice). Avoid hard, reflective rooms. 30–60 min recommended for training — [Kits.ai](https://app.kits.ai/voices/train)
- Keep one speaker, one mic chain and one delivery style. Remove repeated takes, stutters, filler words and disruptive breaths. Pauses of 5 s or more can hurt or break cloning. Flat reading gives flat clones — [ElevenLabs tips](https://elevenlabs.io/blog/7-tips-for-creating-a-professional-grade-voice-clone-in-elevenlabs); [ElevenLabs help](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/are-there-any-tips-to-get-good-quality-cloned-voices)
- Model-specific requirements:
  - VoxCPM2's best mode needs the reference clip plus its exact transcript, and accepts 16 kHz reference audio — [VoxCPM2 card](https://huggingface.co/openbmb/VoxCPM2)
  - Qwen3-TTS needs `ref_text` for full quality — [Qwen3-TTS GitHub](https://github.com/QwenLM/Qwen3-TTS)
  - Seed-VC reference and training clips should be 1–30 s — [Seed-VC](https://github.com/Plachtaa/seed-vc)
  - The GPT-SoVITS pipeline slices long recordings, runs Whisper ASR, then asks the user to proofread transcripts — [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS)

### Inferences
- Suggested recording pack for this channel:
  - (a) a 15–20 s "hero" reference clip of calm, confident narration with no long pauses, plus its exact transcript, for zero-shot;
  - (b) 15–30 min of the creator reading real comic-explainer scripts aloud, mixing calm exposition, excitement and suspense, for fine-tuning.
- Recording settings: a voice-memo app set to lossless/WAV if it offers it (or the highest-quality setting), airplane mode, one session, the same distance and room throughout.
- Light denoising (DeepFilterNet) before training is reasonable. Heavy "AI enhance" passes may imprint artifacts onto the clone, so A/B the raw and cleaned versions.

### Gaps
- No peer-reviewed study was found on phone vs. studio microphone effects on open-model clone similarity. The guidance above is vendor best practice.

## Q3. Speech-to-speech route: the creator (or a TTS) reads the script, then voice conversion makes it sound like the creator

### Takeaway
Voice conversion keeps the timing, emphasis and emotion of whatever performance goes in. Fed the creator's own quick read, it mainly "polishes" a voice that is already theirs, which is likely the most realistic synthetic route. Fed a TTS read, it inherits the TTS's prosody. Free options: **RVC (MIT, ~10 min of training data)**, **Seed-VC (GPL-3.0, zero-shot 1–30 s or fine-tune from one utterance, but archived Nov 2025)**, and **MeanVC2 (Apache-2.0, new 2026 streaming zero-shot)**.

### Cited Findings
- **RVC WebUI:** MIT. "Easily train a good VC model with voice data <= 10 mins". The Chinese README recommends at least 10 min of low-noise audio. Trains quickly on weak GPUs and has a CPU dependency set — [GitHub](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI)
- **Seed-VC:** GPL-3.0. Zero-shot from a "reference speech of 1~30 seconds." Fine-tuning needs as little as one utterance per speaker, minimum 100 steps (~2 min on a T4). **Archived (read-only) on 21 Nov 2025.** Its paper claims it beats OpenVoice and CosyVoice on speaker similarity and WER — [GitHub](https://github.com/Plachtaa/seed-vc); [paper (snippet)](https://arxiv.org/html/2411.09943v1)
- **MeanVC2:** streaming zero-shot VC built on flow matching, ~110 ms latency, Apache-2.0 per its HF card — [HF](https://huggingface.co/ASLP-lab/MeanVC2)
- Chatterbox also ships voice conversion in the same MIT package, per its title "Open Source TTS and Voice Conversion" — [PyPI](https://pypi.org/project/chatterbox-tts/)
- GPT-SoVITS's UVR5 tool removes reverb, which is useful for cleaning phone audio before training or converting — [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS)

### Inferences
- Running GPL-3.0 Seed-VC to make audio for a monetized video is generally fine, since the GPL governs distributing the software, not its outputs. This is not legal advice. It is unmaintained, though.
- Realism ranking for "sounds like me" (my judgement from how these systems work; no listening data was found):
  1. Creator records, then cleans up (real).
  2. Creator records, then RVC/Seed-VC trained on their own voice (fixes a tired or poor-mic delivery).
  3. Fine-tuned TTS.
  4. Zero-shot TTS.
  5. TTS read run through VC (prosody is the TTS's, not the creator's).

### Gaps
- No independent 2026 listening tests comparing RVC, Seed-VC and MeanVC2 on speech (not singing) were found. MeanVC2's original repo and licence were seen only through an HF card. GenVC and OneVoice licences were not found.

## Q4. "Just record yourself": free cleanup chain and time cost

### Takeaway
A phone recording plus free tools gets close to professional sound:
1. Light denoise with DeepFilterNet (MIT/Apache, 48 kHz CLI), Resemble Enhance (MIT), or Adobe Podcast Enhance Speech (free: 1 h of enhanced audio a day, 30-min files).
2. High-pass filter, gentle compression, de-ess.
3. Loudness to about -14 LUFS integrated with true peak around -1 dBTP.

### Cited Findings
- **DeepFilterNet:** code and weights dual MIT/Apache-2.0. The `deep-filter audio.wav` CLI binary takes only 48 kHz WAV. Also available as a Python `deepFilter` command and a PipeWire LADSPA plugin — [GitHub](https://github.com/Rikorose/DeepFilterNet)
- **Resemble Enhance:** MIT. Has a denoiser plus an "enhancer" that repairs distortion and extends bandwidth. Trained on 44.1 kHz speech — [GitHub](https://github.com/resemble-ai/resemble-enhance)
- **Adobe Podcast Enhance Speech:**
  - Free plan: 1 h of enhanced speech per day, 30-min max per file, 500 MB, audio only — [search snippet of Adobe plans page; page blocked](https://podcast.adobe.com/en/plans)
  - Adobe stops selling standalone Podcast Premium to new members from 30 Aug 2026; Enhance Speech moves into Firefly Pro — [Adobe FAQ (snippet)](https://helpx.adobe.com/il_en/podcast/adobe-podcast-premium-plan-change-faq.html)
  - Adobe for creativity also exposes a `media_enhance_speech` tool in this session's tool list; its free limits were not checked.
- **Loudness:** YouTube normalizes playback to roughly -14 LUFS but never boosts quiet uploads, and it leaves the uploaded file unchanged. YouTube does not officially publish the target — [Production Advice](https://productionadvice.co.uk/youtube-loudness/); [Sweetwater](https://www.sweetwater.com/insync/how-to-master-audio-for-youtube/); [frame.io](https://workflow.frame.io/guide/loudness-for-youtube)
- Audacity's Loudness Normalization (-14 LUFS, perceived) matched an independent meter — [Audacity forum](https://forum.audacityteam.org/t/how-to-get-maximum-loudness-for-youtube-on-voice-recording/58497)
- **Teleprompters (iOS, free with in-app purchases):** Teleprompter & Autocue Script (voice-follow scroll), PromptCam, Telepromptus, and "Teleprompter for Video: Voice" (floating window over the native camera app). Teleprompter.com is a paid subscription after a trial. No Android results came back — [App Store listings](https://apps.apple.com/app/id6449695164), [id6764538432](https://apps.apple.com/app/id6764538432), [id6768492797](https://apps.apple.com/app/id6768492797)

### Inferences
- Time per 20 minutes of finished narration (estimate; no source found):
  - ~2,800–3,200 words of script;
  - ~40–60 min recording, including retakes, if read in paragraph chunks;
  - ~30–60 min editing: cut flubs, then batch DeepFilterNet, EQ/compression and loudnorm in ffmpeg or Audacity, which is scriptable.
  - Total: about 1.5–2 h per episode. That is less wall-clock time than CPU TTS generation (~2–3.5 h), and it is guaranteed to be their real voice.
- A simple free "teleprompter" with no app: put the script on a laptop or tablet screen in large font and record on the phone.
- Suggested ffmpeg chain: two-pass `loudnorm=I=-14:TP=-1:LRA=11` after `highpass=f=80`, a gentle `acompressor` and `deesser`. This is not source-verified; the search turned up only a weak source for ffmpeg settings.

### Gaps
- No authoritative EQ/compressor settings for voiceover were found.
- Whether the Adobe Podcast free tier allows commercial use was not confirmed (the page was blocked).
- No Android teleprompter apps were confirmed.

## Q5. YouTube policy (as of Dec 2026): disclosure, inauthentic content, AI voices

### Takeaway
YouTube's own help page says **cloning your own voice for voiceovers does not need the altered/synthetic disclosure**, and nor does audio repair or enhancement. Monetization risk comes from *what* the video is, not the voice. The live policy bars mass-produced, template content, and **"content that exclusively features readings of other materials you did not originally create"**. A comic channel must therefore add original analysis and commentary, not just read the panels aloud.

### Cited Findings
- **Altered/synthetic content help page (live, ©2026):**
  - Disclosure is required when content "makes a real person appear to say or do something they didn't do."
  - Examples that **don't** need disclosure: "Cloning one's own voice to create voice overs or dubs", "voice or audio repair", "using effects to enhance previously recorded audio."
  - Non-realistic AI content and minor edits are exempt.
  - Source: [YouTube Help 14328491](https://support.google.com/youtube/answer/14328491)
- **Channel monetization policies (live):**
  - On 15 Jul 2025, "repetitious content" was renamed "inauthentic content," covering "content that is repetitive or mass-produced."
  - Content must "not be mass-produced, generic, repetitive, or manipulative." Not allowed: "AI-generated content made with generic or unoriginal templates giving the impression of mass production"; channels that "stitch together unrelated or inconsistent AI clips"; AI-generated personas delivering information on sensitive topics (health, legal, financial, political).
  - Also not allowed: "Content that exclusively features readings of other materials you did not originally create."
  - Using AI tools is OK if the result shows the creator's "creative vision."
  - The page does not mention TTS or synthetic voices at all.
  - Source: [YouTube Help 1311392](https://support.google.com/youtube/answer/1311392)
- **Reported 2026 changes (third-party only; no YouTube announcement found):**
  - In mid-July 2026 (reported as 16 Jul) the inauthentic-content section was reportedly split into generic/repetitive, unsatisfying/off-putting, and AI personas on sensitive topics. One source says it was restructured 9–14 Jul 2026 into four sections with no "Inauthentic content" heading. The sources conflict — [Deeporax](https://store.deeporax.com/blog/youtube-inauthentic-content-policy-2026); [milx.app](https://milx.app/en/trends/does-ai-impact-youtube-monetization-what-youtube-has-to-say); [search snippets of revid.ai/scalelab (blocked)](https://www.revid.ai/youtube-ai-monetization-policy)
  - The live page fetched today still shows the 15 Jul 2025 entry and "inauthentic, mass-produced, and repetitive content" wording, plus the AI-persona clause. That fits part of the reported change.
  - Third-party blogs agree an AI voice alone is not a demonetization trigger; the script and originality are what count — [teravoice](https://teravoice.co/blog/youtube-ai-voice-monetization/); [joinveri](https://joinveri.co/blog/youtube-ai-content-monetization-policy/)
  - One blog claims a higher YPP entry bar in 2027 (unverified, single source) — [milx.app](https://milx.app/en/trends/youtube-monetization-requirements-for-2026)

### Inferences
- A cloned own voice reading an original, researched comic-explainer script (real pages shown as illustration with commentary) is compliant and needs no disclosure label.
- The bigger risk is the "readings of other materials" clause: narration should analyze, not transcribe, the comic's text.
- Fully automated, high-volume uploads with identical structure would be the template/mass-production risk.

### Gaps
- No official YouTube blog or Creator Insider post about a July 2026 change was found; the details rest on blogs.
- No hard data on 2026 demonetization waves for AI-voiced channels was found.

## Q6. Consent and safety when cloning your own voice

### Takeaway
Cloning yourself is allowed by every licence above; several cards forbid impersonation and fraud. The main risk is a leaked voice model or reference pack that others could use to deepfake the creator. Keep the fine-tuned weights and raw recordings private.

### Cited Findings
- VoxCPM2's card says it is "strictly forbidden to use for impersonation, fraud, or disinformation" — [HF card](https://huggingface.co/openbmb/VoxCPM2)
- Chatterbox watermarks every output so it can be verified as AI-generated — [The Decoder](https://the-decoder.com/resemble-ai-drops-chatterbox-turbo-an-open-source-text-to-speech-model-that-clones-voices-in-five-seconds/)
- YouTube's disclosure rule targets making "a real person appear to say or do something they didn't do," which covers other people cloning the creator — [YouTube Help](https://support.google.com/youtube/answer/14328491)

### Inferences
- Practical steps:
  - Do not upload the LoRA or checkpoint to a public HF repo; set Colab/Kaggle outputs to private and delete them after downloading.
  - Do not publish the raw training pack.
  - Consider that 20+ hours of the creator's narration on YouTube is itself enough material for anyone to clone them, so keeping the model private limits risk only partly.
  - Use a bank or family verbal passphrase as general deepfake hygiene (common advice; not sourced here).

### Gaps
- YouTube's likeness-detection tool for creators was not researched (out of scope, and no time left).
