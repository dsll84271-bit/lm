# Bug register

Severity: **S1** breaks the game, data or economy · **S2** a feature is wrong or exploitable · **S3** minor or polish · **Risk** not confirmed, needs checking.

## Open

| ID | Sev | Area | Description | Found by | Next step |
|---|---|---|---|---|---|
| RISK‑001 | Risk | Whole client | Only one Studio screenshot so far (HUD, guide beam, hint and babies appear). Menus, results, effects, phone sizes and gamepad are still unseen. | Review; first Studio run 15 Dec | Studio checklist ([TESTING.md](TESTING.md) §5) |
| RISK‑002 | Risk | Types | `--!strict` code hasn't been type‑checked (no command‑line checker here). There may be type errors that Studio will show. | Review | Studio Script Analysis |
| RISK‑003 | Risk | Audio | `rbxasset://sounds/electronicpingshort.wav`, `action_jump_land.mp3` and `swoosh.wav` in FxController are believed to ship with the Roblox client but weren't verified. A missing sound fails quietly. | Review | Listen in Studio; replace with uploaded original sounds if needed |
| RISK‑004 | Risk | Physics | Tantrum knockback (`AssemblyLinearVelocity` on the client) and walking around 6–9‑stud babies haven't been tried with real physics. Babies are non‑colliding; sitters walk through them. | Review | Studio play test; tune knockback strength |
| RISK‑005 | Risk | Data | Real DataStore behaviour (throttling, `UpdateAsync` limits) was only simulated with an in‑memory store. | Review | Private test place with API Services |
| RISK‑006 | Risk | Balance | All upgrades can be maxed in about 6–8 hours of play (simulated). That may be too fast for long‑term retention. | Economy sim | Add cosmetic sinks; check real data ([ECONOMY.md](ECONOMY.md) §5) |
| BUG‑003 | S3 | UX | The friends coin bonus works on the server but isn't shown anywhere on screen, so players can't see the reward for playing with friends. | Docs review | Show a "+20% friends" chip in the HUD |
| BUG‑004 | S3 | UX | No Esc shortcut to close the menu (Roblox reserves Esc for its own menu). Keyboard players use the ✕ button or press B/J again. | Review | Accept, or add a keyboard shortcut that isn't reserved |

## Fixed

| ID | Sev | Area | Description | Found by | Fix |
|---|---|---|---|---|---|
| BUG‑001 | S2 | Analytics | Funnel step 1 (**Joined**) was never logged, so every funnel report would have been missing its first step. | Headless server playtest | `DataService` logs Joined after a successful load. Playtest checks steps 1–4 are each logged once |
| BUG‑002 | S2 | Anti‑cheat | A **single teleport of any distance was never corrected**: strikes needed three bad samples inside the window, so one big jump passed. An exploiter could teleport to a station or baby. | Headless server playtest | `MovementCheck` corrects at once when one sample is more than 4× the allowance (`Tuning.Movement.TeleportFactor`). Unit test and playtest added |
| BAL‑001 | S2 | Balance | Shifts were too easy: a sitter who served every request *eventually* still got ★★★ on every shift, so speed didn't matter. | Economy sim | Happiness now drains while a request is open (0.9/s); babies scale per sitter and per shift; rewards retuned |
| BUG‑005 | S3 | Tools | The economy sim counted deliveries to shiny babies as shinies found (overcounting about 5×). | Sim review | Counts unique shiny babies |
| BUG‑006 | S3 | Visuals | Babies kept their last walking direction when standing still, often with their faces turned away from the sitters. | Blender render review | A baby with a request turns toward the nearest sitter. Playtest checks the facing |
| BUG‑008 | S2 | UI | The coin icon 🪙 (a newer emoji) drew as nothing in Studio, so the coin counter showed a bare number. 🤍 and 🧼 were also newer emoji at risk. | Founder's first Studio run | Replaced with 💰, 🛁 and "Bond 2/5 💖💖"; a test now blocks emoji at U+1F90C and above |
| BUG‑007 | S3 | UX | Toasts of kind `phase` ("Day complete!") had no colour of their own. | Docs review | Added a `phase` colour to ToastController |
| LINT‑001 | S3 | Code | Unused `NetService` variable in PlayerService; identical `if` branches in DaycareService prompt refresh. | Selene | Removed; restructured |
