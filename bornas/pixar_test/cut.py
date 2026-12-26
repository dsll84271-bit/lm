import time
from PIL import Image
from rembg import remove, new_session
im=Image.open("src.png").convert("RGB")
for m in ["birefnet-general","isnet-anime"]:
    t=time.time(); s=new_session(m)
    out=remove(im,session=s,only_mask=True); out.save(f"layers/mask_{m}.png"); print(m,time.time()-t)

# second pass on the text-free image (run after layers.py has written clean.png)
import os
if os.path.exists("clean.png"):
    s = new_session("birefnet-general")
    remove(Image.open("clean.png").convert("RGB"), session=s, only_mask=True).save("layers/mask_clean.png")
