# Security

**Rule one:** the client is a display and an input device. It never decides coins, XP, prices, rewards, purchases, happiness, stars or progress. Everything below follows from that rule.

> **Test status:** each control below is covered by headless Lune tests (`tests/specs/security.spec.luau`, `data.spec.luau` and the server playtest in `server_playtest.spec.luau`). None has been tested inside a live Roblox server yet, and no one has attacked it with a real exploit client. See [TESTING.md](TESTING.md).

## 1. Threat model

| Threat | Example | Control |
|---|---|---|
| Forged rewards | Client fires "give me 1,000 coins" | No remote takes an amount. Rewards are computed on the server from server state |
| Forged prices | Client sends its own upgrade cost | `BuyUpgrade` takes only an upgrade id; the server computes the cost and checks the balance |
| Argument abuse | NaN, huge strings, tables, wrong types, extra arguments | Strict per‑remote validators (§2) |
| Remote spam | 10,000 requests a second | Per‑player, per‑remote token buckets (§3) |
| Remote interaction | Triggering a station prompt from across the map | Server distance check on every prompt (§4) |
| Speed hack or teleport | Walking at 100 studs/s; teleporting to a bin | Movement checks with correction (§5) |
| Duplication via rejoin | Join a second server before the first saves | Session‑locked saves (§6) |
| Double grant of a purchase | Receipt retried after a crash | Idempotent receipt ledger (§7) |
| Corrupt or hostile save data | Hand‑edited DataStore record | Versioned migration plus `sanitize()` (§6) |
| Server hang | Server calls into a client that never returns | The server never invokes a client |

## 2. Remotes and validation

All remotes are created by `NetService` and listed in `src/shared/Net/Remotes.luau`. Every client‑to‑server handler goes through one wrapper that applies, in order: the rate limit, then argument validation, then the handler inside `pcall`. A failure in one request can't break the service.

| Remote | Direction | Accepts | Server does |
|---|---|---|---|
| `BuyUpgrade` | C→S function | Upgrade id (one of the known ids) | Computes the cost, checks max level and balance, deducts, applies |
| `ClaimDaily` | C→S function | Nothing | Uses the server's UTC day; once per day |
| `RequestPurchase` | C→S function | Product key (one of the known keys) | Rejects if the id is 0; otherwise asks Roblox to show the purchase prompt |
| `UpdateSettings` | C→S event | Known setting key and boolean | Stores the preference |
| `DropItems` | C→S event | Nothing | Clears the sitter's hands |
| `DataSync`, `Notify`, `Knockback`, `Celebrate`, `ShiftResults` | S→C | n/a | Display only |

Validators (`src/shared/Logic/Validate.luau`) reject wrong types, NaN and infinity, out‑of‑range numbers, empty, oversized or invalid‑UTF‑8 strings, unknown ids and **extra arguments**. Remotes accept only primitives, never tables. Rejections are logged as `[Net] rejected …`: the first 5 per player, then every 50th, so abusers can't flood the log.

Gameplay actions (take, give, soothe) aren't remotes at all. They're ProximityPrompts whose `Triggered` event fires on the server, which then applies the checks in §4.

## 3. Rate limits

Token buckets per player and per remote (`src/shared/Logic/RateLimiter.luau`, values in `Tuning.RateLimits`):

| Remote | Burst | Refill per second |
|---|---|---|
| BuyUpgrade | 6 | 2 |
| ClaimDaily | 3 | 0.5 |
| RequestPurchase | 3 | 0.5 |
| UpdateSettings | 6 | 2 |
| DropItems | 6 | 3 |
| Anything else | 10 | 5 |

Soothing also has a gameplay cooldown: one soothe per 0.6 s per sitter.

## 4. Interactions

- **Reach:** a prompt trigger is accepted only if the sitter's HumanoidRootPart is within `MaxInteractDistance` (14 studs, plus half the baby's size, or +4 for stations). The prompt's own range is 10 studs, so there's slack for lag but not for remote use.
- **State:** BabyBrain rejects deliveries that don't match the open request and can't be rewarded twice for one request. Soothing only works during a tantrum.
- **Carrying:** the server tracks what each sitter holds. The client's `Held` attribute is a read‑only mirror for the UI.

## 5. Movement checks

`AntiCheatService` samples every character every 0.5 s using `src/shared/Logic/MovementCheck.luau`.

- The allowance is the sitter's server‑known walk speed × 1.4 tolerance, plus 6 studs of slack. Falling isn't limited.
- **A single sample more than 4× over the allowance is corrected at once** (teleport).
- Smaller excesses add strikes; 3 strikes inside 10 s cause a correction (speed hack).
- A correction is a quiet teleport back to the last valid position. Nobody is kicked: a lag spike costs at most a small rubber‑band.
- Tantrum knockback grants a 2 s grace window so a launched sitter isn't corrected.

Corrections are logged as `[AntiCheat] corrected …`.

**Bug found and fixed (2026‑12‑14):** before the teleport rule, a single teleport of any size was never corrected. Strikes reset quickly, so one jump got through. The headless playtest found it; see [BUG_REGISTER.md](BUG_REGISTER.md) BUG‑002.

This is deliberately conservative. Movement checks are a second line of defence; the economy is protected by server authority, not by catching cheaters. Fly and noclip detection isn't built yet (see the roadmap).

## 6. Persistence

- **Session locks** (`src/server/Data/SessionStore.luau`): a server takes a lock with `UpdateAsync` before loading a player. Another server must wait, and only takes over a lock older than 30 minutes (a crashed server). `save()` refuses to write if this server no longer owns the lock, so stale servers can't overwrite newer data. Transient errors are retried with backoff. If loading fails, the player is sent back with a "please rejoin" message, and **no default data is ever saved over their real data**.
- **Versioned schema** (`src/shared/Logic/SaveSchema.luau`): saves carry a version (currently 2). `migrate()` only moves forward one version at a time. Data from a newer version is refused rather than overwritten. `sanitize()` runs after every load: it clamps numbers, drops unknown ids and repairs wrong types.
- **Saving:** autosave every 60 s, on leave (then the lock is released) and on shutdown through `BindToClose`.
- **Client view:** the client receives a reduced copy of the save, without the receipt ledger or funnel bookkeeping.

## 7. Purchases

`MonetizationService` sets `MarketplaceService.ProcessReceipt`:

1. Unknown product: return `NotProcessedYet`, log `[Monetization] unknown product`.
2. Player not loaded: return `NotProcessedYet` so Roblox retries later.
3. PurchaseId already in the player's ledger: return `PurchaseGranted` without granting again.
4. Otherwise grant, record the PurchaseId in the ledger (last 100 kept), save, and only then return `PurchaseGranted`. If anything fails, return `NotProcessedYet`.

Game pass ownership is checked on the server with `UserOwnsGamePassAsync`. All product ids are 0 until the founder creates them; a 0 id disables purchasing everywhere.

**Policy:** no paid random items, no paid luck, no paid power. If paid random items are ever added, Roblox requires them to be gated with `PolicyService:GetPolicyInfoForPlayerAsync` (`ArePaidRandomItemsRestricted`) and odds disclosed. The current design has none, so there's nothing to gate. See [MARKET_RESEARCH.md](MARKET_RESEARCH.md) §3.

## 8. Analytics and privacy

- Analytics go through `AnalyticsService` on the server only (`src/server/Services/Telemetry.luau`), wrapped in `pcall` and skipped in Studio. No personal data is logged beyond what Roblox attaches itself.
- There's no chat, no free text input and no user‑generated content, so there's no text filtering surface. If text input is added, it must go through `TextService:FilterStringAsync`.

## 9. Before any public release

- [ ] Run the Studio checklist in [TESTING.md](TESTING.md) §5, including a two‑client local server test.
- [ ] Try the remotes with a real exploit‑style test client in a private place (fire every remote with junk; spam; teleport).
- [ ] Turn on **Enable Studio Access to API Services** only in a test place, never pointed at the live DataStore.
- [ ] Check the Roblox experience settings: allowed devices, age guidelines questionnaire, voice/chat settings.
- [ ] Re‑read the Roblox monetisation policies that apply on the launch date.
