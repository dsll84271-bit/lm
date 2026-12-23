"""Local Pixar-style stills with DreamShaper XL Lightning (openrail++), CPU, two stages to fit in 15 GB.
usage: sdxl.py jobs.json   (list of {name, prompt, seed, w, h, steps, cfg})"""
import json, sys, time, os, gc, torch
from diffusers import StableDiffusionXLPipeline, DPMSolverMultistepScheduler
torch.set_num_threads(os.cpu_count())
M = "Lykon/dreamshaper-xl-lightning"
NEG = "text, watermark, logo, signature, blurry, lowres, deformed hands, extra fingers, extra limbs, ugly, creepy, gore, blood, photo, realistic skin pores, frame, border"
STYLE = ", pixar style 3d animated film still, cinematic lighting, rim light, highly detailed"
jobs = [j for j in json.load(open(sys.argv[1])) if not os.path.exists(f"{j['name']}.png")]
if not jobs: sys.exit()
# stage 1: text encoders only
p = StableDiffusionXLPipeline.from_pretrained(M, unet=None, vae=None, torch_dtype=torch.float32, variant="fp16")
emb = []
with torch.no_grad():
    for j in jobs:
        e = p.encode_prompt(j["prompt"] + j.get("style", STYLE), negative_prompt=j.get("neg", NEG), do_classifier_free_guidance=True)
        emb.append([x.clone() for x in e])
del p; gc.collect()
# stage 2: unet + vae
p = StableDiffusionXLPipeline.from_pretrained(M, text_encoder=None, text_encoder_2=None, tokenizer=None, tokenizer_2=None, torch_dtype=torch.bfloat16, variant="fp16")
p.vae.to(torch.float32)
p.scheduler = DPMSolverMultistepScheduler.from_config(p.scheduler.config, algorithm_type="sde-dpmsolver++", use_karras_sigmas=True)
p.set_progress_bar_config(disable=True)
for j, (pe, ne, pp, npp) in zip(jobs, emb):
    t = time.time()
    with torch.no_grad():
        im = p(prompt_embeds=pe.bfloat16(), negative_prompt_embeds=ne.bfloat16(), pooled_prompt_embeds=pp.bfloat16(), negative_pooled_prompt_embeds=npp.bfloat16(), output_type="latent",
               num_inference_steps=j.get("steps", 6), guidance_scale=j.get("cfg", 2.0), width=j.get("w", 1216), height=j.get("h", 688),
               generator=torch.Generator().manual_seed(j.get("seed", 1))).images
        lat = im.float() / p.vae.config.scaling_factor
        img = p.vae.decode(lat).sample
    p.image_processor.postprocess(img, output_type="pil")[0].save(f"{j['name']}.png"); print(j["name"], f"{time.time()-t:.0f}s", flush=True)
