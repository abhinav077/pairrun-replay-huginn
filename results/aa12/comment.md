<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.43 base, −0.69 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.43 base, −0.69 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "home" fell with run order on both sides (τ −0.49 base, −0.48 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agents" fell with run order on both sides (τ −0.65 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ CLS in "agents" rose with run order on PR only (τ +0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "agents" fell with run order on both sides (τ −0.65 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agents" fell with run order on both sides (τ −0.63 base, −0.56 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agent" fell with run order on both sides (τ −0.71 base, −0.66 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agent" fell with run order on both sides (τ −0.71 base, −0.66 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agent" fell with run order on both sides (τ −0.53 base, −0.74 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−2 ms) (−8% … +2%) | 6.1% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −2% (−2 ms) (−8% … +2%) | 10.0% |
| ✅ | home | TTFB | −4% (−2 ms) (−11% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | +1% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | −6% (−3 ms) (−15% … +8%) | 19.2% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 13, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agents | LCP | +5% (+8 ms) (−6% … +14%) | 15.9% |
| ✅ | agents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agents | FCP | +5% (+8 ms) (−6% … +14%) | 15.9% |
| ✅ | agents | TTFB | +6% (+6 ms) (−9% … +25%) | 28.3% |
| ✅ | agents | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | agents | Server CPU | +6% (+7 ms) (−8% … +22%) | 25.2% |
| ✅ | agents | Requests in all | 9, unchanged (every run) | any change in every run |
| ✅ | agents | Queries in all | 21, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agent | LCP | −4% (−4 ms) (−8% … ±0%) | 6.2% |
| ✅ | agent | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agent | FCP | −4% (−4 ms) (−8% … ±0%) | 10.0% |
| ✅ | agent | TTFB | −7% (−3 ms) (−14% … −1%) | 10.9% |
| ✅ | agent | Main-thread CPU | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| 🟢 | agent | Server CPU | −13% (−7 ms) (−17% … −8%) | 10.0% |
| ✅ | agent | Requests in all | 8, unchanged (every run) | any change in every run |
| ✅ | agent | Queries in all | 12, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at merge base `3b4e98e`; PR: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at `3b4e98e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 128 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 7 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
