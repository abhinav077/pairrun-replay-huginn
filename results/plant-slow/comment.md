<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 2 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | agents | LCP | 166 ms | 332 ms | +91% (+151 ms) (+72% … +111%) | Regression |
| ⚠️ | agents | FCP | 166 ms | 332 ms | +91% (+151 ms) (+72% … +111%) | Slower |
| ⚠️ | agents | TTFB | 95 ms | 258 ms | +165% (+158 ms) (+121% … +205%) | Slower |

📍 **agents** · LCP +91% (+151 ms) (+72% … +111%), FCP, TTFB → `app/controllers/agents_controller.rb:8` *(in your diff)*, near line 7

🖼️ **agents:** LCP element `table.table.table-striped > tbody > tr > td` (the same on base)

🐢 **agents** · slower on the server: `GET /agents` (`AgentsController#index`, `app/controllers/agents_controller.rb:7`) 84 ms → 247 ms

ℹ️ LCP in "home" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "home" fell with run order on PR only (τ −0.58), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "agents" fell with run order on both sides (τ −0.72 base, −0.75 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "agents" fell with run order on both sides (τ −0.72 base, −0.75 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "agents" fell with run order on both sides (τ −0.67 base, −0.68 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "agent" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "agent" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "agent" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−6% … +6%) | 11.5% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−6% … +6%) | 11.5% |
| ✅ | home | TTFB | −3% (−1 ms) (−11% … +4%) | 18.2% |
| ✅ | home | Main-thread CPU | +1% (+1 ms) (−1% … +4%) | 5.0% |
| ✅ | home | Server CPU | −6% (−3 ms) (−22% … +6%) | 29.0% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 13, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agents | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agents | Main-thread CPU | ±0% (±0 ms) (−3% … +2%) | 5.0% |
| ✅ | agents | Server CPU | −7% (−7 ms) (−22% … +11%) | 31.2% |
| ✅ | agents | Requests in all | 9, unchanged (every run) | any change in every run |
| ✅ | agents | Queries in all | 21, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | agent | LCP | −3% (−4 ms) (−11% … +11%) | 18.4% |
| ✅ | agent | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | agent | FCP | −3% (−4 ms) (−11% … +11%) | 18.4% |
| ✅ | agent | TTFB | −6% (−3 ms) (−22% … +10%) | 33.4% |
| ✅ | agent | Main-thread CPU | −1% (−1 ms) (−4% … +2%) | 5.0% |
| ✅ | agent | Server CPU | −14% (−8 ms) (−28% … +7%) | 31.8% |
| ✅ | agent | Requests in all | 8, unchanged (every run) | any change in every run |
| ✅ | agent | Queries in all | 12, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- agents · open: base `diagnostics/agents-base-130.step-1.png`, PR `diagnostics/agents-pr-131.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `3b4e98ec08ca90afacacda16adc75447fbc95af3` at merge base `3b4e98e`; PR: `1e313538e48927aa9337733b6623f97db4412536` at `1e31353`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 184 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 7 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
