<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 5 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home | TTFB | 44 ms | 51 ms | +16% (+7 ms) (+12% … +21%) | Slower |
| ⚠️ | agent | TTFB | 47 ms | 51 ms | +14% (+7 ms) (+9% … +19%) | Slower |
| ❔ | home | LCP | 108 ms | 120 ms | +9% (+10 ms) (+5% … +14%) | Inconclusive |
| ❔ | home | FCP | 108 ms | 120 ms | +9% (+10 ms) (+5% … +14%) | Inconclusive |
| ❔ | agents | TTFB | 83 ms | 87 ms | +8% (+6 ms) (+1% … +16%) | Inconclusive |
| ❔ | agent | LCP | 108 ms | 112 ms | +7% (+8 ms) (+4% … +10%) | Inconclusive |
| ❔ | agent | FCP | 108 ms | 112 ms | +7% (+8 ms) (+4% … +10%) | Inconclusive |

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.39 base, −0.41 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.39 base, −0.41 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "home" fell with run order on both sides (τ −0.43 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agents" fell with run order on both sides (τ −0.50 base, −0.75 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ CLS in "agents" fell with run order on PR only (τ −0.36), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "agents" fell with run order on both sides (τ −0.50 base, −0.75 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agents" fell with run order on both sides (τ −0.53 base, −0.63 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agent" fell with run order on both sides (τ −0.36 base, −0.45 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agent" fell with run order on both sides (τ −0.36 base, −0.45 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agent" fell with run order on both sides (τ −0.47 base, −0.47 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | Main-thread CPU | +1% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +3% (+2 ms) (−7% … +13%) | 17.5% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 13, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agents | LCP | +3% (+5 ms) (−1% … +7%) | 8.0% |
| ✅ | agents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agents | FCP | +3% (+5 ms) (−1% … +7%) | 10.0% |
| ✅ | agents | Main-thread CPU | +1% (+2 ms) (±0% … +3%) | 5.0% |
| ✅ | agents | Server CPU | +1% (+1 ms) (−8% … +10%) | 15.6% |
| ✅ | agents | Requests in all | 9, unchanged (every run) | any change in every run |
| ✅ | agents | Queries in all | 21, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agent | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agent | Main-thread CPU | −1% (−1 ms) (−2% … ±0%) | 5.0% |
| ✅ | agent | Server CPU | −1% (−1 ms) (−10% … +7%) | 19.6% |
| ✅ | agent | Requests in all | 8, unchanged (every run) | any change in every run |
| ✅ | agent | Queries in all | 12, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open: base `diagnostics/home-base-246.step-1.png`, PR `diagnostics/home-pr-247.step-1.png`
- agent · open: base `diagnostics/agent-base-254.step-1.png`, PR `diagnostics/agent-pr-255.step-1.png`
</details>

<details><summary>How this was measured</summary>

40 pairs (checked at 20, 30 and 40: still unclear at 20 and 30), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `db8da1898526f48b1653295e1435b2fc7debbc39` at merge base `db8da18`; PR: `e3f9aa5bc8424a7fd10078841a4c6fb4e945ee71` at `e3f9aa5`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 182 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 12 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
