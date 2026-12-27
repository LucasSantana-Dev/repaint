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

## Run

The current runner uses the Claude CLI subscription and
`agent-skills-eval@0.1.1`. Install and sign into the Claude CLI. Export
`EVAL_SDK` to the absolute path of `dist/index.js` from that package
version. Each invocation runs the with-skill condition once with four cases
in parallel. Use an empty workspace for each three-run sample.

From the root of the candidate repository, set `REPAINT_EVAL_ROOT` to an
existing directory for disposable snapshots and outputs, then run:

```bash
eval_root=$(mktemp -d "${REPAINT_EVAL_ROOT:?Set REPAINT_EVAL_ROOT}/repaint.XXXXXX")
base_commit=$(git rev-parse 263ffd3)
candidate_commit=$(git rev-parse HEAD)
mkdir -p "$eval_root/base/repaint" "$eval_root/candidate/repaint"
git archive "$base_commit" | tar -x -C "$eval_root/base/repaint"
git archive "$candidate_commit" | tar -x -C "$eval_root/candidate/repaint"

for run in 1 2 3; do
  node evals/run-claude.mjs "$eval_root/base/repaint" "$eval_root/base-runs" || exit
done
python3 evals/summarize.py \
  --suite "$eval_root/base/repaint/evals/evals.json" --commit "$base_commit" \
  "$eval_root/base-runs"/iteration-{1,2,3} > "$eval_root/baseline.json" || exit

for run in 1 2 3; do
  node evals/run-claude.mjs "$eval_root/candidate/repaint" "$eval_root/candidate-runs" || exit
done
python3 evals/summarize.py \
  --suite "$eval_root/candidate/repaint/evals/evals.json" --commit "$candidate_commit" \
  --baseline "$eval_root/baseline.json" \
  "$eval_root/candidate-runs"/iteration-{1,2,3} > "$eval_root/candidate.json"
```

Replace the tracked [baseline.json](baseline.json) with the measured baseline
after all three base runs complete and the summary succeeds. Use the recorded
Git revision, harness settings and exact target and judge model IDs for
reproduction. Keep generated responses and logs in the run workspace.

## Interpret results

For each run, divide the count of passing assertions by the total assertion
count. The baseline stores the mean of those three rates and their observed
range in percentage points (`noise_band_pp`). Use this empirical range as a
tolerance for run-to-run variation. It comes from three observations.

Compare the candidate mean for the same 52 cases to the baseline mean.
A drop larger than `noise_band_pp` fails the aggregate regression check.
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
