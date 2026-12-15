# Monster Sitters: Game Design Document

**Version:** 0.1 (prototype scope marked ✅ = in code now and covered by headless tests, 🔜 = designed, not built). Nothing has been tried in Roblox Studio yet; see [TESTING.md](TESTING.md).
**Working title:** *Monster Sitters* (no Roblox game by this name found in research. **Verify title and trademark before publishing.** Alternative for A/B testing: *Babysit a Monster!*)
**Tagline:** *Babysit giant baby monsters with friends before the tantrums start!*

---

## 1. Identity

**Fantasy:** you're a sitter at the Big Little Daycare, where the babies are monsters and every monster baby is three times your height. They're adorable. They're also one missed snack away from a room‑shaking tantrum.

**Pillars**
1. **Readable chaos.** Every problem shows as a big icon bubble over a baby. Anyone can understand it within 10 seconds; mastering it takes much longer.
2. **Positive‑sum co‑op.** Strangers help each other because everyone benefits from happy babies. Nothing is stolen.
3. **Befriend, don't buy.** Every monster, rare variant and bond level is earned by caring. Money buys looks and parties, never luck or power.
4. **Funny, not scary.** Tantrums are slapstick: bouncing players, flying plush, wailing babies. No horror, no punishment that hurts.

**What makes it hard to clone:** the fun is in the *tuning* (need timing, patience curves, tantrum knockback feel, species personalities), plus original characters with personality. The premise alone doesn't capture that.

## 2. Target audience

- **Core:** ages 9–15 who play Adopt Me!, Work at a Pizza Place, Brookhaven and Grow a Garden (creature care, co‑op jobs).
- **Secondary:** friend groups and siblings looking for a party game (private servers); older players who like Overcooked‑style optimisation (3‑star mastery).
- **Parents:** a wholesome caring premise with no gacha and no stealing, which suits Roblox's age‑check era.
- **Platform mix:** assume mobile first (touch), then PC, then console. Every interaction uses ProximityPrompts, which handle touch, keyboard and gamepad natively.

## 3. Core gameplay loop

```
            ┌──────────────── SHIFT (3 min) ────────────────┐
 Baby shows │ need bubble → grab item at station → deliver │ → happy hearts, coins, bond
            │         ↑ ignore it too long → TANTRUM ↓      │
            │   stomp shockwaves knock sitters, drop items  │
            │   → hold "Soothe" (stacks with friends)       │
            └───────────────────────┬───────────────────────┘
                                    ▼
          SHIFT RESULTS: average happiness → ★☆☆–★★★ → payout
                                    ▼
          INTERMISSION (25 s): buy upgrades · read Journal · breathe
                                    ▼
          Next shift: more babies, new species unlock (5 shifts = 1 Day)
```

**Meta loop (days and weeks):** bond with species → Journal levels → per‑species coin bonus; rank up → cosmetics; complete the Journal (including shiny variants); daily streak; Monster of the Day.

### Needs and items ✅

The bubble shows the icon of the item the baby wants.

| Need | Item (bubble icon) | Station |
|---|---|---|
| Hungry | Species food: 🐟 Fish Snack, 🍓 Berries, 🍬 Rock Candy, 🌶️ Chili | Fish, Berry, Candy and Chili Bins |
| Sleepy | 🛏️ Blankie | Blankie Shelf |
| Bored | ⚽ Bouncy Ball | Toy Chest |
| Messy | 🛁 Bubble Sponge | Bath Bucket |

Icons use older emoji only: newer ones (such as 🪙) don't draw in Roblox, which a Studio test showed.

- A baby has at most **one request at a time**. A patience bar under the bubble drains from green to red, and the baby turns to face the nearest sitter while it waits.
- **Waiting drains happiness** (−0.9 per second while a request is open), so a fast sitter scores better than one who gets there eventually.
- Delivering early (first half of patience) earns a **speed bonus**.
- A **Blanket** puts the baby to sleep (no requests for 12 s). **Ball** makes it bounce happily; **Sponge** makes bubbles.
- You carry one item (two with *Big Pockets*). Getting hit by a stomp **drops your items**.

### Tantrums ✅
When patience runs out, the baby throws a tantrum (5–8 s depending on species): −30 happiness, and a stomp shockwave every 2 s (radius depends on species) that knocks sitters back and makes them drop held items. Any sitter can **hold Soothe**; each soothe cuts the remaining tantrum time by the sitter's *Lullaby* power (4 s, +1 s per level), so several sitters soothing together end it fast. That's a natural co‑op moment. A tantrum that runs out without being soothed costs another −10 happiness.

### Shift scoring ✅
Stars come from the average happiness of the babies at shift end: ≥80 → ★★★, ≥60 → ★★, ≥40 → ★, below that no stars. There's no fail state, by design, for a young audience.

## 4. Species (v0.1 roster) ✅

| Species | Look | Food | Personality (tuning) | Unlocks |
|---|---|---|---|---|
| **Blub** | Round blue water blob with one curl | 🐟 Fish | Clingy: requests often; small tantrum | Shift 1 |
| **Mossling** | Green fuzzy pup with leaf ears | 🍓 Berries | Patient: long patience, loves naps | Shift 1 |
| **Pebble** | Grey rock toddler, tiny crown of pebbles | 🍬 Rock Candy | Slow to ask, **huge** tantrum radius | Shift 2 |
| **Ember** | Orange fire pup with a flame tuft | 🌶️ Chili | Messy: wants baths (to cool down) | Shift 3 |
| **Puff** | Pink‑white cloud baby | 🍓 Berries | Floaty, sleepy, very short tantrums | Shift 4 |
| **Zap** | Yellow electric bunny | 🍬 Rock Candy | Bored a lot, impatient | Shift 5 |
| **Glimmer** (rare) | Crystal baby | Random food each request | 3× bond; ~4% of arrivals from Shift 4 | Shift 4+ |

**Shiny variants** ✅ (any species, ~2% of arrivals): gold tint plus sparkles, 3× bond, separate Journal tick. Free gameplay luck only, **never purchasable**.

**Monster of the Day** ✅: one species picked deterministically from the UTC date; it arrives more often and gives 2× bond. A reason to check in daily that's never mandatory.

## 5. First 60 seconds ✅ (onboarding funnel step in brackets)

| Time | What happens | Design intent |
|---|---|---|
| 0–12 s | Spawn in the daycare. A short first intermission (12 s) with the hint *"Baby monsters arrive when the shift starts. Keep them happy!"* [1 Joined] | No menus, no loading wall |
| 12–20 s | Babies arrive. A **guide beam** points from you to the station for the nearest request, which glows (Highlight). Hint: *"A baby wants 🐟! Grab it from the Fish Bin (press E)."* (the key word changes for touch and gamepad) | Point to the verb; don't explain it |
| 20–30 s | Player presses the prompt at the glowing station → item in hand [2 First pickup] | Single‑button interaction on every device |
| 30–40 s | The beam re‑points to the baby with the matching bubble → **Give** → heart burst and coin pop [3 First delivery] | Reward within the first minute |
| 40–60 s | Next requests appear; the guide keeps pointing at the most useful target. Pressing Give without the right item shows *"Blub wants 🐟 Fish Snack!"* | The first decision appears naturally |

## 6. First five minutes

- **~1–3 min:** first tantrum → the guide points at it: *"💢 Tantrum! Hold E next to it to soothe it."* Several sitters soothing together end it faster (first co‑op lesson).
- **~3 min:** shift ends → results window (stars, payout) [4 First shift]. Hint: *"You can afford an upgrade! Open the 🛒 Shop (B / Y)."* The first upgrade is affordable after one shift by design ([ECONOMY.md](ECONOMY.md)) [5 First upgrade]. The guide switches off after the first shift.
- **~3.5 min:** the Journal (J / DPad‑Up) shows met species as models and unmet ones as silhouettes. 🔜 A prompt to open it automatically.
- **~5 min:** Shift 2 brings Pebble and its giant tantrum, the first "oh no" clip moment. The player now knows every verb.

## 7. Progression ✅

| System | Scope | Notes |
|---|---|---|
| **Coins** | Persistent soft currency | From deliveries, soothes, shift payouts, daily streak |
| **Upgrades** | Persistent | Zoomies Sneakers (speed), Gentle Hands (faster prompts), Lullaby (soothe power), Charm (+coins %), Big Pockets (carry 2) |
| **Sitter Rank** | Persistent, from XP | Unlocks cosmetic hats 🔜 and titles |
| **Monster Journal** | Persistent | Per‑species bond (levels 1–5 at 5/15/35/70/120 bond); each level adds +4% coins on deliveries to that species; shiny tick |
| **Daycare Day** | Per server session | 5 shifts per Day; species unlock across the Day; Day‑complete bonus |

**Skill development:** routing (grab the food for the baby whose patience runs out first), anticipation (Pebble's tantrum radius: pre‑position or flee), team play (one sitter on soothing duty, one on pantry runs), and mastery (three‑starring a full Day at high player counts).

## 8. Multiplayer & social

- One shared daycare per server (max 10 players). The baby count scales with players, so solo play works and groups get chaos ✅.
- **Co‑op soothing** stacks ✅.
- **Friends bonus:** +10% coins per friend in the same server (max +30%) ✅. This directly rewards *intentional co‑play*, a ranked discovery signal.
- **Party Treats** (developer product): the buyer gifts the **whole server** +50% coins for 3 minutes, with a public thank‑you ✅ (scaffold; product ID to be configured).
- **Private servers** for friend groups 🔜 (Roblox setting; recommend a low price).
- Leaderstats: ⭐ stars earned, 🏅 rank ✅.
- 🔜 Emotes ("Thanks!", "Help!"), sitter roles badges, daycare decoration voting.

## 9. Economy (summary)

Single soft currency (Coins). Sources: deliveries, soothes, shift payouts, daily streak. Sinks: upgrades (geometric costs), cosmetics 🔜. No currency sold for Robux at launch. Full tables and simulated pacing are in [ECONOMY.md](ECONOMY.md).

## 10. Visual identity

- **Style:** chunky soft toybox. Saturated pastels, rounded shapes, big eyes, primitive‑built characters (balls and rounded blocks), so the whole game renders without uploaded meshes ✅. The Blender pipeline exports each monster as FBX (`assets/meshes`) for a later MeshPart upgrade, and makes concept renders (`assets/renders`).
- **Palette:** warm cream floor, mint and peach walls, sky‑blue accents; each species owns a hue. UI uses one rounded font (Fredoka One / `Enum.Font.FredokaOne`) and big emoji icons with text labels (colour‑blind safe).
- **Readability:** need bubbles are large, always on top, with a patience bar; the bubble outline pulses gold when you're holding the item it wants. Tantrum babies get an angry face, bounce and shake (shake is off with Reduce Motion).

## 11. Controls

| Action | Keyboard/mouse | Touch | Gamepad |
|---|---|---|---|
| Move/jump | WASD/Space | Thumbstick/jump button | Left stick/A |
| Take / Give / Soothe | **E** (ProximityPrompt) | Tap the prompt | **X** |
| Drop held items | **Q** or Drop button | Drop button | **DPad‑Down** |
| Shop | **B** or button | Button | **Y** |
| Journal | **J** or button | Button | **DPad‑Up** |
| Close panel | ✕ button, or B/J again | ✕ button | **B** |

Esc is reserved by Roblox for its own menu, so it doesn't close our panel.

## 12. Replayability

Species mixes per shift, player‑count scaling, random request order, rare and shiny arrivals, Monster of the Day, star mastery, and content drops of new species (each a new mechanic) 🔜.

## 13. Content roadmap (post‑prototype)

1. **Room 2: The Splash Room** (water babies, puddle slipping) 🔜
2. **Special guests:** "Royal Baby" VIP with picky needs 🔜
3. **Seasonal events:** "Monster Holiday Party" decorations and limited cosmetic hats 🔜
4. **Daycare decorating:** cosmetic sink, servers vote on the theme 🔜

See [ROADMAP.md](ROADMAP.md).

## 14. Ethical monetisation (summary)

Allowed: cosmetics (hats, trails, sitter outfits), private servers, *Party Treats* (a social gift), an optional Supporter pass (cosmetic).
**Never:** paid random items, paid luck, coins for Robux at launch, paid power, energy timers, FOMO countdown purchases, or pressure dialogs.
See [LAUNCH_STRATEGY.md](LAUNCH_STRATEGY.md) §Monetisation and [SECURITY.md](SECURITY.md) §Purchases.
