# Animating Pixar-style AI illustrations on a CPU-only machine (free/open-source toolkit, Dec 2026)

Target machine (checked locally on 2026-12-23): 4 cores, 15 GB RAM, **no swap**, Python 3.13, Node 22, onnxruntime 1.29 already installed, numpy, Pillow. No torch installed. Rendering is done in HyperFrames (HTML/GSAP/three.js captured frame by frame).

## 1. Monocular depth estimation on CPU

### Takeaway
Use **Depth Anything V2 Small** (Apache-2.0) via its ONNX export on onnxruntime, which is already installed. Base, Large and Giant are non-commercial, and Apple Depth Pro's weights are under a research-oriented Apple licence, so avoid both for a monetised channel.

### Cited Findings
- Depth-Anything-V2-**Small** is Apache-2.0. **Base/Large/Giant are CC-BY-NC-4.0**, so not for commercial use. — [Depth-Anything-V2 GitHub](https://github.com/DepthAnything/Depth-Anything-V2); [HF model card](https://huggingface.co/depth-anything/Depth-Anything-V2-Small/blob/main/README.md?code=true)
- An official-community ONNX export, `onnx-community/depth-anything-v2-small`, is tagged apache-2.0, ships quantized variants, and is built for Transformers.js, so it can also run in Node or the browser. — [onnx-community/depth-anything-v2-small](https://huggingface.co/onnx-community/depth-anything-v2-small)
- Third-party ONNX mirrors also warn that only Small is Apache-2.0 and Base/Large/Giant "must NOT be used" commercially. — [lensmera mirror](https://huggingface.co/lensmera/lensmera-depth-dav2-small); [inference4j mirror](https://huggingface.co/inference4j/depth-anything-v2-small)
- The Apple Depth Pro HF card lists the licence as `apple-amlr` (changed from apple-ascl in Feb 2025). **Depth Pro 2** weights are "for research use only: non-commercial scientific research and academic development". — [apple/DepthPro discussion/commits](https://huggingface.co/apple/DepthPro/discussions/9); [apple/DepthPro2-L](https://huggingface.co/apple/DepthPro2-L)

### Inferences
- Depth Anything V2 Small is about 25M parameters (ViT-S). On a 4-core CPU at 518 px input, one image should take seconds, not minutes. Depth runs once per still, not per frame, so speed hardly matters.
- Cartoon or Pixar renders have clean shading and silhouettes, which usually suit monocular depth. Expect errors on hair tips, fur, magic glow and flat backgrounds. Fix by hand-painting or blurring the depth map, or by using per-layer flat depth (see section 3).

### Gaps
- No measured CPU timing was found for DAv2-Small. Benchmark it locally (one run will settle it).
- MiDaS (believed MIT) and Video Depth Anything licences were not verified this session.

## 2. Background removal, segmentation and inpainting (making layers)

### Takeaway
Use **`rembg[cpu]`** (MIT code, ONNX, CPU-ready) with **`birefnet-general`** or **`isnet-anime`** to cut characters out. Use **big-LaMa ONNX** (Apache-2.0, Carve/LaMa-ONNX, 512×512) to fill the hole behind them. **Avoid rembg's default `bria-rmbg`**, which is CC BY-NC 4.0.

### Cited Findings
- Install with `pip install "rembg[cpu,cli]"`. rembg is MIT-licensed, but "model weights carry their own licenses". Its models include u2net, u2netp, silueta, isnet-general-use, **isnet-anime** ("high-accuracy segmentation for anime character"), **sam**, **birefnet-general / -lite / -portrait / -dis / -hrsod / -massive / -dynamic**, **ben3** (MIT) and **bria-rmbg (the default)**. — [rembg README](https://raw.githubusercontent.com/danielgatis/rembg/main/README.md)
- BRIA RMBG-2.0 is CC BY-NC 4.0, non-commercial only. — [BRIA RMBG-2.0 card mirror](https://huggingface.co/cocktailpeanut/rm); [rembg models tested 2026](https://www.creativeainews.com/articles/rembg-background-removal-models-tested-2026/)
- BiRefNet code and checkpoints are listed as MIT on several pages. One page calls it a "research-use package", so the licence is not fully settled. — [BiRefNet on Replicate](https://replicate.com/sprited/birefnet/readme); [HF BiRefNet](https://huggingface.co/ViperYX/BiRefNet/blob/main/README.md?code=true)
- **ToonOut** is a BiRefNet fine-tune specialised for anime and cartoon background removal (listed as MIT, 99.5% accuracy claim). — [HackerNoon: BiRefNet ToonOut](https://hackernoon.com/birefnet-toonout-anime-background-removal-with-995percent-accuracy)
- `Carve/LaMa-ONNX` is an ONNX port of big-lama, Apache-2.0. The author recommends `lama_fp32.onnx` (208 MB), and the demo resizes input to 512×512 and runs on onnxruntime CPU. A weight-quantized int4/int8 copy is 37 MB and its author reports near-identical fills. OpenCV Zoo also packages it (needs OpenCV ≥5.0). The original advimman/lama is Apache-2.0. — [Carve/LaMa-ONNX](https://huggingface.co/Carve/LaMa-ONNX); [othytenk/lama-int4-int8](https://huggingface.co/othytenk/lama-int4-int8); [opencv/inpainting_lama](https://huggingface.co/opencv/inpainting_lama/raw/main/README.md)

### Inferences
- The best workflow is to cut out the character with birefnet-general, then dilate the mask by about 10–20 px. Inpaint the background plate with LaMa at 512 (tile or upscale for 1080p), or simply generate the background separately as its own AI image. A separately generated plate is better than an inpainted one, and the project's earlier Doom/Wanda/Loki films already use layered parallax.
- To split a character further into parts (eyes, mouth, arms, hair), use rembg's `sam` model with point prompts or crop by hand. SAM2-small is another option, but its licence and CPU speed were not verified here.
- OpenCV `cv2.inpaint` (Telea/NS) is good enough for thin gaps such as parallax edge stretch, but not for large holes behind a character.

### Gaps
- No CPU timing was found for BiRefNet at 1024 px. Expect several seconds to tens of seconds per image (unverified).
- SAM 2 licence and CPU performance were not checked.

## 3. 2.5D parallax / "3D photo" camera moves that render deterministically

### Takeaway
The strongest CPU-friendly and commercially safe option is to build the parallax yourself in **three.js inside HyperFrames**: a subdivided plane displaced by the depth map, or a UV-offset parallax shader, with the camera position driven by the GSAP timeline. **DepthFlow** (AGPL-3.0, "commercial use encouraged") is a ready-made option but expects a GPU. **sniklaus/3d-ken-burns** is non-commercial and CUDA-only, so do not use it.

### Cited Findings
- 3d-ken-burns is licensed **CC BY-NC-SA 4.0 ("may only be used for non-commercial purposes")** and needs CuPy/CUDA. — [sniklaus/3d-ken-burns](https://github.com/sniklaus/3d-ken-burns)
- DepthFlow turns an image into a 3D parallax video using a GLSL ray-marching shader piped to FFmpeg. It is **AGPL-3.0**, says "Commercial use is encouraged" with no watermarks and scripted mass production, and only GPU performance is described (RTX 3060 → 8k@50fps). — [BrokenSource/DepthFlow](https://github.com/BrokenSource/DepthFlow)
- `threejs-depth-portrait` guide: the vertex shader pushes the plane slightly by depth, the fragment shader shifts UVs for the main parallax, and vertex displacement should stay subtle. — [Three.js Depth Portrait guide](https://flavioow.github.io/threejs-depth-portrait/docs/en/guide/creating-the-parallax-effect.html)
- The three.js forum recommends either a densely subdivided `PlaneGeometry` with `displacementMap` or a 1×1 plane with custom parallax-mapping GLSL. Users report the built-in displacementMap can look low-res, which is why custom shaders are common. — [three.js forum](https://discourse.threejs.org/t/how-to-generate-a-parallax-skybox/72820); [SO mirror](https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/53537234/parallax-effect-using-three-js)
- Codrops (Aug 2026) shows **relighting images with depth maps in three.js**: normals derived from depth plus moving virtual lights. This directly enables "lighting changes" (fire flicker, magic glow sweeping across a face). — [Codrops: Relighting Images with Depth Maps and Three.js](https://tympanus.net/codrops/2026/08/19/relighting-images-with-depth-maps-and-three-js/?via=dailydev)
- More examples: a UV-offset ShaderMaterial on CodePen, and a 2.5D Halloween parallax shader demo. — [CodePen wprod](https://codepen.io/wprod/pen/zxYXymW); [freefrontend 2.5D parallax shader](https://freefrontend.com/code/halloween-2-5d-parallax-shader-2026-05-07/)

### Inferences
- **Determinism:** a three.js scene is deterministic if every frame's camera, uniforms and particle state are computed from the timeline time `t` rather than from `requestAnimationFrame` deltas or `Math.random()`. HyperFrames seeks a GSAP timeline per frame, so drive `camera.position`, `uniforms.uTime` and similar values from a GSAP-tweened proxy object and call `renderer.render()` on each seek. Headless Chrome in HyperFrames falls back to software WebGL (SwiftShader) on CPU. That is fine for one plane per layer at 1080p, though slower than a GPU.
- **Quality ranking for camera moves:** (1) **layered parallax**: separate AI-generated background, midground and character PNGs, each on its own plane at a different Z, plus a gentle depth-displacement inside each layer. This gives no stretched edges and is the most Pixar-like. (2) Single-image depth-mesh displacement: quick, but produces "rubber-sheet" stretching at silhouettes unless moves are small (≤3–5% dolly/orbit). (3) Plain 2D Ken Burns pan and zoom.
- To hide edge stretching on a single depth mesh, discard or fade triangles with large depth gradients, then show the LaMa-inpainted background plane behind. This is the same idea as 3D-photo inpainting, done cheaply.

### Gaps
- DepthFlow's headless CPU (software GL) behaviour is undocumented. It may work through Mesa llvmpipe but was not tested.
- No benchmark was found for SwiftShader three.js render time per 1080p frame. Measure it in a HyperFrames test shot.

## 4. Face animation from a single image (blinks, mouth/lip sync, expressions)

### Takeaway
Neural talking-head models are mostly GPU-bound and/or licence-encumbered. LivePortrait (MIT) is the best candidate, but its InsightFace detector is non-commercial (swap to MediaPipe), its animal mode depends on non-commercial X-Pose, and the CPU path is "extremely slow". Wav2Lip is commercially prohibited, and SadTalker's weights are doubtful. For CPU, the practical best is **rig-based animation in HyperFrames**: cut-out eye-lid, pupil and mouth layers, plus **Rhubarb Lip Sync** (MIT) to time mouth shapes to the narration.

### Cited Findings
- **LivePortrait** weights and code are listed MIT on the official HF card. **Animals mode** was fine-tuned on about 230K frames (mostly cats and dogs), needs `--no_flag_stitching`, and uses **X-Pose, which is "for Non-commercial Scientific Research Purposes" only**. — [KwaiVGI/LivePortrait README](https://huggingface.co/KwaiVGI/LivePortrait/raw/main/README.md)
- InsightFace models (used by LivePortrait for face detection) are non-commercial. kijai's ComfyUI-LivePortraitKJ added **MediaPipe** as an alternative so "everything should now be covered under MIT and Apache-2.0". MediaPipe is "a bit worse at detection" but "much faster on CPU". FasterLivePortrait also offers a MediaPipe option and says ONNX Runtime **"CPU inference is extremely slow and not recommended."** — [ComfyUI-LivePortraitKJ](https://github.com/kijai/ComfyUI-LivePortraitKJ); [FasterLivePortrait docs](https://docsearch.algolia.com/mcp/docs/repo/warmshao/fasterliveportrait)
- The only speed data point found: about 1 s/frame on an Apple M1 Pro (MPS GPU), e.g. 650 s for 600 frames. No pure-CPU benchmark exists. — [LivePortraitKJ issue #33](https://github.com/kijai/ComfyUI-LivePortraitKJ/issues/33)
- A third-party tool warns LivePortrait fails on "highly stylized anime or cartoon characters" and suggests animal mode for cartoons. — [search result summary of LivePortrait wrappers](https://huggingface.co/AIWarper/WarpTuber)
- A CPU Space exists, `K00B404/LivePortrait_cpu`, which proves it runs on CPU at some speed. — [HF Space LivePortrait_cpu](https://huggingface.co/spaces/K00B404/LivePortrait_cpu/tree/main)
- **Wav2Lip**: trained on LRS2, "any form of commercial use is strictly prohibited". The commercial version is sync.so. — [Wav2Lip README mirror](https://huggingface.co/Nekochu/Wav2Lip/blob/main/README.md?code=true)
- **SadTalker**: the code licence changed to Apache 2.0, removing the non-commercial restriction. However, one vendor says its 3D face reconstruction relies on the Basel Face Model (non-commercial research only) and shut its SadTalker tool on 15 Sep 2026. This is a single secondary claim. — [creativeainews: lip-sync licences 2026](https://www.creativeainews.com/articles/open-source-lip-sync-licenses-commercial-use-2026/); [SadTalker LICENSE](https://huggingface.co/spaces/Han-123/SadTalker/blob/main/LICENSE)
- The same 2026 comparison rates **LatentSync** as having the clearest licence. **MuseTalk** permits commercial use, but its dependencies (Whisper, ft-mse-vae, DWPose, S3FD) carry their own licences. Both are GPU diffusion or latent models. — [creativeainews](https://www.creativeainews.com/articles/open-source-lip-sync-licenses-commercial-use-2026/); [LTX blog: open-source lip sync models](https://ltx.io/blog/open-source-lip-sync-models)
- **Rhubarb Lip Sync** (DanielSWolf) is MIT. It outputs TSV/XML/JSON cues for 6 basic Hanna-Barbera mouth shapes (A–F) plus optional G, H, X. There is a WASM/npm port (`rhubarb-lip-sync-wasm`, also MIT) for Node. — [rhubarb-lip-sync-wasm README](https://unpkg.com/rhubarb-lip-sync-wasm@0.1.8/README.md); [Gitee mirror](https://gitee.com/imjesson/rhubarb-lip-sync); [ecosyste.ms entry](https://awesome.ecosyste.ms/projects/github.com%2Fdanielswolf%2Frhubarb-lip-sync)

### Inferences
- **Recommended CPU face rig (most reliable on Pixar faces, fully deterministic):**
  - **Blinks:** paint or generate an eyes-closed variant of the same image (img2img or inpaint the eye region), then cross-fade or clip-mask an eyelid layer for 3–4 frames every 2–6 s at random seeded intervals.
  - **Pupils:** cut pupil discs and move them inside an eye-white clip mask for glances.
  - **Mouth:** make 4–9 mouth-shape sprites (Rhubarb A–F, X) drawn or inpainted onto the character's own mouth, and swap them from Rhubarb's JSON. This is the standard cut-out-cartoon approach and reads well on chibi characters.
  - **Breathing and sway:** apply small `scaleY` (≈1.01) on the torso layer with `transform-origin` at the hips, and rotation on head or hair layers. In three.js, a vertex shader with a sine-wave warp weighted by a hand-painted mask gives hair, cloth and fur sway (a Live2D-like mesh deformation).
- **Optional neural pass:** LivePortrait with the MediaPipe detector (MIT + Apache path), driven by a short driving video of a real face, for one or two hero close-ups. Expect it to be slow on 4 CPU cores and to fail on extreme chibi proportions. Test before relying on it. Do not use animal mode commercially because of X-Pose.
- Wav2Lip and other LRS2-trained models should be avoided for a monetised channel.

### Gaps
- No pure-CPU fps figures exist for LivePortrait, EchoMimic or Hallo. EchoMimic and Hallo were not researched in depth. They are diffusion-based and, by their nature, impractical on CPU (inference, unverified).
- No source was found that tests LivePortrait specifically on Pixar-style 3D-cartoon faces. Pixar faces are closer to human proportions than anime, so they may work better than anime (unverified).

## 5. Free image-to-video models (local CPU vs free online tiers)

### Takeaway
No open image-to-video model is practical on a 4-core CPU with 15 GB RAM. Expect tens of minutes to hours per few-second clip, and RAM above 15 GB for 5B+ models. Use free online daily credits manually for a few hero shots (Kling is the most consistently reported daily allowance). Do everything else procedurally in HyperFrames.

### Cited Findings
- **LTX-Video**: an anecdotal report on an i5 CPU with 16 GB RAM says LTX 0.9.6 dev took about 10 min for 10 steps (output length and resolution unstated). On an RTX 4090 the 2B model makes a 4 s video in about 20 s. — [stable-diffusion-art.com LTX Video](https://stable-diffusion-art.com/ltx-video/)
- **Wan2.2 TI2V-5B**: official guidance is GPU-based (offload flags; 80 GB VRAM without offload). An M2 port reports about 25 min per ~0.8 s clip, with VAE decode alone taking 13.5 min on CPU (tiled), and gates on ≥12 GB memory. A community report says 32 GB of system RAM is "plenty" for offloading. No pure-CPU benchmark exists. — [Wan-AI/Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B); [jc-builds iOS port](https://huggingface.co/jc-builds/Wan2.2-TI2V-5B-iOS); [stable-diffusion.cpp discussion #868](https://github.com/leejet/stable-diffusion.cpp/discussions/868)
- **Free online tiers (2026, conflicting sources):**
  - **Kling** is about 66 daily credits (≈6 standard clips/day), with free clips capped at 5 s and 720p.
  - **Vidu** is reported at 80 credits/month plus off-peak free generation.
  - **Hailuo** is conflicting: either a one-time welcome pack that expires in 3 days, or a small daily allowance.
  - **Dreamina** claims 120 daily credits for eligible US accounts (vendor self-claim).
  - Free output from Runway, Kling, Pika, Luma and Vidu is commonly **watermarked**.
  - Sources: [Dreamina roundup](https://dreamina.capcut.com/ai-video/free-ai-video-generators-recurring-credits-vs-trials-2026); [Krea blog](https://www.krea.ai/blog/best-free-ai-video-generators-in-2026); [DataCamp](https://www.datacamp.com/blog/best-free-image-to-video-ai); [Vidu blog](https://www.vidu.com/blog/ai-image-animator-free)
- The session also has the **vidIQ `vidiq_generate_video`** tool (MiniMax H3, Veo 3.1, Seedance, Kling 4.5, etc.) with start-frame image-to-video. It costs vidIQ credits, so it is not free open-source. — (tool description in this session; no external URL)

### Inferences
- A 5-second 720p clip on 4 CPU cores with Wan 5B or LTX would likely take more than 1 hour and could hit out-of-memory errors with no swap (extrapolated from the M2 and i5 figures above). That is not viable for a 40–80 shot film.
- A hybrid is realistic. Spend free Kling credits (about 6/day) or a few vidIQ credits on 2–4 "money shots" per video (the wolf lunging, the sorcerer casting). Make the other 90% with the HyperFrames parallax and rig pipeline. Watermarks on free tiers need cropping or a paid tier, and you should check each platform's commercial-use terms for free output.

### Gaps
- CogVideoX, Stable Video Diffusion and HunyuanVideo-I2V CPU timings were not found. They are larger than LTX-2B, so they would be even slower (inference).
- The commercial-use terms of free-tier outputs per platform were not verified.

## 6. Particle, FX and lighting libraries for HTML/GSAP/three.js

### Takeaway
Use **three.quarks** (MIT) for fire, smoke, sparks and magic auras inside three.js. Use **depth-map relighting shaders** for light changes. Use custom seeded canvas or WebGL particles when strict frame determinism is needed.

### Cited Findings
- three.quarks is an MIT-licensed general-purpose particle and VFX engine for three.js using GPU instancing. It covers "fire, explosions, smoke, rain, and magical auras". It has a visual editor (the repo is archived; the latest is at quarks.art). — [three.quarks npm](https://npmjs.com/package/three.quarks); [three.quarks guide](https://alexandrubagu.github.io/blog/three-quarks-particle-guide.html); [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Falchemist0823%2Fthree.quarks)
- Alternatives are `@newkrok/three-particles`, `three.proton.js` and `partykals`. — [newkrok three-particles](https://newkrok.github.io/three-particles/api/); [three.proton.js](https://www.npmjs.com/package/three.proton.js); [partykals](https://github.com/RonenNess/partykals)
- Depth-based relighting in three.js: [Codrops 2026](https://tympanus.net/codrops/2026/08/19/relighting-images-with-depth-maps-and-three-js/?via=dailydev)
- The session's HyperFrames registry skill lists about 450 ready-made blocks, including overlays, film grain, 3D and camera moves. Check it before hand-building FX. — (hyperframes-registry skill description in this session)

### Inferences
- three.quarks advances its simulation with `update(delta)` and internal randomness. For HyperFrames' seek-based rendering, either simulate from t=0 with a fixed delta to the target frame on every seek (cost grows over long shots), or write stateless particles. In a stateless setup, each particle's position is a closed-form function of `(seed, t)` in a vertex shader. That is exact, fast and deterministic. Recommend stateless shader particles for embers, dust motes and magic sparkles, and three.quarks for complex hero effects pre-rendered to PNG sequences or video.
- Cheap "Pixar" finishing:
  - Bloom or glow on the magic (CSS `filter: blur` + `mix-blend-mode: screen` layers, or three.js `UnrealBloomPass`)
  - Volumetric light shafts (gradient planes with additive blend)
  - Animated depth-of-field (blur the background layer more during rack focus)
  - Subtle film grain and a vignette
  - Colour-grade LUT shifts for mood

### Gaps
- tsParticles licensing and determinism were not checked.
- No benchmark was found for UnrealBloomPass under SwiftShader at 1080p.

## 7. How AI-image animated YouTube channels animate their stills

### Takeaway
The publicly documented workflow is layered PNG cut-outs with keyframed parallax, glow, grain and adjustment layers in After Effects or CapCut, with occasional AI image-to-video clips for hero moments. No authoritative breakdown from a specific top lore channel was found.

### Cited Findings
- CapCut guides: generate characters and background plates separately, assemble them on the timeline, **keyframe parallax for depth**, and add glow, grain and adjustment layers for cohesion. — [CapCut AI anime animation guide](https://www.capcut.com/ideas/ai-design/ai-anime-animation-template-for-freelancers)
- AE prep: export **transparent PNGs** for parallax and render short animated-background clips before timing them in After Effects. — [CapCut: AI design for After Effects](https://www.capcut.com/ideas/ai-design/ai-design-for-adobe-after-effects)
- Faceless-channel courses teach AE 3D camera plus layered parallax workflows. — [Skillshare: Faceless YouTube Mastery](https://www.skillshare.com/en/classes/faceless-youtube-mastery-premiere-pro-and-after-effects/335482384/); [Skillshare: premium motion graphics](https://www.skillshare.com/en/classes/master-premium-viral-motion-graphics-in-adobe-after-effects/1386637978?via=browse)

### Inferences
- What the user's competitors likely do, and the pipeline below matches, is three things combined:
  - **Many short shots:** a new image or camera move every 2–4 s.
  - **Consistent characters**, from reference-image generation.
  - **Selective image-to-video clips** for action beats.
- The "Pixar" feel comes mostly from the stills themselves and from **lighting, DOF and secondary motion** (breathing, hair sway, blinks, particles), not from full character animation. Lip sync only matters when a character speaks on screen.

### Gaps
- Sources are vendor marketing (CapCut) and course listings, so specific competitor-channel tutorials were not found. Watching competitors' videos or running vidIQ outlier research would fill this.

## 8. Objective: ranked toolkit and recommended CPU pipeline

### Takeaway
The rankings below go from best to worst on each measure. The best achievable on this machine is a **layered 2.5D + rig + shader-FX pipeline rendered in HyperFrames**, with an optional small number of credit-based image-to-video hero shots. It is commercially safe if you stick to the Apache/MIT components listed.

### Cited Findings
- Licences and CPU feasibility for each component are cited in sections 1–6 above.

### Inferences
**Rank by quality (on Pixar stills):**
1. Cloud image-to-video (Kling, Veo or Seedance via free credits or vidIQ): real motion, but costs credits or carries watermarks.
2. Layered parallax, rigged face, shader FX and relighting in three.js/HyperFrames.
3. LivePortrait (MediaPipe) close-ups.
4. Single-image depth-mesh parallax.
5. Plain Ken Burns.

**Rank by CPU feasibility:**
1. Ken Burns, layered parallax and rigs in HyperFrames (seconds per frame).
2. ONNX preprocessing: DAv2-Small, rembg BiRefNet and LaMa (seconds per image, done once per still).
3. LivePortrait on CPU ("extremely slow"; test it).
4. Local image-to-video (Wan, LTX): hours per clip, out of memory at 15 GB with no swap. Not viable.

**Pipeline per shot (all free, commercial-safe):**
1. **Generate the still plus variants.** Make the full scene, a clean background plate without characters, and character variants (eyes closed, mouth shapes A–F/X) with the same seed and reference. Variants are far cleaner than warping.
2. **Cut layers.** `rembg -m birefnet-general` (or `isnet-anime` / ToonOut for toon edges) gives a character RGBA. Use the `sam` model or manual masks for head, arms, hair and tail.
3. **Fill holes.** Use the separately generated background plate, or LaMa-ONNX on the dilated mask.
4. **Depth.** Run Depth Anything V2 Small ONNX per layer, then blur and normalise it. Use it for within-layer displacement and for relighting normals.
5. **Assemble in HyperFrames and three.js.** Each layer is a plane at its own Z with mild depth displacement. GSAP drives the camera dolly, orbit and rack focus. Set `uTime` from the timeline for determinism.
6. **Life.**
   - Blinks: eyelid layer swaps on a seeded schedule.
   - Pupil glances.
   - Breathing: `scaleY` 1.00–1.012, 3–4 s cycle.
   - Hair, cloth and fur sway: masked sine vertex warp.
   - Mouth: Rhubarb JSON from the narration WAV (only when a character speaks).
7. **FX.** Stateless shader particles (embers, magic sparks, snow, dust), additive glow sprites, depth-relit flicker for fire or magic light on faces, plus bloom, grain, vignette and a LUT.
8. **Hero shots (optional).** 2–4 per video from Kling free daily credits or vidIQ image-to-video, using the same still as the start frame. Crop or cover any watermark and check the terms.

**Avoid for a monetised channel:**
- Depth-Anything-V2 Base/Large/Giant
- Depth Pro 2
- bria-rmbg (the rembg default)
- 3d-ken-burns
- Wav2Lip
- InsightFace models
- LivePortrait animal mode (X-Pose)

SadTalker's weights are doubtful, and DepthFlow is AGPL: fine to use as a tool, but don't redistribute modified versions without releasing the source.

### Gaps
- Every CPU timing on this specific machine is unmeasured. A one-shot benchmark would settle it: DAv2-S, BiRefNet and LaMa on one 1024 px image, plus a HyperFrames three.js plane render at 1080p.
