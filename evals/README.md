# Repaint evals

The 52 cases in `evals.json` use the assertions-as-strings format supported by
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

## Run

Run from the repository root. Supply `OPENROUTER_API_KEY` through your
credential manager for a model run.

```bash
# Load the suite and validate its structure against an unreachable endpoint
NOKEY=x npx agent-skills-eval@0.1.1 . --strict --base-url http://127.0.0.1:1/v1 --api-key-env NOKEY

# Run the full benchmark, including the baseline arm
npx agent-skills-eval@0.1.1 . \
  --target z-ai/glm-4.6 --judge openai/gpt-4.1-mini \
  --base-url https://openrouter.ai/api/v1 --api-key-env OPENROUTER_API_KEY \
  --concurrency 4 --workspace <dir>
```

## Interpret results

`baseline.json` records historical results for an earlier 25-case suite.
Changes to sampling and scoring break comparability with that aggregate,
even where case IDs recur. The historical variance estimate applies to its
own runs. Record a fresh baseline and estimate variation across repeated
runs of the 52-case suite before using score changes to judge regressions.

Use the same prompts, assertions, target model, judge model and settings
when comparing runs. Inspect each failed assertion and its evidence.
A tool stall, unavailable fixture or missing browser can affect the
measurement. Classify those failures separately and rerun affected cases.

The specialist cases evaluate the agent's output against the supplied
evidence. Scores summarize evaluator judgments on those cases. User
outcomes require appropriately scoped evidence from the interface and its
audience.
