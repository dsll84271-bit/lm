# Free tools and assets for a monetized, code-animated vertical story channel (Remotion + Python + Blender, CPU-only Linux), as of December 2026

Method note: this pass used web search only. Fetching pages directly failed because the session's network allowlist blocks www.yaps.ai and pixabay.com (DNS refused), so I could not open primary LICENSE files or model cards myself. Most findings below come from search-engine summaries of official pages (GitHub, Hugging Face, gsap.com, remotion.dev, incompetech.com, sonniss.com, mixkit.co) plus 2026 blogs and aggregators. Where only a blog backs a claim, I say so. Check the licence on the model card or site on the day you download, because several licences changed in 2025–2026.

## 1. TTS: free, locally runnable, commercial-use models for dramatic narration

### Takeaway
Kokoro-82M (Apache-2.0) is still the safest CPU default. On TTS Arena V2 it sits level with Chatterbox, it runs several times faster than real time on an ordinary CPU, and its licence is clean. For more expressive, dramatic delivery, Chatterbox (MIT, which also covers Chatterbox Multilingual and Turbo) is the best open-licence upgrade, but it is much slower on CPU. Qwen3-TTS (Apache-2.0, January 2026) is the newest strong open option, but its CPU speed is poor (around 1.3× to 4.5× slower than real time for the 0.6B model). The licence traps are F5-TTS weights (CC-BY-NC), MusicGen-style NC weights, Higgs Audio (a custom community licence), VibeVoice (research-only, inference code pulled), IndexTTS2 (sources conflict; commercial use may need Bilibili's authorisation), Orpheus (Llama 3.2 Community Licence terms carry over) and XTTS-v2 (non-commercial CPML).

### Cited Findings
**Leaderboard**
- TTS Arena V2 (Hugging Face): Kokoro v1.0 is about 1476 Elo and Chatterbox about 1489 (ranked around 30th overall). Kokoro is described as the highest-rated model you can self-host. #1 overall is a proprietary model (MiniMax Speech-02-HD, about 1584). — [TTS Arena V2](https://tts-agi-tts-arena-v2.hf.space/); [17nas TTS leaderboard aggregator](https://17nas.com/tts-leaderboard.php)
- An October 10, 2026 snapshot shows Kokoro and Chatterbox "effectively level" (1478 ±22 vs 1481 ±19, within each other's error margins). — [yaps.ai "Best Local TTS Models in 2026" (search summary)](https://www.yaps.ai/blog/best-local-tts-models)
- Blogs quoting Elo around 1,020–1,060 are using Artificial Analysis's Speech Arena, which has a different baseline and is not comparable with TTS Arena V2. — [ocdevel](https://ocdevel.com/blog/20250720-tts); [pinggy](https://pinggy.io/blog/best_open_source_self_hosted_text_to_speech_models/)

**Kokoro-82M (Apache-2.0)**
- Licence: Apache-2.0. — [TTS Arena / aggregator summaries](https://tts-agi-tts-arena-v2.hf.space/); [pinggy](https://pinggy.io/blog/best_open_source_self_hosted_text_to_speech_models/)
- Reported CPU speeds: median RTF about 0.14 (about 7× real time) on a commodity CPU, which the author calls indicative. Another test measured 3.5–4.6× real time CPU-only. An Apple M3 Pro gave RTF about 0.16. Speed depends on runtime, text splitting and model load time. — [HF kokoro_tts_eu_pt card](https://huggingface.co/logus2k/kokoro_tts_eu_pt); [bestin-it Windows test](https://bestin-it.com/omnivoice-and-kokoro-tts-voice-cloning-without-cloud-on-windows-11/); [aireiter CPU test](https://aireiter.com/blog/kokoro-82m-tts-local-guide); [VisionStory review](https://www.visionstory.ai/open-source/kokoro-tts)

**Chatterbox / Chatterbox Multilingual / Chatterbox Turbo (Resemble AI, MIT)**
- Resemble states that "Chatterbox, Chatterbox Multilingual, and Chatterbox Turbo are released under the MIT license." — [The Decoder](https://the-decoder.com/resemble-ai-drops-chatterbox-turbo-an-open-source-text-to-speech-model-that-clones-voices-in-five-seconds/); [socialvik](https://www.socialvik.com/blog/chatterbox-tts-cpu-commercial-use)
- Turbo is a 350M-parameter English model with zero-shot cloning (about 5 s of reference audio) and expressive paralinguistic tags. — [The Decoder](https://the-decoder.com/resemble-ai-drops-chatterbox-turbo-an-open-source-text-to-speech-model-that-clones-voices-in-five-seconds/); [communeify](https://www.communeify.com/en/blog/resemble-ai-chatterbox-turbo-opensource-tts-realism-performance/)
- CPU speed reports conflict. One review measured Turbo at about 1.2–1.7× real time on a 16-thread x86 CPU via llama.cpp; another says Turbo is meant for GPU and is a poor choice on a laptop CPU. The often-quoted "sub-200 ms" latency refers to Resemble's paid hosted service. — [socialvik](https://www.socialvik.com/blog/chatterbox-tts-cpu-commercial-use); [bitdoze](https://www.bitdoze.com/best-open-source-tts/)
- Low-quality sources claim Resemble stopped maintaining or "retired" a Chatterbox package (August 2026). This is unconfirmed. — [bitdoze](https://www.bitdoze.com/best-open-source-tts/)

**Qwen3-TTS (Alibaba, Apache-2.0, released January 22, 2026)**
- The official repo and model cards are Apache-2.0. The licence grants no rights to anyone else's voice or likeness. — [The Rundown](https://www.therundown.ai/tools/qwen3-tts); [DEV guide](https://dev.to/czmilo/qwen3-tts-the-complete-2026-guide-to-open-source-voice-cloning-and-ai-speech-generation-1in6); [tech report arXiv 2601.15621](https://arxiv.org/html/2601.15621v1)
- CPU speed for 0.6B is weak and inconsistently reported. The Arm-optimised build gives RTF 0.72 on a phone CPU with about 5.2 GB peak memory. A C port gives RTF about 1.3–1.7 on an Apple M1. Int8 on a shared 4-vCPU box gives RTF 3.07. CPU-only PyTorch is cited at RTF 4.5. — [Arm developer](https://developer.arm.com/ai/models/hugging-face/Arm/qwen3-tts-0-6b-base-mix-precision/qwen3-tts-0.6b-base--compute-flow-tflite); [gabriele-mastrapasqua/qwen3-tts hardware notes](https://github.com/gabriele-mastrapasqua/qwen3-tts/blob/main/docs/hardware-testing.md); [ocdevel quantized CPU benchmarks](https://ocdevel.com/blog/20260711-quantized-cpu-tts); [qwen3-tts.app guide](https://qwen3-tts.app/blog/qwen3-tts-performance-benchmarks-hardware-guide-2026)

**Orpheus TTS (Canopy Labs)**
- The model card is tagged Apache-2.0, but the model is a fine-tune of Llama 3.2 3B, so the Llama 3.2 Community Licence (attribution, plus a cap for very large services) travels with the weights. — [quantacloud licence guide](https://quantacloud.net/guides/open-source-tts-models); [aipotluck](https://www.aipotluck.org/product/orpheus-tts)

**Dia (Nari Labs, 1.6B)**
- Apache-2.0 per the official GitHub repo. It generates dialogue with nonverbal sounds in one pass. One comparison says it lacks a CPU fallback. — [nari-labs/dia GitHub](https://github.com/nari-labs/dia); [codersera comparison](https://codersera.com/blog/nari-dia-1-6b-vs-sesame-csm-1b-which-is-the-best-tts/)

**F5-TTS**
- The code is MIT, but the README says the pre-trained models are CC-BY-NC because of the Emilia training data. The official weights are therefore **non-commercial**. — [AssemblyAI overview](https://www.assemblyai.com/blog/free-open-source-text-to-speech); [quantacloud](https://quantacloud.net/guides/open-source-tts-models)

**Sesame CSM-1B**
- Listed as Apache-2.0. It needs access to Llama-3.2-1B (a gated Meta licence). One comparison lists CPU support. — [codersera](https://codersera.com/blog/orpheus-3b-tts-vs-sesame-csm-1b-ai-speech-synthesis-for-emotion-conversational-depth/); [codersera Dia vs CSM](https://codersera.com/blog/nari-dia-1-6b-vs-sesame-csm-1b-which-is-the-best-tts/)

**Higgs Audio v2 (Boson AI)**
- The weights are not Apache. They use the "Boson Higgs Audio 2 Community License", which has attribution and use conditions and requires a separate licence above 100,000 annual active users. Higgs TTS 3 is reported as non-commercial only. — [OpenSpeech](https://www.openspeech.dev/models/higgs-audio-v2); [chimitdorzhi.tech](https://chimitdorzhi.tech/en/ii-modeli/higgs-audio/)

**VibeVoice (Microsoft)**
- Some sources list it as MIT, but the model card says research use only. Microsoft pulled the original VibeVoice-TTS inference code on September 5, 2025 over misuse. The later Realtime-0.5B model reportedly does no voice cloning. — [micdrop](https://micdrop.dev/blog/top-open-source-text-to-speech-models); [sovgrid](https://sovgrid.org/blog/strategy-tts-spike-day-1-vibevoice/); [awesome-ai-voice](https://github.com/wildminder/awesome-ai-voice)

**IndexTTS2 (Bilibili)**
- Sources conflict. One says Apache-2.0 with commercial use allowed. An engineering log says the repo is Apache-2.0 but commercial use needs Bilibili's written authorisation. The newer IndexTTS 2.5 is listed under an "IndexTTS Model License" that does not allow commercial use. — [vibevoice.info IndexTTS2](https://vibevoice.info/indextts2); [openvoxai](https://openvoxai.com/blog/best-tts-models-local-cloud-2026); [AI Hub TTS tools](https://docs.aihub.gg/tts/tts-tools/)

**Spark-TTS**
- Several 2026 sources list it as Apache-2.0. I found no source for a CC BY-NC-SA licence, though the brief suspected one. Check the HF model card, because code and weights may differ. — [bland.ai](https://www.bland.ai/blog/best-tts-voice-ai-for-commercial-use-cases); [awesome-ai-voice](https://github.com/wildminder/awesome-ai-voice)

### Inferences
- **Keep Kokoro as the workhorse.** It is the only model here that is at the top of the open-weight leaderboard, fast on CPU and Apache-2.0 with no strings. It is good at clean narration and weak at real dramatic range (whispers, shouts, breaths). For a "deep narrator", am_onyx and similar male voices are the existing options; voice blending in Kokoro is an untested idea worth trying.
- **Best upgrade for dramatic storytelling: Chatterbox (original 0.5B or Turbo), MIT.** Its emotion "exaggeration" control and Turbo's paralinguistic tags (for example [sigh] or [laugh]) suit tension beats. Cloning a deep narrator voice from a reference clip you own the rights to (your own voice or a CC0 recording) gives a consistent channel voice. Expect roughly real-time or slower on CPU, which is fine for offline batch rendering: a 60 s Short could take about 1–3 minutes. That is an estimate, not a measurement.
- **Qwen3-TTS** is licensed cleanly and has "voice design" from text prompts, but at RTF 1.3–4.5 on CPU it is usable only for short Shorts scripts rendered overnight.
- **Avoid for monetized use:** F5-TTS official weights, XTTS-v2, VibeVoice, IndexTTS 2.5, and Higgs Audio unless you accept its community licence. Orpheus and Sesame CSM are usable, but you inherit Meta's Llama 3.2 licence; at channel scale this is mostly an attribution matter ("Built with Llama").
- **Hybrid workflow:** use Kokoro for the bulk narration and Chatterbox for a few dramatic hero lines. Note that two engines will sound like two different narrators unless Chatterbox clones a Kokoro-generated reference. Kokoro's output is Apache-licensed, so you can clone it.

### Gaps
- I could not open primary LICENSE files in this session (network allowlist). The following are known from prior knowledge but **not re-verified in this pass**: XTTS-v2 = Coqui Public Model Licence (non-commercial; Coqui shut down in early 2024, so no commercial licence can be bought); StyleTTS2 = MIT code, but its LibriTTS pretrained-model terms ask you to disclose synthetic speech or have speaker permission; MeloTTS = MIT (MyShell), runs in real time on CPU; Piper = original rhasspy/piper MIT (archived), with development moved to OHF-Voice/piper1-gpl under GPL-3.0 (this matters only if you distribute the software, not the audio), and each Piper voice has its own dataset licence, some non-commercial. Confirm these on the GitHub/HF pages before use.
- I found no reliable, reproducible CPU benchmark for Chatterbox, Dia, Orpheus or CSM. Dia, Orpheus (3B) and Higgs (about 5.8B) are realistically GPU models; a CPU would likely run them many times slower than real time. That is an inference, not a measured figure.
- I found no listening test or arena category specific to "dramatic storytelling narration". The judgements above come from feature sets (emotion control, tags), not measured narration quality.

## 2. Music: free, commercial, Content ID-safe sources (YouTube, TikTok, Instagram)

### Takeaway
For zero Content ID risk on YouTube, the YouTube Audio Library is the cleanest source. It is licensed for YouTube content, so use on TikTok or Instagram is not clearly covered and should be avoided, or checked track by track. Public-domain *recordings* (Musopen) and self-generated music remain the safest cross-platform choice. Pixabay Music is legally usable but carries a documented Content ID claim risk. Kevin MacLeod (CC BY 4.0) needs a credit line. Uppbeat's free tier is very limited and needs a per-video credit. Among AI music generators, ACE-Step (v1 Apache-2.0, v1.5 reported MIT) and YuE v1 (Apache-2.0) are licensed for commercial use. MusicGen weights are CC-BY-NC, YuE2 weights are NC with a creator exception, and Stable Audio Open is free only under US$1M revenue.

### Cited Findings
**YouTube Audio Library**
- Per YouTube's help page (cited secondhand), Partner Program members can monetise videos using Audio Library music, and its tracks will not be claimed through Content ID. — [mubert summary of YouTube Help](https://mubert.com/blog/free-music-for-youtube-monetization-credit-content-id); [Pixabay claims summary](https://mubert.com/blog/pixabay-music-licence-content-id-claims)
- Several secondary sources say the Audio Library is licensed for YouTube content only, so using it on TikTok or Instagram without separate clearance may breach its terms. Some tracks are Creative Commons (which travel to any platform with attribution) and are flagged as requiring credit. — [SRIPLaw](https://sriplaw.com/blog/free-and-affordable-licensed-music-for-social-media/); [Alan Spicer](https://alanspicer.com/can-youtube-audio-library-be-used-on-instagram/); [digitalapplied](https://www.digitalapplied.com/blog/social-video-music-rights-platform-comparison); [gyre.pro](https://gyre.pro/blog/using-trending-audio-legally-a-guide-for-youtube-creators)

**Pixabay Music**
- The licence covers YouTube use, but Pixabay's own FAQ warns that a Content ID claim can hit legal use. A shield icon marks tracks whose author registered them in Content ID. Uploads are not vetted, so tracks can be registered after you use them (retroactive claims), and some claims come from third parties who are not the uploader. Pixabay does not guarantee that uploaders hold the rights. A claim is not a strike. — [Mubert: Pixabay licence & Content ID](https://mubert.com/blog/pixabay-music-licence-content-id-claims); [Thematic vs Pixabay](https://hellothematic.com/thematic-vs-pixabay/); [Play House: clearing a claim with a Pixabay certificate](https://playhousesound.com/how-to-clear-a-youtube-content-id-claim-with-a-pixabay-license-certificate/); [soundclaimcheck recent claims](https://soundclaimcheck.com/recent/)

**Kevin MacLeod / Incompetech**
- The official FAQ requires the credit "Title" Kevin MacLeod (incompetech.com) plus a link to the CC BY 4.0 licence, with the actual track title in place of "Title". A paid no-attribution licence exists. Some older tracks reference CC BY 3.0. — [incompetech Music FAQ](https://incompetech.com/music/royalty-free/faq.html); [Kevin MacLeod YouTube channel about page](https://www.youtube.com/@incompetech_kmac/about)
- Sources conflict on Content ID. One says the tracks are pre-registered via Incompetech; another says MacLeod generally does not use Content ID but third parties might. — [streamermusic](https://streamermusic.com/stream-safe-music/incompetech/); [aurascience](https://www.aurascience.blog/is-kevin-macleod-music-copyrighted)

**Uppbeat (free tier)**
- Sources disagree on the allowance: 3 downloads a month from about 25% of the catalogue, or 3 at signup then 1 a month. Free users must add a credit per video. Each credit covers one video and auto-clears Content ID. Paid plans can safelist a channel instead. — [noncopyrighted.com](https://noncopyrighted.com/creator/uppbeat/); [streamermusic Uppbeat](https://streamermusic.com/stream-safe-music/uppbeat/); [Uppbeat blog](https://uppbeat.io/blog/royalty-free-and-copyright-free-music/6-best-music-catalogs-for-monetized-youtube-channels-in-2026)

**Mixkit**
- Mixkit's official info page says its free licence allows commercial use, including YouTube, ads and music videos, with no attribution. Third parties note that stock music and video items fall under separate licence variants, so check each item's label. — [Mixkit official info](https://mixkit.co/llm-info/); [sonilo comparison](https://sonilo.com/blog/comparisons/pixabay-music-sound-effects-alternatives-2026)

**Open-source music generation models**
- **ACE-Step:** v1 was open-sourced on May 6, 2025 under Apache-2.0. Most sources describe v1.5 as MIT with commercial use of outputs allowed (the model card reportedly says "You can strictly use the generated music for commercial purposes"). The README asks users to check originality and disclose AI involvement. One unverified source says the v1.5 **XL** weights use a StepFun proprietary licence. AMD markets it as running on Ryzen AI and Radeon; v1.5 needs about 4 GB of VRAM. — [AMD blog](https://www.amd.com/en/blogs/2026/commercial-grade-ai-music-generation-on-amd-ryzen-ai-and-radeon-ace-step-1-5.html); [DEV ACE-Step 1.5 guide](https://dev.to/czmilo/ace-step-15-the-complete-2026-guide-to-open-source-ai-music-generation-522e); [acemusic.ai commercial-use help](https://acemusic.ai/help/articles/commercial-use-and-privacy/); [creativeaishow](https://creativeaishow.com/ace-step-1-5-the-free-mit-licensed-ai-music-generator-that-runs-on-4gb-of-vram/); [songcreator.pro](https://songcreator.pro/blog/what-is-ace-step-1-5)
- **YuE:** v1 is Apache-2.0 (credit "YuE by HKUST/M-A-P"). YuE2 code is Apache-2.0, but its weights are CC BY-NC 4.0 with an extra permission that lets individual creators monetise outputs; this "does not authorize commercial use of the model weights by companies". — [YuE HF card](https://huggingface.co/m-a-p/YuE-s2-1B-general); [YuE GitHub](https://github.com/multimodal-art-projection/YuE); [boppy licences explainer](https://boppy.me/blog/open-source-ai-music-model-licenses)
- **Stable Audio Open / Stable Audio 3.0 open weights:** Stability AI Community Licence. Commercial use is free if the organisation's total annual revenue is under US$1M (registration required); above that an enterprise licence is needed. — [Stability AI explainer](https://stability.ai/explainers/generative-audio-api-for-apps-what-music-software-platforms-can-ship); [tunelockr](https://tunelockr.com/en/stable-audio-licence-commerciale/); [ChatForest Stable Audio 3 review](https://chatforest.com/reviews/stability-ai-stable-audio-3-open-weight-music-sfx-generation/)
- **MusicGen (Meta):** code MIT, weights CC-BY-NC 4.0, so no commercial use of outputs from the official weights. — [Replicate meta/musicgen readme](https://replicate.com/meta/musicgen/readme); [Signal to Song](https://signaltosong.com/archive/meta-musicgen-audiocraft-2023/); [boppy](https://boppy.me/blog/open-source-ai-music-model-licenses)

### Inferences
- **Recommended stack for this channel.** Keep Musopen public-domain recordings: the composition and the recording are both PD, it is safe on every platform, and no credit is needed. Add Mixkit music (no credit) and Kevin MacLeod (credit in the description) for cross-platform use. Use the YouTube Audio Library only on the YouTube upload. Treat Pixabay as last resort, and skip any track with the Content ID shield.
- **Public-domain caution:** a public-domain composition does not make every recording of it PD. Many orchestral recordings of Beethoven are in Content ID. Only use recordings explicitly released PD or CC0 (Musopen marks these). This is a known Content ID pitfall rather than a sourced finding from this pass.
- **AI music on CPU:** ACE-Step 1.5 is the only commercially licensed model with a practical footprint, but it targets GPUs (4 GB VRAM). CPU generation is likely very slow (minutes per short clip at best), and I found no CPU benchmark. Code-generated or procedurally synthesised scores, as the channel already makes, avoid every licence question.
- **Platform reality:** TikTok and Instagram run their own audio matching. Music not in their libraries can be muted or claimed even when properly licensed. Original or PD audio avoids this.

### Gaps
- I could not open YouTube's official Audio Library licence text or Pixabay's licence page (Pixabay is blocked by the network allowlist). The YouTube-only scope comes from secondary sources.
- Not researched in this pass: Free Music Archive's current state (it changed ownership and many tracks are CC BY-NC, so filter for CC BY or CC0); Musopen's per-recording licence labels; whether Mixkit tracks are in Content ID.
- No CPU benchmark was found for ACE-Step, YuE or Stable Audio Open Small.

## 3. Sound effects: free, commercial, Content ID-safe

### Takeaway
The cleanest free SFX sources for a monetized channel are Freesound filtered to CC0, Mixkit SFX (no credit), and Sonniss's GDC Game Audio Bundles (royalty-free for commercial use, no attribution, lifetime use; no AI training). ZapSplat's free tier requires a "ZapSplat" credit. BBC Sound Effects under the RemArc licence is **non-commercial**, so do not use it on a monetized channel without a paid licence.

### Cited Findings
- **Sonniss GDC bundles:** royalty-free for commercial use, no attribution required, usable "on an unlimited number of projects for the rest of your lifetime". Standalone resale is prohibited, and so is AI/ML training ("no version of this Agreement has ever granted a right to use the sound effects for training artificial intelligence technologies"). The licence version in force on the day you downloaded governs. — [Sonniss GDC 2026 page](https://gdc.sonniss.com/); [Sonniss licence previous versions](https://sonniss.com/gdc-bundle-license/previous-versions/); [Free-Game-Dev-Assets catalogue](https://github.com/TMHSDigital/Free-Game-Dev-Assets/blob/main/catalog/audio/sonniss-gdc.md)
- **BBC Sound Effects (RemArc):** about 33,000 clips licensed for personal, educational and research use; commercial use needs a paid licence. — [Mubert SFX licences guide](https://mubert.com/blog/free-sound-effects-video-libraries-licences) (secondary; BBC text not retrieved)
- **Freesound:** licence is per file. CC0 means commercial use with no credit; CC BY means commercial use with credit; CC BY-NC is not commercial. — [swarmify SFX guide](https://swarmify.com/blog/free-sound-effects-websites/index.html); [seothemes](https://seothemes.net/free-sound-effects-sites/)
- **Mixkit SFX:** free licence, commercial use, no attribution. — [Mixkit official info](https://mixkit.co/llm-info/)
- **ZapSplat:** the free Basic tier is MP3 only, has download limits, and requires a clear credit to "ZapSplat". Premium removes attribution. — [gyre.pro SFX sites](https://gyre.pro/blog/top--websites-with-free-sound-effects); [capsai](https://capsai.co/blogs/best-sound-effect-libraries-free-and-paid)

### Inferences
- **Practical SFX kit:** download the Sonniss GDC bundles (2015–2026; tens of GB of professional whooshes, impacts, ambiences and foley) once and keep a local, licence-logged library. Add Freesound CC0 for specific gaps. This covers almost every story beat with no credit lines.
- SFX are rarely Content ID-registered, but keep a licence log (source, URL, date, licence version) for each file in case of disputes.

### Gaps
- I did not retrieve the BBC RemArc licence or ZapSplat licence text directly. Pixabay's SFX terms (same Content Licence as its music) were not fetched.

## 4. Animation and visual quality: free, headless-Linux, CPU-only tools for richer 2D motion

### Takeaway
Remotion is free for individuals and companies of up to 3 people, so check headcount: all personnel count, and contractors count under v5.0 terms. GSAP is now 100% free including all former Club plugins (SplitText, MorphSVG, DrawSVG, and others) under Webflow's no-charge standard licence. It allows commercial use but is not open source, and it forbids building a competing visual animation builder. For karaoke captions, WhisperX (BSD-2) gives word-level timestamps via wav2vec2 forced alignment and runs on CPU. Free AI image or animation generation on CPU is not realistic for production.

### Cited Findings
- **Remotion licence:** free for individuals, non-profits and for-profit organisations with up to 3 employees, including commercial video creation. Headcount counts "all personnel, regardless of whether they use the Remotion Software". Larger companies need a Company License (about $25 per seat per month for Creators; Automators $0.01 per render with a $100 monthly minimum). The v5.0 terms add contractors to team size. — [Remotion LICENSE.md](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md); [Remotion Terms v5.0](https://www.remotion.dev/docs/license/terms); [rendercomp](https://rendercomp.com/blog/remotion-license-commercial-use-explained/); [snapcn](https://snapcn.dev/remotion-license-pricing)
- **GSAP:** free for all users, including formerly paid plugins, since April 2025 (Webflow acquisition). The licence is Webflow's "Standard no-charge" licence, not MIT or OSI. It bars building a product that competes with Webflow's visual animation builder and restricts redistribution. — [GSAP pricing page](https://gsap.com/pricing/); [motionkit](https://motionkit.io/blog/gsap-is-free-what-it-means-for-wordpress); [zumkai](https://zumkai.com/en/post/gsap-free-license)
- **WhisperX:** BSD-2-Clause. Word-level timestamps come from wav2vec 2.0 forced alignment. The downloaded models carry their own licences: Whisper weights are MIT, and the pyannote diarization model is gated behind an HF agreement (diarization is not needed for a single narrator). — [forasoft](https://www.forasoft.com/learn/ai-for-video-engineering/articles-ai/whisperx-diarization-word-level-timestamps); [vloggingpro](https://vloggingpro.com/ai/tools/whisperx/); [aipotluck WhisperX](https://www.aipotluck.org/product/whisperx)

### Inferences
- **Captions:** you already have the script text, so forced alignment (WhisperX align-only, or an aeneas/MFA-style aligner) gives more accurate word times than transcription. Kokoro can also emit per-token timestamps from its pipeline. That last point comes from prior knowledge and should be confirmed in the kokoro package docs. Remotion's own @remotion/captions and @remotion/install-whisper-cpp packages offer a whisper.cpp route on CPU; check their licence under the Remotion licence.
- **Richer 2D motion inside Remotion (all free, CPU, headless):** spring() and interpolate() with easing; @remotion/paths and @remotion/shapes for path morphing and line drawing; @remotion/noise for organic camera shake, flicker and grain; @remotion/transitions; @remotion/three (react-three-fiber/three.js, MIT) rendered with software WebGL (SwiftShader/ANGLE) on CPU, which is slow but works; @remotion/lottie for Lottie JSON (lottie-web is MIT; LottieFiles free animations carry the "Lottie Simple License", so check per file); GSAP timelines driven by Remotion's frame for deterministic rendering (seek the timeline to frame/fps rather than letting it play in real time).
- **Film look:** layer animated SVG feTurbulence or noise-texture grain, vignette, light leaks (radial gradients with mix-blend-mode: screen) and chromatic offset in CSS. Blender's compositor (Glare, Lens Distortion, Film Grain via noise texture) also works headless and CPU-only via `blender -b`. Blender is GPL; rendered output is yours.
- **Fonts:** Google Fonts are mostly SIL OFL 1.1, which permits commercial use in videos (embedding in renders is fine; selling the font file alone is not). Prior knowledge; verify per family.
- **Rive** (runtimes are MIT; the editor has a free tier) and **Theatre.js** (core Apache-2.0, studio AGPL-3.0 as I recall) are optional. Their licences were not verified this pass. Remotion and GSAP cover the same needs without an extra editor.
- **AI image/animation on CPU:** Stable Diffusion-class models take minutes per image on CPU and video models are impractical. Licences vary (SDXL is CreativeML OpenRAIL++, which allows commercial use; FLUX.1-schnell is Apache-2.0; FLUX.1-dev is non-commercial). Generating at most a few stills overnight is possible, but AI video generation on CPU is not realistic. This is inference from prior knowledge; no source was retrieved in this pass.

### Gaps
- Not verified this pass: Rive's free-plan terms, Theatre.js licence split, faster-whisper licence and CPU int8 speed, Lottie Simple License text, Google Fonts licence page, FLUX and SDXL licence pages, and the @remotion/install-whisper-cpp licence.
- The Remotion pricing figures come from late-2026 secondary sources. Use remotion.dev/license for current prices.
