"""Cast of "What if Galactus was your dad?" in the pk style. Original designs inspired by the character."""
from pk import *  # noqa: F401,F403
import pk

mat("helm", "#d4b0ff", "#7d4bc2", "#2a1150", rim="#7fe3ff", rim_a=.8)
mat("helmD", "#9d74da", "#4e2a86", "#1a0a38", rim="#7fe3ff", rim_a=.6)
mat("armor", "#a9c3ff", "#3b5fd4", "#111a55", rim="#9ff0ff", rim_a=.75)
mat("gskin", "#fff3ee", "#dcc3bd", "#8a6874", rim="#9ff0ff", rim_a=.55)
rad("iris_gal", [(0, "#ffffff", 1), (.3, "#b6f6ff", 1), (.7, "#2fa8ff", 1), (1, "#0a2a72", 1)])
rad("core", [(0, "#ffffff", 1), (.25, "#c9f7ff", 1), (.6, "#38b6ff", .8), (1, "#38b6ff", 0)])
rad("eyeglow", [(0, "#9ff3ff", .9), (1, "#2fa8ff", 0)])


def galactus_bust(P="gal"):
    """Galactus from the chest up. Head centre at (0,0); ~1300 px tall with fins. Rig groups:
    {P}-head (tilt; origin at the neck), {P}-fins, eyes/brows/mouths as in pk, {P}-core (chest glow), {P}-glow (eye glow)."""
    out = ""
    # ---- shoulders and chest (drawn first, behind the head)
    chest = shaded("M-470,520 C-470,330 -330,250 -150,235 L150,235 C330,250 470,330 470,520 L470,700 L-470,700 Z", "armor")
    chest += shaded("M-120,240 L120,240 L95,700 L-95,700 Z", "helmD")                         # central band
    chest += g(f"{P}-core", ell(0, 400, 85, 85, "url(#core)") + ell(0, 400, 30, 30, "#ffffff", 'opacity=".9"'))
    for sx in (-1, 1):
        chest += shaded(f"M{sx * 160},250 C{sx * 300},180 {sx * 520},220 {sx * 560},380 C{sx * 520},430 {sx * 380},420 {sx * 230},360 Z", "helm", rim=sx > 0)
        chest += shaded(f"M{sx * 250},300 C{sx * 360},270 {sx * 480},300 {sx * 520},370 C{sx * 430},380 {sx * 330},370 {sx * 250},330 Z", "armor", rim=sx > 0)
    chest += shaded("M-175,150 C-175,260 175,260 175,150 L175,260 C90,300 -90,300 -175,260 Z", "helmD")   # collar
    out += g(f"{P}-chest", chest)
    head = ""
    # ---- fins (behind helmet)
    fins = ""
    for sx in (-1, 1):
        d = (f"M{sx * 128},60 L{sx * 150},-420 C{sx * 154},-500 {sx * 190},-560 {sx * 236},-575 "
             f"C{sx * 248},-520 {sx * 250},-470 {sx * 245},-420 L{sx * 228},40 Z")
        fins += shaded(d, "helm", rim=sx > 0)
        fins += f'<path d="M{sx * 168},-430 L{sx * 160},20" stroke="#2a1150" stroke-width="10" opacity=".35" filter="url(#blur2)"/>'
        fins += f'<path d="M{sx * 214},-520 L{sx * 205},10" stroke="#e9d2ff" stroke-width="6" opacity=".35" filter="url(#blur2)"/>'
    head += g(f"{P}-fins", fins)
    # neck
    head += shaded("M-80,120 L80,120 L95,250 L-95,250 Z", "gskin", rim=False)
    head += soft(0, 150, 90, 30, "#3a2440", .5, "blur12")
    # ---- face
    face = ("M0,-120 C70,-120 118,-90 122,-40 C128,10 126,60 112,108 C100,150 70,178 0,184 "
            "C-70,178 -100,150 -112,108 C-126,60 -128,10 -122,-40 C-118,-90 -70,-120 0,-120 Z")
    head += shaded(face, "gskin")
    head += soft(0, 160, 80, 22, "#6a4a5a", .35, "blur12")                     # under-lip/chin shade
    for sx in (-1, 1):
        head += soft(sx * 80, 60, 26, 55, "#8a6874", .35, "blur12")             # cheek hollows
        head += soft(sx * 52, -40, 40, 14, "#5a3a50", .55, "blur5")             # deep brow shadow
    head += eye(P, "L", -52, -20, 26, 19, 14, "iris_gal", "#cdb2b0", lash="#2a1a2a", lid=.28)
    head += eye(P, "R", 52, -20, 26, 19, 14, "iris_gal", "#dcc3bd", lash="#2a1a2a", lid=.28)
    head += g(f"{P}-glow", ell(-52, -20, 46, 34, "url(#eyeglow)", 'style="mix-blend-mode:screen"') +
              ell(52, -20, 46, 34, "url(#eyeglow)", 'style="mix-blend-mode:screen"'), extra='opacity=".55"')
    # nose
    head += soft(10, 20, 14, 50, "#8a6874", .35, "blur5")
    head += f'<path d="M-22,58 Q0,74 22,58 Q14,48 0,52 Q-14,48 -22,58 Z" fill="#9a7a84" opacity=".7" filter="url(#blur2)"/>'
    head += ell(-6, 10, 5, 22, "#fff6f2", 'opacity=".55" filter="url(#blur2)"')
    # mouth
    head += g(f"{P}-mouth", mouths(P, 0, 112, 64, lip="#7a4a5a", inside="#3a1020", tongue="#a0525e"))
    # ---- helmet over the face: dome + cheek guards with the face opening cut out
    helm = ("M-150,140 C-170,40 -175,-60 -150,-130 C-120,-210 -60,-240 0,-240 C60,-240 120,-210 150,-130 "
            "C175,-60 170,40 150,140 L112,135 C120,70 122,0 116,-50 C108,-80 70,-88 30,-86 L0,-60 L-30,-86 "
            "C-70,-88 -108,-80 -116,-50 C-122,0 -120,70 -112,135 Z")
    head += shaded(helm, "helm")
    head += shaded("M-30,-86 L0,-60 L30,-86 L40,-150 L0,-200 L-40,-150 Z", "armor")              # crest plate
    head += ell(0, -140, 10, 18, "#c9f7ff", 'opacity=".85" filter="url(#blur2)"')
    head += f'<path d="M-120,-160 C-80,-215 80,-215 120,-160" fill="none" stroke="#f1e2ff" stroke-width="8" opacity=".35" filter="url(#blur2)"/>'
    # brows on top of the helmet edge shadow
    for sd, sx in (("L", -1), ("R", 1)):
        bd = f"M{sx * 18},-46 Q{sx * 55},-64 {sx * 92},-50 L{sx * 90},-38 Q{sx * 55},-48 {sx * 20},-34 Z"
        head += g(f"{P}-br{sd}", f'<path d="{bd}" fill="#3a2440"/>')
    out += g(f"{P}-head", head, extra='style="transform-origin:0px 200px"')
    return out
