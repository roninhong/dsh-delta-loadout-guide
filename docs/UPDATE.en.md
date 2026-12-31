# Updating the Delta Force loadout purchase guide

The page, its snapshot and these instructions travel in one package. Normally the page only displays its saved snapshot and **never fetches automatically**. Clicking **更新数据 / Update data** at the top right asks the plugin's own Host service to fetch DerGame's tabular market data and recalculate under the bundled catalog. Conversation-driven updates remain available: the agent **first reads the local requirement record `data/requirements.json` and the current strategy in `data/strategy.json`**, then researches current prices, recalculates and replaces the data under those rules. Neither path needs an account, key or new agent tool.

**Manual refresh feature (1.0.2):** the top-right button calls the same-origin Host endpoint `POST /dsh-delta-loadout-guide/api/guide`. The Host reads the DerGame gun, helmet, chest-rig, backpack and nine attachment subtype tables, fills compatible parts omitted by the 100-row category cap by exact name, requires one consistent `updateTime` for the whole round, and recalculates with the four-gun compatibility catalog plus eight allowed practical containers in `data/catalog.json`. A successful round writes `data/guide.json` and `data/refresh-state.json` and returns the compiled result to the current page in the POST response. While working, the button is disabled and its glyph spins; success refreshes the header timestamp and every plan and shows a green status; network, data or calculation failures return a specific message and leave every file untouched. On mount the page reads any saved guide through the same endpoint (`GET`) and falls back to the compiled snapshot when the Host is unavailable. The button deliberately does **not** rewrite `client.js`: saving a client bundle while the Host is live can trigger client HMR and reset the panel to Conversation. Only a manual build refreshes that fallback snapshot. There is no timer, background refresh or automatic fetch. The POST accepts no URL, script or price parameters and requires the same-origin manual-action header. This button refreshes DerGame prices and combat values only; compatibility, container attributes, thresholds and user preferences still use their reviewed sources.

**1.0.2 local end-to-end check (2026-12-30 10:09):** clicking the button in the live DSH page disabled it as “Updating…”. The Host recorded a refresh of about 0.6 seconds; then the page stayed open, the header changed to `2026/12/30 10:09`, the plan source changed to “抓取 2026-12-30 10:09:12”, and green status “已更新为最新行情” appeared. That round made 17 queries (including four name lookups); all 171/171 compatible attachments had quotes; the result was still 10 plans / 81 steps with costs and readiness values identical to the 19:44 baseline. Both `guide.json` and `refresh-state.json` were persisted. This exercises the success path; offline failure preserving files and same-origin/missing-action-header rejection are covered by the offline test.

**UI revision (1.0.1):** the top-right hero now shows a page-level **Updated / 更新时间** line. It takes the latest `updatedAt` across all plans in the bundled snapshot, not the build time, and is omitted when there are no plans. The initial baseline was `2026-12-29T19:44:02+08:00`; after the 1.0.2 real button test the delivered snapshot has `2026-12-30T10:09:12+08:00`, shown as `2026/12/30 10:09`. Each plan card keeps its own footer timestamp.

The initial **2026-12-29 fourth update (tabular-market edition)** took **both `value.new` and `combat_value` from DerGame's tabular API responses** (source update **2026-12-29 19:36:32**, captured **19:43:00–19:44:02 UTC+8**), normalized into `market-table-2026-12-29.json` (823 items, 820 with both price and valuation). It no longer pages through all Orzice listings. The price meaning was spot-checked against DFLoadout.gg's hourly lowest listing (M700 120,000; XCOG 14,800); this is a buy-listing/table price, not Orzice's “current traded price”. The baseline guide `updatedAt` was **2026-12-29T19:44:02+08:00**; after the real 1.0.2 button test the delivered `data/guide.json` and `client.js` use **2026-12-30T10:09:12+08:00** with unchanged prices and plans. Strategy was updated **2026-12-29T19:46:06+08:00**. There are **2 modes, 10 plans and 81 purchase steps**; single-gun, no armor, purple chest rig, blue/purple practical backpacks, and save/carry endpoints remain. Only 14 allowed containers' capacities/modifiers come from Orzice public details (no prices). See [README](../README.md), [frontier evidence](../data/sources/frontier-2026-12-29.json) and [logic](LOGIC.zh.md).

## Current strategy (read before every update; do not revert)

`data/strategy.json` (`updatedAt: 2026-12-29T19:46:06+08:00`) records the user's preferences:

- **No body armor**: do not buy, list or count it.
- **Only Confidential / Top Secret are shown**: the `normal` page is deleted and must not be recreated or written into the requirements record.
- **Worn gear and colors**: one helmet, one purple grade-4 chest rig and one blue or purple grade-3/4 backpack, plus no armor. The old second-revision picks are obsolete. Four purple chest rigs are considered. For practical looting, the recommended backpack pool is blue GA野战背包 (20 cells), purple GT1户外登山包 (25, −1% move), purple D2战术登山包 (24, −1%) and purple 野战徒步背包 (24, −2%). Reviews flag 生存战术背包 (28 nominal cells but fragmented), MAP (limited layout) and Rainforest (long silhouette) as poor carry choices; they remain permitted colors in raw data but are excluded from the practical endpoint set.
- **Helmet price first, hearing second**: among helmets with a hearing bonus, pick the lowest current reference price; only at equal price prefer more hearing. The selected item remains `户外棒球帽（破损）` (Outdoor Baseball Cap, damaged): DerGame table price **7,000**, valuation 6,400, +10% hearing. Damage does not remove the headset effect.
- **Strong guns**: the S12 third-party T0 pool remains K437, K416, SR-25, M700 (third-party reference, not an official ranking). **Exactly one gun is used in every plan** because every threshold has a feasible single-gun solution. This leaves the second primary slot free for loot. The low thresholds pick M700; Top Secret picks K437. Fall back only if a future single gun cannot meet the threshold.
- **Attachments are allowed to fill readiness**: every part must have a current DerGame-table `value.new` and `combat_value`, and its gun ID must appear in `weaponIds` in the DFTTK v3 SOL library (dataset `20261210-midseason-balance.1`). At most one part per gun per category: muzzle, barrel, stock, magazine, handguard, scope, foregrip, rearGrip, functional. DFTTK is used only for compatibility.
- **Two objectives**: lower entry cost and larger carry-out capacity. For each threshold keep the cheapest feasible plan at each total cell count, then retain only points that add capacity as cost rises. Publish two endpoints: **省钱** = cheapest practical-pool plan above the buffered planning line; **多带出** = maximum practical total cells (45 = GIR 20 + GT1 Outdoor 25), cheaper combo if tied. Buffer lines: Confidential 115000 / 200000; Top Secret 557000 / 606000 / 788000. These are planning parameters, not official thresholds.

Reuse this strategy when the user simply says “update”. Change it only when the user changes their preferences, or a game update changes compatibility, and document the change.

## Local requirement record (read first; do not look up thresholds again)

`data/requirements.json` is the local baseline for verified numeric readiness thresholds, recorded at 2026-12-25 14:41 UTC+8:

- **Confidential**: Zero Dam / Layali Valley 112,500; Space City / Brakkesh 187,500.
- **Top Secret**: Brakkesh 550,000; Space City 600,000; Tide Prison 780,000.

**Normal Zero Dam has no verified numeric threshold and is deliberately not written into this record.** Its page has also been deleted from the guide per user request; do not recreate the tab or copy any invented Normal minimum into the record.

When the user only says “update”, reuse the recorded Confidential and Top Secret tiers to set `target`; there is no need to search the guides again. Prices are not cached, so still fetch current prices and recalculate items and totals. Re-check the requirement record only when the user asks to review thresholds, a game version or official notice changes them, or the in-game loadout screen disagrees with the record. If re-checked, update `data/requirements.json` (values, `recordedAt`, sources and notes) and align the guide's `target` and source links. The JSON's `sourceRefs` match `sources[].id`; threshold disagreements (for example 110,000 versus 112,500) are documented in `notes`.

## 1. Locate the package

Use the installed copy's details/installation record or the copy in the working directory. Edit only this package; do not change DSH profile configuration or other plugins. To move the feature to another computer, copy the **entire directory** (including `client.js`, `data/`, `tools/`, `docs/` and the manifest files), not just the JSON. The prebuilt `client.js` makes the page and current snapshot usable on the other computer immediately.

## 2. Replace the snapshot in `data/guide.json`

Keep `"schemaVersion": 1` and replace stale results rather than appending to them.

- `currencyLabel`: the display name of the unit used by every `price`, such as `哈夫币`. It must match the sources.
- `modes[]`: `{ id, name, plans }`. `id` must be unique and match `[a-z0-9][a-z0-9_-]*`; the current guide contains only `confidential` and `top-secret` (the normal page is deleted). `name` is the displayed mode name. `plans: []` is valid when there is no verified data.
- `plans[]`: `{ id, target, updatedAt, priceSources, items }`. `id` is unique within its mode and follows the same id pattern. `target` is free text describing the actual loadout target; the page displays it verbatim and does not compute it. `updatedAt` is the actual price lookup time in ISO 8601 **with a timezone**, for example `2026-12-25T15:30:00+08:00`; never substitute build time or today's date for an unknown lookup time.
- `priceSources`: at least one `{ label }`, optionally with an absolute `http://` or `https://` `url`. It is the source for that plan's prices.
- `items`: at least one `{ name, readiness, price }`, ordered exactly as the user should buy them. `readiness` is the non-negative integer DerGame `combat_value`; `price` is the non-negative integer DerGame table `value.new` for that purchase line in `currencyLabel` units. Both are third-party references. If one line covers several identical items, split it into separate steps or make the quantity explicit and put the line totals in both numeric fields. Never use estimates or placeholders.

**Use the refreshed DerGame market table, not the old full Orzice crawl.** `POST https://dergame.cn/api/Items/search` returns tab-separated-style JSON batches by gear/attachment category; backfill names beyond the 100-row cap. Raw files: `dergame-2026-12-29.json`, `dergame-attachments-2026-12-29.json`, `dergame-missing-parts-2026-12-29.json`; normalized `market-table-2026-12-29.json` has 820 rows with price+valuation (source `updateTime` 2026-12-29 19:36:32, fetched 19:43–19:44). `value.new` agrees with DFLoadout.gg's hourly lowest listing in spot checks (M700 120,000; XCOG 14,800). Do not mix Orzice's “current traded price” with this purchase/listing reference: XCOG's Orzice value was about 47,261 in the 12-28 snapshot. Do not give unverified new/renamed items guessed values.

**Container attributes only:** read the 14 allowed chest rigs/backpacks from Orzice public item-detail pages; save capacities/modifiers to `orzice-containers-2026-12-29.json`. Those pages gate prices behind login now; this flow uses them only for capacities/modifiers, not prices. No private tokens or browser credentials are stored. DFTTK is compatibility-only.

For the current revision: fix the policy helmet; use one of four purple chest rigs and one backpack from the practical-layout pool; no armor; no Normal page. For each strong gun, combine the bare gun with at most one priced compatible part per category into a Pareto frontier of `(table price, table combat_value)`. Combine with worn gear; for each cell capacity retain the cheapest feasible plan, then keep points that increase capacity as price rises. Publish two endpoints per threshold: `省钱` (cheapest) and `多带出` (maximum 45 cells: GIR + GT1 Outdoor). Titles read `tier · 省钱/多带出 → combat_value战备·cells格`; the table shows item, readiness, price and difference=readiness−price, with totals. Current full frontiers are in `data/sources/frontier-2026-12-29.json`; actual gun×part excerpts are in `compatibility-used-2026-12-29.json`. Earlier armored, dual-gun and old-price snapshots are superseded.

Do **not** write `total`, `totalReadiness`, `totalDifference` or per-item `difference`. The builder derives `total = Σ items[].price`, `totalReadiness = Σ items[].readiness`, each row's `difference = readiness − price`, and `totalDifference = totalReadiness − total`, then embeds them into `client.js`. Unknown fields are rejected and an empty plan/item list is invalid. The page displays four columns **Purchase item | Readiness value | Price | Difference** plus three totals; positive differences are highlighted as “readiness above price” (not profit). If current prices cannot be verified for a mode, leave its `plans` as `[]`.

For shape only (values such as `0` and the example date are placeholders):

```json
{
  "schemaVersion": 1,
  "currencyLabel": "哈夫币",
  "modes": [{
    "id": "confidential",
    "name": "机密",
    "plans": [{
      "id": "confidential-example",
      "target": "Describe the actual loadout target",
      "updatedAt": "2026-01-01T12:00:00+08:00",
      "priceSources": [{ "label": "Source name", "url": "https://example.com/source" }],
      "items": [{ "name": "First item in purchase order", "readiness": 0, "price": 0 }]
    }]
  }]
}
```

## 3. Recalculate and rebuild

From the package directory run:

```text
node tools/build.mjs
```

Node.js 18+ is required. The builder uses only Node built-ins, needs no `npm install`, makes no network requests and reads no account data. Before writing anything it validates the JSON, rejects unknown fields and missing values, checks unique ids, timestamp format, non-negative integer `readiness` and `price` values, and HTTP(S)-only source URLs. It computes `total`, `totalReadiness`, every row's `difference`, and `totalDifference`, generates the new `client.js` and compiles it to check syntax. On failure it reports the field and leaves the existing `client.js` untouched. On success it prints mode, plan and step counts. Do not hand-edit generated fields or totals.

## 4. Apply and move the snapshot

If the installed copy links to this source directory, reload/re-enable the plugin or bundle on the DSH Plugins page after the build so the profile recomposes and republishes the client bundle; refresh the page if needed. Client HMR may also have delivered the changed bundle to open pages automatically. If installation copied files, update that installed copy with the rebuilt package or reinstall the whole package; refreshing alone cannot update a different stale copy.

**Actual installation state observed on 2026-12-25:** the Creator produced two separate copies, not links. The source package is in the workspace under `.dsh-created-plugins/<id>`; the runtime loads `$DSH_PROFILE_DIR/created-plugins/<id>` (on this machine `DSH_PROFILE=desktop`, under the user's `.dsh/profiles/desktop/created-plugins/`). After rebuilding only the workspace copy, the page still showed old data. Sync the whole updated package to the runtime copy and compare hashes, including `index.js`, `lib/` (the Host refresh route), `client.js`, `package.json`, `data/catalog.json`, the rest of `data/`, `tools/build.mjs`, `README.md` and `docs/`; then reload the plugin in the host. If the UI returns to Conversation, reopen **卡战备购买图** from the left sidebar. On any computer, compare runtime copy and source before assuming a link.

When copying to another computer, include the whole updated package (`index.js`, `lib/`, `client.js`, `data/catalog.json` and the rest of `data/`); it displays its snapshot without running Node there, and the page button runs on the bundled Host service. Node.js 18+ is needed only when manually rebuilding after editing `data/guide.json`. All builder paths are relative to the package root, so there is no path setting, credential or key to migrate.

## Limits

The page is offline until the user clicks **Update data**; it has no automatic or scheduled price requests. On a successful manual refresh the Host contacts only DerGame's fixed endpoint. The delivered guide `updatedAt` is **2026-12-30 10:09:12 UTC+8** from the real button test (initial baseline was 2026-12-29 19:44:02), not render time or the strategy edit time (19:46:06); a later successful button refresh replaces it with that round's end time. Prices and combat values come from DerGame's table (`value.new` and `combat_value`; source update 19:36:32) and are third-party references, not official fill guarantees. Some value may differ from Orzice's traded-price definition; the table buy/listing definition was checked against DFLoadout samples. Cell counts/modifiers come from Orzice public item details; they are upper bounds for chest rig + backpack, excluding pockets/safe box. Actual extraction depends on loot shapes, luck and survival. The practical pool excludes notoriously fragmented/large-silhouette bags from public reviews; this is a judgment filter, not an official rating, and no item-by-item packing solver was run. `priceSources` lists DerGame price table, DerGame valuation, threshold basis and (where relevant) DFTTK compatibility; UI label stays “价格来源”. No armor, cheap damaged headset, and single gun are user preferences, not combat-strength guarantees. If a later refresh cannot verify anything, do not present old plans as fresh. Disabling/uninstalling removes only this plugin's sidebar entry/page/styles/dictionary and leaves other plugins, pages and conversations untouched.
