# Repaint evals

The cases in `evals.json` use the assertions-as-strings format supported by
[agent-skills-eval](https://www.npmjs.com/package/agent-skills-eval).
Optional test fixtures live in `files/`.

Cases 0 through 40 retain their IDs and scenarios. Revised assertions reward
choices that serve the audience, task and project identity. A named product
example can help explain a choice when it answers a concrete question.
Cases 41 through 48 examine original composition, contrast over dynamic
backgrounds, oversimplification, research planning, evidence synthesis,
claim verification and communication across audiences. Cases 42 and 43
check opposite outcomes for the same approved glass treatment under
different contrast evidence. Cases 49 through 51 cover returning to an
interrupted task, informed choice and the difference between perceived trust
and observed task performance.
Cases 52 and 53 check shared tokens across surfaces and semantic dark-theme
overrides.

## Baseline

[baseline.json](baseline.json) records three with-skill runs on `263ffd3`,
each covering 52 cases and 288 assertions. The runs passed 214, 218, and 214
assertions, for a mean pass rate of **74.77%**. The observed range of
**1.39 percentage points** gives a regression floor of **73.38%**. The file
contains the assertion counts used in the comparison and the median
passed/total for each case.

The runs used Claude Code 2.1.357 through the Claude Max subscription,
with `claude-sonnet-5-6` as target, `claude-haiku-5-5` as judge, and
`agent-skills-eval@0.1.1` as the harness. Reproduce with those settings.

## Run

Sign into the Claude CLI. Export `EVAL_SDK` to the absolute path of
`dist/index.js` from an existing `agent-skills-eval@0.1.1` installation.
If it came from `npx`, locate it in the npm cache and verify the package
version before choosing a path.

```bash
find "$(npm config get cache)/_npx" \
  -path '*/node_modules/agent-skills-eval/dist/index.js' -print
export EVAL_SDK=/absolute/path/to/agent-skills-eval/dist/index.js
node -p 'require(process.argv[1]).version' "${EVAL_SDK%/dist/index.js}/package.json"
```

Each invocation runs one with-skill iteration with four cases in parallel.
Use a new workspace when starting a three-run sample.

Run the following from the root of the candidate repository. Set
`REPAINT_EVAL_ROOT` to an existing directory for snapshots and outputs.

```bash
eval_root=$(mktemp -d "${REPAINT_EVAL_ROOT:?Set REPAINT_EVAL_ROOT}/repaint.XXXXXX")
candidate_commit=$(git rev-parse HEAD)
mkdir -p "$eval_root/candidate/repaint"
git archive "$candidate_commit" | tar -x -C "$eval_root/candidate/repaint"

for run in 1 2 3; do
  node evals/run-claude.mjs "$eval_root/candidate/repaint" "$eval_root/candidate-runs" || exit
done
python3 evals/summarize.py \
  --suite "$eval_root/candidate/repaint/evals/evals.json" --commit "$candidate_commit" \
  --baseline evals/baseline.json \
  "$eval_root/candidate-runs"/iteration-{1,2,3} > "$eval_root/candidate.json"
```

After an interrupted run, invoke the runner again against the same snapshot
and workspace until three complete directories exist. Pass exactly those
three `iteration-N` directories to the summarizer. Each must contain both
`provider.json` and `benchmark.json`. For example, if the second attempt
failed and the fourth completed, use `iteration-{1,3,4}` in the command.
Keep generated responses and logs in the run workspace.

To reproduce the baseline, archive `263ffd3` into a separate directory
named `repaint`. Run it three times in a fresh workspace and invoke
`summarize.py` with that snapshot's suite and full commit SHA, omitting
`--baseline`.

## Interpret results

For each run, divide the count of passing assertions by the total assertion
count. The baseline stores the mean of those three rates and their observed
range in percentage points (`noise_band_pp`). Use this empirical range as a
tolerance for run-to-run variation. It comes from three observations.

Subtract the baseline mean from the candidate mean for the same 52 cases
to get `delta_pp`. A delta below `-noise_band_pp` fails the aggregate
regression check. Compare the unrounded values at the threshold.
The summary also reports each case's median passed/total and lists cases
whose median declined. Inspect those cases and their evidence. New cases
pass when the median passed equals total for each new case, which requires
two complete passes in three runs. They have their own results in the
comparison report.

The aggregator checks case and fixture fingerprints and exits with status 1
after writing the report when the overlap score misses the tolerance or a
new case fails. It exits with status 2 when it cannot measure a complete
three-run sample. Rerun an invalid iteration after resolving the underlying
problem. Preserve genuine zero scores with complete grading.

The specialist cases evaluate the agent's output against the supplied
evidence. Scores summarize evaluator judgments on those cases. User
outcomes require appropriately scoped evidence from the interface and its
audience.
