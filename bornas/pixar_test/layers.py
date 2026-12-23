"""Split one Pixar-style still into animatable layers.

src.png -> layers/{bg,wolf,baby,sorc}.png (RGBA), plus clean.png (text removed).
Tools: Depth Anything V2 Small (depth.npy, from depth.py), rembg BiRefNet mask,
LaMa ONNX inpainting (Carve/LaMa-ONNX, Apache-2.0).
"""
import numpy as np, cv2, onnxruntime as ort
from PIL import Image
from huggingface_hub import hf_hub_download

L = "layers/"
src = np.array(Image.open("src.png").convert("RGB"))
H, W = src.shape[:2]
depth = np.load(L + "depth.npy")
fg = np.array(Image.open(L + "mask_birefnet-general.png").convert("L")) > 127

sess = ort.InferenceSession(hf_hub_download("Carve/LaMa-ONNX", "lama_fp32.onnx"),
                            providers=["CPUExecutionProvider"])


def lama512(img, mask):
    """img HxWx3 uint8, mask HxW bool, both resized to 512 for the net."""
    h, w = mask.shape
    i = cv2.resize(img, (512, 512), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    m = (cv2.resize(mask.astype(np.uint8) * 255, (512, 512)) > 0).astype(np.float32)
    out = sess.run(None, {"image": i.transpose(2, 0, 1)[None], "mask": m[None, None]})[0][0]
    out = out.transpose(1, 2, 0)
    if out.max() <= 1.5:
        out = out * 255
    return cv2.resize(np.clip(out, 0, 255).astype(np.uint8), (w, h), interpolation=cv2.INTER_CUBIC)


def inpaint(img, mask, box=None, feather=6):
    """Inpaint `mask` inside crop `box`=(x0,y0,x1,y1) (whole image if None)."""
    x0, y0, x1, y1 = box or (0, 0, W, H)
    crop, mc = img[y0:y1, x0:x1], mask[y0:y1, x0:x1]
    if not mc.any():
        return img
    fill = lama512(crop, mc)
    a = cv2.GaussianBlur(mc.astype(np.float32), (0, 0), feather)
    a = np.maximum(a, mc)[..., None]
    out = img.copy()
    out[y0:y1, x0:x1] = (crop * (1 - a) + fill * a).astype(np.uint8)
    return out


def dil(m, r):
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    return cv2.dilate(m.astype(np.uint8), k) > 0


# 1. baked-in title text + speech bubble
r, g, b = [src[..., i].astype(int) for i in range(3)]
green = (g > 170) & (r < 170) & (b < 110) & (g - r > 60)
text = np.zeros_like(green)
text[:200] = green[:200]
text = dil(text, 26)
white = (r > 215) & (g > 215) & (b > 215)
n, lab, st, _ = cv2.connectedComponentsWithStats(white.astype(np.uint8))
bubble = np.zeros_like(white)
for k in range(1, n):
    x, y, w, h, a = st[k]
    if a > 20000 and 900 < x + w / 2 < 1400 and y < 420:
        bubble |= lab == k
bubble = dil(cv2.morphologyEx(bubble.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((25, 25))) > 0, 10)
# bubble tail and black outline: fill holes of the bubble shape
cnts, _ = cv2.findContours(bubble.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
bfill = np.zeros((H, W), np.uint8)
cv2.drawContours(bfill, cnts, -1, 1, -1)
bubble = dil(bfill > 0, 6)

clean = src
rem = text.copy()
for x0 in range(0, W, 400):  # native-res tiles along the title band, each continues the last
    x0 = min(x0, W - 512)
    clean = inpaint(clean, rem, (x0, 0, x0 + 512, 512))
    rem[:, : x0 + 400] = False
bx = np.argwhere(bubble)
cy, cx = bx.mean(0).astype(int)
x0, y0 = int(np.clip(cx - 256, 0, W - 512)), int(np.clip(cy - 256, 0, H - 512))
clean = inpaint(clean, bubble, (x0, y0, x0 + 512, y0 + 512))
Image.fromarray(clean).save("clean.png")

# 2. split the foreground into characters
fgc = cv2.morphologyEx(fg.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5)))
n, lab, st, cen = cv2.connectedComponentsWithStats(fgc)
sorc = np.zeros((H, W), bool)
blob = np.zeros((H, W), bool)
for k in range(1, n):
    if st[k][4] < 3000:
        continue
    (sorc if cen[k][0] > 1100 else blob)[lab == k] = True
# the title sat on top of the wolf's head: extend the wolf straight up over it
# where the title covered the wolf's head, use a second BiRefNet pass on the text-free image
fg2 = np.array(Image.open(L + "mask_clean.png").convert("L")) > 127
top = np.zeros((H, W), bool); top[:260, :900] = True
blob = (blob & ~(text & top)) | (fg2 & top)
baby = blob & (depth > 0.66)
baby = cv2.morphologyEx(baby.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9)))
n, lab, st, _ = cv2.connectedComponentsWithStats(baby)
baby = lab == (1 + np.argmax(st[1:, 4]))
baby = cv2.morphologyEx(baby.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((21, 21))) > 0
wolf = blob & ~baby


def soft(m, s=1.2):
    return (cv2.GaussianBlur(m.astype(np.float32), (0, 0), s) * 255).astype(np.uint8)


def rgba(img, m):
    return Image.fromarray(np.dstack([img, soft(m)]))


# 3. plates: wolf with the baby removed, background with everyone removed
yx = np.argwhere(baby)
y0, x0 = yx.min(0)
y1, x1 = yx.max(0)
wolfplate = inpaint(clean, dil(baby, 12), (0, max(0, y0 - 60), min(W, x1 + 80), H), feather=4)
magic = (g > 150) & (g - r > 70) & (g - b > 40)
magic[:230] = False; magic[:, :900] = False
magic = dil(magic, 10)
Image.fromarray(magic.astype(np.uint8) * 255).save(L + "m_magic.png")
bg = inpaint(clean, dil(blob | sorc | magic, 18), None, feather=8)

rgba(wolfplate, blob).save(L + "wolf.png")   # wolf layer keeps the baby area filled
rgba(clean, baby).save(L + "baby.png")
rgba(clean, sorc).save(L + "sorc.png")
Image.fromarray(bg).save(L + "bg.png")
for nm, m in [("m_baby", baby), ("m_wolf", wolf), ("m_sorc", sorc), ("m_text", text | bubble)]:
    Image.fromarray(m.astype(np.uint8) * 255).save(L + nm + ".png")
print("ok", baby.sum(), wolf.sum(), sorc.sum())
