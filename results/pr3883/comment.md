<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ LCP in "home" fell with run order on base only (τ −0.37), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on base only (τ −0.37), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: TTFB in "home" fell with run order on both sides (τ −0.37 base, −0.38 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agents" fell with run order on both sides (τ −0.60 base, −0.47 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agents" fell with run order on both sides (τ −0.60 base, −0.47 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agents" fell with run order on both sides (τ −0.58 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "agent" fell with run order on both sides (τ −0.36 base, −0.56 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agent" fell with run order on both sides (τ −0.36 base, −0.56 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agent" fell with run order on both sides (τ −0.48 base, −0.61 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +3% (+4 ms) (−3% … +9%) | 9.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +3% (+4 ms) (−3% … +9%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−5% … +6%) | 10.7% |
| ✅ | home | Main-thread CPU | −1% (±0 ms) (−3% … +1%) | 5.0% |
| ✅ | home | Server CPU | +3% (+1 ms) (−9% … +12%) | 16.5% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 13, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agents | LCP | +2% (+4 ms) (−4% … +7%) | 10.6% |
| ✅ | agents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agents | FCP | +2% (+4 ms) (−4% … +7%) | 10.6% |
| ✅ | agents | TTFB | +3% (+2 ms) (−7% … +11%) | 17.0% |
| ✅ | agents | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | agents | Server CPU | −1% (−1 ms) (−10% … +8%) | 18.2% |
| ✅ | agents | Requests in all | 9, unchanged (every run) | any change in every run |
| ✅ | agents | Queries in all | 21, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agent | LCP | ±0% (±0 ms) (−5% … +6%) | 9.1% |
| ✅ | agent | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agent | FCP | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | agent | TTFB | +4% (+2 ms) (−3% … +12%) | 14.7% |
| ✅ | agent | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | agent | Server CPU | −5% (−3 ms) (−14% … +5%) | 17.9% |
| ✅ | agent | Requests in all | 8, unchanged (every run) | any change in every run |
| ✅ | agent | Queries in all | 12, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

40 pairs (checked at 20, 30 and 40: still unclear at 20 and 30), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `876111ee6f9153925f05a3994f11d649234fec02` at merge base `876111e`; PR: `c3d97aa435b9fde1946a8e252e6b75c084b81304` at `c3d97aa`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 224 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 11 min 18 s · raw samples: `result.json in the pairrun-results artifact`
</details>
