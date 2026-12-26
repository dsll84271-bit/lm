import time, numpy as np
from PIL import Image
from transformers import pipeline
t=time.time()
p=pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
im=Image.open("src.png").convert("RGB")
d=p(im)["predicted_depth"]
import torch
d=torch.nn.functional.interpolate(d[None] if d.dim()==3 else d[None,None], size=im.size[::-1], mode="bicubic")[0,0].numpy()
d=(d-d.min())/(d.max()-d.min())
np.save("layers/depth.npy",d)
Image.fromarray((d*255).astype("uint8")).save("layers/depth.png")
print("depth s",time.time()-t)
