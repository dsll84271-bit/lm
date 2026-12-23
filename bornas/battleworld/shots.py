"""Battleworld shot list -> SHOTLIST.md with full copy-paste prompts.

Each shot: (id, kind, image prompt, motion prompt)
  kind V = make a 5 s video clip from the image (free image-to-video site)
  kind S = still image only; it gets camera moves, labels and effects in the edit
Tokens in {CAPS} expand to the fixed style / character text below, so every prompt describes them identically.
Run: python3 bornas/battleworld/shots.py
"""
from pathlib import Path

T = {
    "STYLE": ("2D flat paper-cutout cartoon in the look of a modern adult animated sitcom. Characters have wide rounded-square heads "
              "sitting almost directly on small boxy bodies, huge round white eyes with small brown irises and thin eyelid lines, no nose, "
              "a tiny simple mouth, soft rosy cheeks, simple four-finger hands, soft shading and no black outlines. Backgrounds are soft "
              "stylised low-poly 3D scenery with gentle depth of field and warm cinematic light. Wide 16:9 frame. No text, no captions, no logos."),
    "BABY": "the baby: a newborn swaddled in a cream knitted blanket, light-brown skin, one dark-brown curl of hair on top, big round eyes",
    "TODDLER": "the child: about 1 year old, light-brown skin, messy dark-brown hair with one curl at the front, mustard-yellow knitted jumper",
    "KID": "the child: about 6 years old, light-brown skin, messy dark-brown hair with one curl at the front, mustard-yellow knitted jumper and brown shorts",
    "MUM": "the mother: warm tan skin, long auburn hair in a loose low ponytail, cream blouse under a dark-green wool shawl",
    "DAD": "the father: pale skin, short spiky black hair and a short dark beard, brown leather work vest over a white shirt with rolled-up sleeves",
    "DOOM": ("the god-emperor: a towering ruler in white-and-gold robes over silver armour, a white hooded cloak, a polished silver metal mask "
             "with narrow eye slits and rivets around the edge, a soft halo of light behind him; his real face is never shown"),
    "THOR": ("a police knight: red cape, silver winged helmet, chainmail tunic with two round silver discs on the chest, "
             "holding a big square stone hammer with a short wooden handle"),
    "CITY": ("a steep-roofed old European capital city with dark iron lamps and green banners showing a silver mask emblem, "
             "and on a hill a huge castle built around a colossal tree"),
    "SUN": "the sun in the sky is a man made of fire, flying slowly across the sky and leaving a trail of flame",
    "MOON": "the moon is a giant grey stone head of an ancient giant, eyes closed, floating in a completely starless black sky",
    "KEEP": "Keep every character's face, colours and cartoon style exactly the same as the image. No morphing, no extra limbs, no text.",
}

SHOTS = {
"01_hook": [
 ("01-01", "V", "Wide establishing shot from space: a patchwork planet stitched together from many different worlds (desert, ice, jungle, ocean, glowing cities) with glowing orange seams between the patches, chunks of broken planets drifting nearby, black space with NO stars.",
  "Slow push in toward the planet, the broken chunks drift slowly, the orange seams pulse softly. {KEEP}"),
 ("01-02", "V", "{CITY}, seen at sunrise from a rooftop. {SUN}. Warm orange morning light across the roofs.",
  "The man of fire flies slowly across the sky trailing flames, chimney smoke rises, camera tilts up slightly to follow him. {KEEP}"),
 ("01-03", "S", "Night over the same city. {MOON}. Dark blue light on the rooftops.", ""),
 ("01-04", "V", "A cobbled city street. {THOR} stands on patrol with his hammer, looking stern. Townspeople walk past, avoiding eye contact.",
  "The knight slowly turns his head and narrows his eyes at the camera, his cape moves in the wind. {KEEP}"),
 ("01-05", "V", "The same cobbled street. A small green frog wearing a tiny red cape and a tiny silver winged helmet stands proudly on a barrel, holding a tiny square stone hammer, next to a tall police knight in the same uniform.",
  "The frog puffs out his chest and raises the tiny hammer; the tall knight glances down at him. {KEEP}"),
 ("01-06", "S", "Inside a warm classroom: a wall painting showing a masked god-emperor in white robes creating mountains and seas with glowing hands, painted like an old holy mural.", ""),
 ("01-07", "V", "Medium close-up: {KID} standing outside at night, looking up at an empty starless sky with a worried, curious face.",
  "The child slowly looks up, blinks twice, and frowns a little, puzzled. {KEEP}"),
],
"02_birth": [
 ("02-01", "V", "Inside a small cosy wooden house in the early morning, candlelight and first sunlight. {MUM} sits on the bed holding {BABY}. {DAD} kneels beside them, smiling with relief.",
  "The mother gently rocks the baby, the father wipes his forehead and smiles, the baby blinks. {KEEP}"),
 ("02-02", "V", "Close-up of {BABY} in its mother's arms, eyes wide open for the first time, warm orange light on its face.",
  "The baby slowly opens its eyes wide and wiggles a tiny hand out of the blanket. {KEEP}"),
 ("02-03", "V", "View out of the house window over {CITY} at sunrise. {SUN}.",
  "The fire-man rises slowly over the rooftops, the sky turns brighter orange, light flares. {KEEP}"),
 ("02-04", "V", "{MUM} stands at a wooden window holding {BABY} up toward the glowing sky, back-lit by orange sunlight, proud smile.",
  "The mother lifts the baby a little higher toward the window, the baby squints at the bright light. {KEEP}"),
 ("02-05", "V", "{DAD} stands by the door with a nervous face, not looking at the sun but staring at something on the hill outside.",
  "The father swallows nervously, his eyes slowly widen, he glances back over his shoulder at the mother. {KEEP}"),
 ("02-06", "V", "Low-angle wide shot of a gigantic castle built around a colossal tree on a hill above {CITY}; green banners with a silver mask emblem hang from every tower. Dramatic morning clouds.",
  "Slow dramatic tilt up the castle and tree, banners flap in the wind, birds fly past. {KEEP}"),
 ("02-07", "S", "Inside a huge stone hall: an enormous throne grown out of the trunk and branches of a giant tree, glowing with golden light, empty, with long green banners.", ""),
 ("02-08", "S", "Montage close-up: a gold coin with a riveted metal mask stamped on it, lying on a wooden table.", ""),
 ("02-09", "V", "A city wall covered with painted posters and banners of a silver riveted mask with narrow eye slits; townspeople walk past and bow their heads slightly.",
  "Townspeople walk past and each bow briefly toward the posters; one person stops to straighten a banner. {KEEP}"),
 ("02-10", "V", "Dramatic low-angle shot: {DOOM} stands on a castle balcony against a bright sky, arms open, light radiating behind him.",
  "Light flares behind him, his cloak billows, he slowly raises his hands. {KEEP}"),
],
"03_firstword": [
 ("03-01", "S", "A pile of cute baby toys in a wooden house; one wooden toy is a little knight with a silver metal mask.", ""),
 ("03-02", "V", "{MUM} and {DAD} sit at a rough wooden kitchen table, hands together, eyes closed, saying grace before a simple meal of bread and soup.",
  "Both parents bow their heads and their lips move as if praying, candle flames flicker. {KEEP}"),
 ("03-03", "V", "{MUM} rocks {BABY}, who has just stopped crying, tears still on its cheeks. She sighs with relief and looks up gratefully.",
  "The mother exhales with relief and gives a tired smile, the baby sniffles. {KEEP}"),
 ("03-04", "V", "Close-up of {TODDLER} sitting in a wooden high chair, looking up at its parents, mouth open about to speak.",
  "The toddler takes a breath, points a chubby finger upward and says one word with a big open mouth. {KEEP}"),
 ("03-05", "V", "{MUM} and {DAD} kneel in front of the high chair, shocked and delighted, hands frozen mid-clap.",
  "Both parents gasp and then clap excitedly, the mother covers her mouth with joy. {KEEP}"),
 ("03-06", "V", "Through an open window: two nosy neighbours leaning out of the house across the street, clapping very hard with nervous smiles, glancing around.",
  "The neighbours clap faster and faster while nervously looking left and right down the street. {KEEP}"),
],
"04_bedtime": [
 ("04-01", "V", "A small cosy bedroom at night lit by one candle. {KID} lies in a wooden bed under a patchwork quilt. {MUM} sits on the edge of the bed holding a big old book.",
  "The mother opens the book and starts reading softly, the child pulls the quilt up to its chin. {KEEP}"),
 ("04-02", "S", "A storybook page illustration: complete black emptiness with a single tiny spark of light in the middle.", ""),
 ("04-03", "V", "A storybook page illustration come to life: {DOOM} floating in the void, creating a land, a sea and walls between kingdoms with glowing hands.",
  "Land and sea rise and spread out from the god-emperor's glowing hands, walls rise between the kingdoms. {KEEP}"),
 ("04-04", "V", "Close-up of {KID} in bed, wide awake, raising one finger with a curious question face.",
  "The child sits up a little, raises a finger and tilts its head, asking a question. {KEEP}"),
 ("04-05", "V", "Close-up of {MUM} leaning toward the candle, eyes wide and serious.",
  "The mother blows out the candle quickly; the room goes dark except for moonlight from the window. {KEEP}"),
],
"05_stars": [
 ("05-01", "V", "{KID} stands in a small back garden at night, pointing up at the sky, next to {DAD}, who scratches his head.",
  "The child points upward and looks at the father; the father looks up, shrugs and scratches his head. {KEEP}"),
 ("05-02", "V", "A small village classroom. A strict teacher in grey robes stands in front of a chalkboard, looking confused, as {KID} raises a hand.",
  "The teacher opens her mouth, pauses, shrugs and looks away awkwardly. {KEEP}"),
 ("05-03", "V", "Wide shot of {CITY} at night under a pitch-black sky with no stars at all. {MOON}, huge, gliding slowly behind the castle.",
  "The giant stone head drifts slowly across the sky behind the castle, casting a grey glow on the rooftops. {KEEP}"),
 ("05-04", "V", "Close-up of a gigantic grey stone head floating past, filling the whole sky, seen from below between two rooftops.",
  "The stone head drifts very slowly overhead, dust and small rocks crumble off it and fall. {KEEP}"),
 ("05-05", "V", "{KID} at a bedroom window at night, face pressed to the glass, grey moon-glow on its face.",
  "The child slowly pulls back from the window, closes the curtain and turns away. {KEEP}"),
],
"06_thors": [
 ("06-01", "V", "A busy market street. {KID} holds {MUM}'s hand. Suddenly a huge shadow falls over them as {THOR} steps into frame, towering over the child.",
  "The child looks up slowly, eyes getting wider, and hides behind the mother's leg. {KEEP}"),
 ("06-02", "V", "A long line of police knights marching down a street, all wearing red capes and silver winged helmets and carrying square stone hammers.",
  "The knights march in step toward the camera, capes swaying. {KEEP}"),
 ("06-03", "S", "A young police knight with a red cape, silver winged helmet and square hammer, very proud, chest out.", ""),
 ("06-04", "S", "An old police knight with a long white beard, eye patch, red cape and silver winged helmet, leaning on his square hammer.", ""),
 ("06-05", "S", "A police knight with an alien horse-like skull face, red cape, silver winged helmet and square hammer.", ""),
 ("06-06", "V", "A small green frog wearing a tiny red cape and a tiny silver winged helmet stands on a cobblestone, holding a tiny square hammer, staring seriously up at the camera.",
  "The frog blinks slowly, croaks, and lifts its tiny hammer high. {KEEP}"),
 ("06-07", "V", "A giant hammer resting on a stone in a courtyard, glowing faintly, with a crowd of police knights in red capes standing in a circle around it.",
  "The hammer glows brighter and lightning crackles softly around it. {KEEP}"),
 ("06-08", "V", "A border gate between two kingdoms: a stone arch with a green banner, guarded by two police knights who cross their hammers to block the road.",
  "The two knights cross their hammers with a clank and stare forward. {KEEP}"),
],
"07_school": [
 ("07-01", "V", "A grand stone school building with tall arched windows and green banners with a silver mask emblem. Children in smart green uniforms walk up the steps.",
  "Children walk up the steps in a neat line, the big doors slowly open. {KEEP}"),
 ("07-02", "V", "A crowded school hall. {KID} stands in a line of children. A severe young headmistress in a green uniform points at other children, picking them.",
  "The headmistress points at a child next to our child and nods; our child's face drops. {KEEP}"),
 ("07-03", "V", "{KID} walks home along a cobbled street holding {MUM}'s hand, crying with big tears.",
  "The child sobs and wipes tears, the mother squeezes its hand. {KEEP}"),
 ("07-04", "V", "A school playground. Three children whisper in a huddle, one of them cupping a hand to tell a secret to {KID}.",
  "The children lean in close and whisper, our child's eyes go wide. {KEEP}"),
 ("07-05", "S", "An empty classroom desk by a window, with a small green school bag left on the chair. Dust in the light.", ""),
 ("07-06", "V", "{KID} standing in the playground, no longer crying, eyebrows raised, relieved.",
  "The child stops sniffling, looks at the camera and slowly nods, relieved. {KEEP}"),
],
"08_history": [
 ("08-01", "V", "A village classroom with wooden desks. A teacher points to a big map on the wall showing a patchwork of kingdoms and a giant wall on one edge. {KID} sits at a desk.",
  "The teacher taps the map with a stick; the children copy into their books. {KEEP}"),
 ("08-02", "S", "An old illustrated history book page: a giant stone wall cracking open and a whole kingdom vanishing in dust, with a big date circled.", ""),
 ("08-03", "V", "Close-up of {KID} writing in an exercise book with a pencil, tongue out in concentration.",
  "The child writes carefully, then underlines something twice. {KEEP}"),
 ("08-04", "V", "{MUM} and {DAD} sitting by the fire telling a happy memory, laughing, while {KID} listens.",
  "The parents laugh together and the father gestures as if telling a story from long ago. {KEEP}"),
 ("08-05", "V", "Surreal shot: the masked god-emperor's huge silver glowing hands placing a small glowing light into the heads of sleeping townspeople.",
  "Soft golden light flows from the giant hands into the sleeping people's heads. {KEEP}"),
 ("08-06", "V", "{KID} looks straight into the camera with a knowing, slightly spooked face.",
  "The child slowly turns to look at the camera, eyebrows raised. {KEEP}"),
],
"09_border": [
 ("09-01", "S", "A sunny kingdom of castles and knights in shining armour on green hills, seen across a border river. An old grandmother waves from a cottage.", ""),
 ("09-02", "V", "A road blocked by a stone arch border gate guarded by {THOR}. A wooden sign shows a red cross over a walking figure.",
  "The knight paces slowly in front of the gate, the sign creaks in the wind. {KEEP}"),
 ("09-03", "V", "Night. {DAD} sneaks through tall grass near a river, wearing a dark hood, looking over his shoulder.",
  "The father crouches low and creeps forward, glancing back nervously. {KEEP}"),
 ("09-04", "V", "Inside a cottage, {DAD} hugs an old grandmother tightly, both teary-eyed and smiling.",
  "They hug and rock gently side to side, the grandmother pats his back. {KEEP}"),
 ("09-05", "V", "The family house front door from inside. {MUM} and {KID} sit at the table, frozen, looking at the door.",
  "Three loud knocks shake the door; mother and child flinch and turn their heads. {KEEP}"),
 ("09-06", "V", "{MUM} opens the door: {THOR} fills the whole doorway, silhouetted, his face stern.",
  "The door swings open slowly to reveal the knight, lightning flickers outside. {KEEP}"),
],
"10_shield": [
 ("10-01", "V", "Epic wide shot: a colossal stone wall stretching from horizon to horizon, with watchtowers on top. Fog on the far side.",
  "Very slow aerial drift along the wall, fog rolling over the top. {KEEP}"),
 ("10-02", "V", "Close-up of the wall: its giant stones form the rocky shoulder and sleeping face of a colossal rock giant built into the wall, eyes closed.",
  "The giant stone face breathes slowly; dust trickles from its brow. {KEEP}"),
 ("10-03", "S", "The far side of the wall: thick fog with dozens of glowing eyes and dark silhouettes, nothing clearly visible.", ""),
 ("10-04", "S", "In the far distance, a cold metal landscape with red-eyed robot silhouettes standing in rows.", ""),
 ("10-05", "V", "A swarm of insect silhouettes the size of houses flying over a dark horizon.",
  "The swarm flies slowly across the horizon, wings buzzing. {KEEP}"),
 ("10-06", "V", "{DAD} stands on top of the giant wall wearing a heavy grey cloak and holding a spear, staring out into the fog, wind blowing.",
  "The father pulls his cloak tighter as the wind blows, staring into the distance. {KEEP}"),
 ("10-07", "V", "{KID} at the kitchen table reading a handwritten letter by candlelight, {MUM} behind with hands on the child's shoulders.",
  "The child reads, lips moving, then hugs the letter to its chest. {KEEP}"),
],
"11_court": [
 ("11-01", "V", "{MUM} and {KID} walk hand in hand up enormous stone steps toward giant castle doors, tiny compared to them.",
  "They climb the steps slowly, the huge doors creak open. {KEEP}"),
 ("11-02", "V", "A vast throne room. {DOOM} sits on a throne grown out of the branches of a colossal tree, golden light, rows of police knights in red capes.",
  "The god-emperor slowly turns his masked head toward the camera; light shimmers. {KEEP}"),
 ("11-03", "V", "In the middle of the throne room, two armoured kings in fancy capes fight with swords while a crowd watches.",
  "The two kings clash swords back and forth, the crowd gasps. {KEEP}"),
 ("11-04", "V", "{DOOM} raises one hand from his throne; a beam of green-white light freezes the two fighting kings mid-swing.",
  "The god-emperor raises his hand and both fighters freeze instantly in glowing light. {KEEP}"),
 ("11-05", "V", "A young knight with blond hair steps forward from the crowd with his hand on his heart, head bowed, confessing.",
  "The knight steps forward, bows his head and speaks. {KEEP}"),
 ("11-06", "V", "{MUM} squeezes {KID}'s hand, her face sad and determined, and turns to leave the throne room.",
  "The mother squeezes the child's hand, takes a breath and leads the child away. {KEEP}"),
],
"12_strange": [
 ("12-01", "V", "A desert kingdom: the ground cracks open in an earthquake, revealing a huge ancient metal hatch buried deep in the sand.",
  "The ground shakes and splits, sand pours into the crack, revealing the hatch. {KEEP}"),
 ("12-02", "S", "Portrait of a sorcerer sheriff with a grey goatee, blue tunic, high-collared red cloak and a gold sheriff star badge, standing proudly.", ""),
 ("12-03", "V", "A funeral procession in the city square: people in black hold candles, green banners at half-mast, rain falling.",
  "People walk slowly holding candles, rain falls, a bell swings. {KEEP}"),
 ("12-04", "V", "A regal empress with blonde hair in a white-and-gold gown speaks from a balcony to a crowd, pointing angrily into the distance.",
  "The empress points into the distance and speaks firmly, the crowd murmurs. {KEEP}"),
 ("12-05", "V", "{KID} and {MUM} in the crowd, holding candles, looking up and nodding.",
  "The child and mother nod slowly together, candles flicker. {KEEP}"),
 ("12-06", "S", "Close-up of {DOOM}'s silver mask in shadow, a single green glint in an eye slit.", ""),
],
"13_stars": [
 ("13-01", "V", "{KID} and {MUM} on a rooftop at night looking at a black starless sky. Far away on the horizon, a bright island city glows.",
  "A single tiny point of light appears in the sky above the island, then a few more. {KEEP}"),
 ("13-02", "V", "Wide shot of the night sky over a bright island city: stars appear one by one, then hundreds, then thousands, spreading across the black sky.",
  "Stars pop into existence one by one, faster and faster, until the whole sky is full. {KEEP}"),
 ("13-03", "V", "Close-up of {KID}'s face lit by starlight, mouth open in wonder, stars reflected in its eyes.",
  "The child's mouth slowly opens in wonder and its eyes sparkle. {KEEP}"),
 ("13-04", "S", "A glowing girl made of a swirling galaxy, seen from behind, dissolving into stars over the sea.", ""),
 ("13-05", "V", "{MUM} with tears running down her cheeks, smiling and laughing at the same time, looking up at the stars.",
  "The mother laughs and cries at the same time, wiping a tear. {KEEP}"),
],
"14_war": [
 ("14-01", "V", "A huge army with torches and banners marching across a valley toward the city at dusk.",
  "The army marches forward, torches flicker, dust rises. {KEEP}"),
 ("14-02", "V", "A row of police knights in red capes turn around and raise their square hammers toward a distant castle on a hill, lightning crackling.",
  "The knights turn and raise their hammers in unison, lightning bursts from them toward the castle. {KEEP}"),
 ("14-03", "V", "The colossal living stone wall cracks: a gigantic rock giant pulls itself out of the wall and stands up, rocks falling.",
  "The rock giant slowly pushes itself up out of the wall and stands, boulders tumbling off its shoulders. {KEEP}"),
 ("14-04", "V", "{KID} runs to a window at night, hands on the glass, terrified and hopeful, fires glowing outside.",
  "The child runs to the window and presses its hands on the glass. {KEEP}"),
 ("14-05", "S", "Close-up of {KID}'s face at the window, whispering one word, a tear rolling down.", ""),
],
"15_end": [
 ("15-01", "V", "A colossal cosmic giant in purple armour with a tall horned helmet, as tall as a mountain, looming over the city, stars behind.",
  "The giant slowly turns its head; clouds drift past its chest. {KEEP}"),
 ("15-02", "S", "Inside the giant's glowing head: a small boy in a red-and-blue outfit at the controls, determined.", ""),
 ("15-03", "V", "The colossal tree in the castle grows and twists upward into a giant walking tree creature, smashing through towers.",
  "The tree grows rapidly upward, branches twisting into arms; stone towers crumble. {KEEP}"),
 ("15-04", "V", "On a broken castle balcony, {DOOM} without his halo faces a slim man in a blue suit; they square up with fists raised.",
  "Both raise their fists and step toward each other. {KEEP}"),
 ("15-05", "V", "Close-up of {DOOM}'s mask, his shoulders slumped, defeated, the slim man in blue blurred in front of him.",
  "The god-emperor slowly lowers his head and his shoulders drop. {KEEP}"),
 ("15-06", "V", "{KID} and {MUM} at the window as the whole sky turns pure white.",
  "Bright white light floods everything until the whole frame is white. {KEEP}"),
],
"16_after": [
 ("16-01", "V", "{KID}, now 8, wakes up in an unfamiliar modern bedroom with posters and a lamp, confused.",
  "The child opens its eyes, sits up quickly and looks around in confusion. {KEEP}"),
 ("16-02", "V", "{KID} in pyjamas at a modern apartment window at night looking up at a sky absolutely full of stars.",
  "The child's face lights up slowly; the stars twinkle. {KEEP}"),
 ("16-03", "V", "A floating island with waterfalls pouring off its edges, hovering over a stormy ocean.",
  "The island floats slowly, waterfalls pour into the sea, gulls circle. {KEEP}"),
 ("16-04", "V", "{MUM} and {KID} at the breakfast table in a small modern kitchen. Three knocks on the front door. Both freeze.",
  "Both freeze and turn slowly toward the door. {KEEP}"),
 ("16-05", "V", "{MUM} opens the door: {DAD} stands there in a torn grey cloak, thin, tired, smiling with tears in his eyes.",
  "The door opens, the father smiles with tears, the mother covers her mouth. {KEEP}"),
 ("16-06", "V", "{KID} runs and leaps into {DAD}'s arms; {MUM} hugs them both in the doorway.",
  "The child runs and jumps into the father's arms; the mother joins the hug. {KEEP}"),
],
"17_tag": [
 ("17-01", "V", "A brand-new shining city rising out of mist at dawn, a white-cloaked masked ruler watching from a high tower.",
  "Mist rolls away revealing the city, the ruler's cloak flutters. {KEEP}"),
 ("17-02", "V", "Close-up of {BABY} in a crib by a window, with the first sunrise of a brand-new world glowing outside.",
  "The baby opens its eyes and looks at the window; sunlight creeps across its face. {KEEP}"),
],
}


GUIDE = """
## How to make it (free)

**Step 1: character sheet (do this once).** Paste this into a free image generator that accepts a reference picture
(Google Gemini, ChatGPT or Microsoft Copilot all do on their free plans; daily limits change, so if one runs out, use another):

```
{STYLE} Character reference sheet on a plain light-grey background, full body, front view, evenly spaced, from left to right: {MUM}; {DAD}; {KID}; {THOR}; {DOOM}. Below them: {BABY}, lying in a small wicker basket.
```

Make it a few times and keep the one you like best. **Send it to me before you go on.** It becomes the
reference picture for every other shot. Upload it with each image prompt and add: "Use the attached sheet for the characters."

**Step 2: images.** For each shot, paste the image prompt (and attach the sheet). Make it 16:9 (wide).

**Step 3: video clips (shots marked VIDEO only).** Upload the image to a free image-to-video site
(Kling AI, Hailuo AI or Meta AI have free daily allowances), paste the motion prompt, and pick 5 seconds and 16:9.
Free plans give a few clips a day, so this takes several days. Two things to check on the site's free plan:
whether it adds a watermark, and whether free clips can be used on a monetised channel.

**Step 4: send them to me.** Don't send them through the chat: that squashes them to a tiny size. Put them in a Google Drive folder
called `Battleworld clips`, named by shot number (`02-04.png`, `02-04.mp4`), and tell me. I'll pull them from Drive.

**Start with a test batch: shots 01-01 to 02-10 (the first ~75 seconds).** I'll edit those into a finished section
with the narration, labels and sound first, so we can check the look before you spend days on the rest.

**What I do in the edit:** narration (already made), cutting each clip to its best 2-4 seconds, camera moves on stills,
white labels with arrows ("you", "mum", "dad", "god"), sound effects, music and the end card.

**Rules for the sites:** never type Marvel names in a prompt (Doom, Thor, Galactus...). The sites block them. The prompts
describe the characters instead, which also keeps the designs original.
"""


def x(s):
    for k, v in T.items():
        s = s.replace("{" + k + "}", v)
    return s


def main():
    n = sum(len(v) for v in SHOTS.values())
    nv = sum(1 for v in SHOTS.values() for s in v if s[1] == "V")
    out = [f"# Battleworld: shot list ({n} shots: {nv} video clips, {n - nv} stills)\n"]
    out.append(x(GUIDE))
    out.append("\n## The shots\n\nEvery prompt below is complete. Copy it exactly. The style and character wording is identical in every shot on purpose.\n")
    for ch, shots in SHOTS.items():
        out.append(f"\n## {ch}\n")
        for sid, kind, img, mot in shots:
            out.append(f"\n### {sid}  ({'VIDEO' if kind == 'V' else 'STILL'})\n")
            out.append(f"**Image prompt:**\n\n```\n{x('{STYLE} ' + img)}\n```\n")
            if kind == "V":
                out.append(f"**Motion prompt** (image-to-video, 5 s, 16:9):\n\n```\n{x(mot)}\n```\n")
    Path(__file__).with_name("SHOTLIST.md").write_text("".join(out))
    print(n, "shots,", nv, "video")


if __name__ == "__main__":
    main()
