<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | agents | TTFB | 106 ms | 106 ms | +10% (+11 ms) (−8% … +26%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ LCP in "home" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "home" fell with run order on base only (τ −0.68), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "agents" fell with run order on both sides (τ −0.64 base, −0.63 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agents" fell with run order on both sides (τ −0.64 base, −0.63 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agents" fell with run order on both sides (τ −0.61 base, −0.65 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "agent" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "agent" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "agent" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−7% … +8%) | 10.3% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−7% … +8%) | 10.3% |
| ✅ | home | TTFB | −1% (−1 ms) (−14% … +10%) | 18.4% |
| ✅ | home | Main-thread CPU | −1% (−1 ms) (−4% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−13% … +18%) | 22.2% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 13, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agents | LCP | +4% (+7 ms) (−7% … +14%) | 14.8% |
| ✅ | agents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agents | FCP | +4% (+7 ms) (−7% … +14%) | 14.8% |
| ✅ | agents | Main-thread CPU | ±0% (±0 ms) (−2% … +3%) | 5.1% |
| ✅ | agents | Server CPU | +6% (+7 ms) (−8% … +22%) | 23.6% |
| ✅ | agents | Requests in all | 9, unchanged (every run) | any change in every run |
| ✅ | agents | Queries in all | 21, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agent | LCP | −2% (−2 ms) (−10% … +7%) | 13.8% |
| ✅ | agent | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agent | FCP | −2% (−2 ms) (−10% … +7%) | 13.8% |
| ✅ | agent | TTFB | +3% (+1 ms) (−11% … +13%) | 18.4% |
| ✅ | agent | Main-thread CPU | −1% (−1 ms) (−6% … +2%) | 6.3% |
| ✅ | agent | Server CPU | +3% (+1 ms) (−18% … +25%) | 36.1% |
| ✅ | agent | Requests in all | 8, unchanged (every run) | any change in every run |
| ✅ | agent | Queries in all | 12, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at merge base `3b4e98e`; PR: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at `3b4e98e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 235 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 7 min 53 s · raw samples: `result.json in the pairrun-results artifact`
</details>
