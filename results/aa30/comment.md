<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 4 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home | TTFB | 51 ms | 58 ms | +11% (+5 ms) (+5% … +17%) | Slower |
| ❔ | home | LCP | 130 ms | 138 ms | +5% (+6 ms) (+1% … +9%) | Inconclusive |
| ❔ | agent | LCP | 128 ms | 140 ms | +10% (+13 ms) (+6% … +14%) | Inconclusive |
| ❔ | agent | FCP | 128 ms | 140 ms | +10% (+13 ms) (+6% … +14%) | Inconclusive |
| ❔ | agent | TTFB | 53 ms | 59 ms | +15% (+8 ms) (+8% … +24%) | Inconclusive |

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.39 base, −0.42 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.39 base, −0.42 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "home" fell with run order on both sides (τ −0.46 base, −0.39 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agents" fell with run order on both sides (τ −0.57 base, −0.61 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agents" fell with run order on both sides (τ −0.57 base, −0.61 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agents" fell with run order on both sides (τ −0.58 base, −0.63 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "agent" fell with run order on base only (τ −0.41), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "agent" fell with run order on base only (τ −0.41), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: TTFB in "agent" fell with run order on both sides (τ −0.39 base, −0.34 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +5% (+6 ms) (+1% … +9%) | 10.0% |
| ✅ | home | Main-thread CPU | −2% (−2 ms) (−4% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−11% … +10%) | 18.6% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 13, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agents | LCP | +2% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | agents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agents | FCP | +2% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | agents | TTFB | +4% (+4 ms) (−3% … +11%) | 15.2% |
| ✅ | agents | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | agents | Server CPU | −1% (−1 ms) (−8% … +6%) | 14.8% |
| ✅ | agents | Requests in all | 9, unchanged (every run) | any change in every run |
| ✅ | agents | Queries in all | 21, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agent | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agent | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | agent | Server CPU | +4% (+3 ms) (−6% … +14%) | 19.4% |
| ✅ | agent | Requests in all | 8, unchanged (every run) | any change in every run |
| ✅ | agent | Queries in all | 12, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open: base `diagnostics/home-base-246.step-1.png`, PR `diagnostics/home-pr-247.step-1.png`
</details>

<details><summary>How this was measured</summary>

40 pairs (checked at 20, 30 and 40: still unclear at 20 and 30), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at merge base `3b4e98e`; PR: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at `3b4e98e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 198 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 11 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
