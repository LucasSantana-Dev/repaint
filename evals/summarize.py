"""Summarize three complete with-skill runs of the Repaint evaluation suite."""

import argparse
import hashlib
import json
import math
import re
import statistics
from datetime import datetime
from fractions import Fraction
from pathlib import Path

SETTINGS = {
    "harness": "agent-skills-eval@0.1.1",
    "provider": "claude-max-cli",
    "mode": "with_skill",
    "concurrency": 4,
    "runs": 3,
}
INCOMPLETE_GRADING = (
    "judge omitted this assertion result",
    "judge returned unparseable response:",
)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def load_suite(path):
    suite = read_json(path)
    if suite["skill_name"] != "repaint":
        raise ValueError(f"{path}: expected the repaint suite")
    cases = {}
    fingerprints = {}
    root = path.parent.parent.resolve()
    for case in suite["evals"]:
        case_id = case["id"]
        key = str(case_id)
        if type(case_id) is not int or case_id < 0 or key in cases or "name" in case:
            raise ValueError(f"{path}: expected unique numeric IDs without name overrides")
        assertions = case["assertions"]
        if not isinstance(assertions, list) or not assertions or any(
            not isinstance(text, str) or not text.strip() for text in assertions
        ):
            raise ValueError(f"{path}: invalid assertions in eval-{case_id}")
        fixtures = {}
        for name in case.get("files", []):
            fixture = (root / name).resolve()
            if not fixture.is_relative_to(root):
                raise ValueError(f"{path}: fixture outside the suite directory")
            fixtures[name] = hashlib.sha256(fixture.read_bytes()).hexdigest()
        payload = json.dumps([suite.get("defaults"), case, fixtures], sort_keys=True)
        cases[key] = assertions
        fingerprints[key] = hashlib.sha256(payload.encode()).hexdigest()
    if not cases:
        raise ValueError(f"{path}: empty suite")
    return cases, fingerprints


def read_grading(directory, assertions):
    output = (directory / "outputs" / "response.txt").read_text(encoding="utf-8").strip()
    if not output or output.startswith("ERROR:"):
        raise ValueError(f"{directory}: missing response or target error")
    grading = read_json(directory / "grading.json")
    results = grading["assertion_results"]
    if len(results) != len(assertions):
        raise ValueError(f"{directory}: assertion count mismatch")
    for result, expected in zip(results, assertions):
        if result["text"] != expected or type(result["passed"]) is not bool:
            raise ValueError(f"{directory}: unexpected assertion text or status")
        evidence = result["evidence"]
        if not isinstance(evidence, str) or not evidence.strip() or evidence.startswith(INCOMPLETE_GRADING):
            raise ValueError(f"{directory}: incomplete judge grading")
    passed = sum(result["passed"] for result in results)
    total = len(assertions)
    summary = grading["summary"]
    if (
        (summary["passed"], summary["failed"], summary["total"]) != (passed, total - passed, total)
        or not math.isclose(summary["pass_rate"], passed / total, abs_tol=1e-12)
    ):
        raise ValueError(f"{directory}: inconsistent grading summary")
    return passed


def read_run(path, cases):
    meta = read_json(path / "meta.json")
    if meta["name"] != "repaint" or meta["modes"] != ["with_skill"]:
        raise ValueError(f"{path}: unexpected skill or modes")
    models = (meta["target"], meta["judge"])
    if any(not isinstance(model, str) or not model.strip() for model in models):
        raise ValueError(f"{path}: missing target or judge model")
    if not (path / "benchmark.json").is_file():
        raise ValueError(f"{path}: missing benchmark completion marker")
    provider = read_json(path / "provider.json")
    if (
        any(provider[key] != SETTINGS[key] for key in ("harness", "provider", "concurrency"))
        or tuple(provider["models"][role] for role in ("target", "judge")) != models
        or provider["cases"] != len(cases)
    ):
        raise ValueError(f"{path}: inconsistent provider settings or case count")
    fingerprint = provider["fingerprint"]
    if not isinstance(fingerprint, str) or not fingerprint:
        raise ValueError(f"{path}: missing snapshot fingerprint")
    actual = {child.name for child in path.glob("eval-*") if child.is_dir()}
    if actual != {f"eval-{case_id}" for case_id in cases}:
        raise ValueError(f"{path}: missing or unexpected eval directories")
    scores = {
        case_id: read_grading(path / f"eval-{case_id}" / "with_skill", assertions)
        for case_id, assertions in cases.items()
    }
    timestamp = datetime.fromisoformat(meta["generated_at"].replace("Z", "+00:00"))
    if timestamp.tzinfo is None:
        raise ValueError(f"{path}: run start time must include its offset")
    return timestamp, models, fingerprint, scores


def summarize(runs, cases):
    total = sum(map(len, cases.values()))
    counts = [sum(run[case_id] for case_id in cases) for run in runs]
    rates = [Fraction(count, total) for count in counts]
    return {
        "eval_count": len(cases),
        "assertion_count": total,
        "aggregate_pass_rate_mean": float(statistics.mean(rates)),
        "per_run_pass_rate": list(map(float, rates)),
        "per_run_passed": counts,
        "noise_band_pp": float(100 * (max(rates) - min(rates))),
        "per_eval_median": {
            case_id: {
                "passed": statistics.median_low([run[case_id] for run in runs]),
                "total": len(cases[case_id]),
            }
            for case_id in sorted(cases, key=int)
        },
    }


def compare(baseline, runs, cases, fingerprints, provenance):
    if any(baseline.get(key) != value for key, value in provenance.items()):
        raise ValueError("baseline settings differ from the candidate")
    shared = {case_id: cases[case_id] for case_id in baseline["case_sha256"]}
    if any(baseline["case_sha256"][case_id] != fingerprints[case_id] for case_id in shared):
        raise ValueError("shared cases or fixtures changed. Measure a matching baseline.")
    overlap = summarize(runs, shared)
    before = baseline["per_run_passed"]
    after = overlap["per_run_passed"]
    total = overlap["assertion_count"]
    if baseline["assertion_count"] != total or len(before) != SETTINGS["runs"]:
        raise ValueError("baseline sample or assertion count differs")
    delta = Fraction(sum(after) - sum(before), len(after) * total) * 100
    band = Fraction(max(before) - min(before), total) * 100
    new = {case_id: assertions for case_id, assertions in cases.items() if case_id not in shared}
    new_results = summarize(runs, new) if new else None
    return {
        "baseline_commit": baseline["validates_commit"],
        "overlap": overlap,
        "delta_pp": float(delta),
        "baseline_noise_band_pp": float(band),
        "within_noise_band_floor": delta >= -band,
        "per_eval_median_declines": [
            case_id for case_id, score in overlap["per_eval_median"].items()
            if score["passed"] < baseline["per_eval_median"][case_id]["passed"]
        ],
        "new_evals": new_results,
        "new_evals_pass": new_results is None or all(
            score["passed"] == score["total"]
            for score in new_results["per_eval_median"].values()
        ),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--suite", type=Path, default=Path("evals/evals.json"))
    parser.add_argument("--commit", required=True, help="Full Git SHA of the evaluated snapshot")
    parser.add_argument("--baseline", type=Path, help="Measured baseline JSON for comparison")
    parser.add_argument("iterations", type=Path, nargs=SETTINGS["runs"])
    args = parser.parse_args()
    try:
        if not re.fullmatch(r"[0-9a-f]{40}", args.commit):
            raise ValueError("--commit must be a full Git SHA")
        paths = {path.resolve() for path in args.iterations}
        if len(paths) != SETTINGS["runs"] or any(
            not re.fullmatch(r"iteration-[1-9][0-9]*", path.name) for path in paths
        ):
            raise ValueError("pass three distinct iteration directories")
        cases, fingerprints = load_suite(args.suite)
        samples = sorted((read_run(path, cases) for path in paths), key=lambda sample: sample[0])
        timestamps = [timestamp for timestamp, _, _, _ in samples]
        if len(set(timestamps)) != SETTINGS["runs"]:
            raise ValueError("run start times must be distinct")
        model_pairs = {models for _, models, _, _ in samples}
        if len(model_pairs) != 1:
            raise ValueError("target and judge must stay the same across runs")
        target, judge = model_pairs.pop()
        snapshots = {fingerprint for _, _, fingerprint, _ in samples}
        if len(snapshots) != 1:
            raise ValueError("the evaluated snapshot must be identical across runs")
        provenance = {**SETTINGS, "target_model": target, "judge_model": judge}
        runs = [scores for _, _, _, scores in samples]
        report = {
            **provenance,
            "date": timestamps[-1].date().isoformat(),
            "run_started_at": [timestamp.isoformat() for timestamp in timestamps],
            "validates_commit": args.commit,
            "snapshot_sha256": snapshots.pop(),
            "method": (
                "Assertion-weighted rate per run, averaged across three runs. "
                "Noise band is the observed max-minus-min in percentage points. "
                "Per-eval scores are medians of passed assertions."
            ),
            **summarize(runs, cases),
            "case_sha256": fingerprints,
        }
        if args.baseline:
            report["comparison"] = compare(
                read_json(args.baseline), runs, cases, fingerprints, provenance,
            )
    except (OSError, ValueError, KeyError, TypeError) as error:
        parser.exit(2, f"Cannot summarize: {error}\n")
    print(json.dumps(report, indent=2))
    result = report.get("comparison")
    if result and not (result["within_noise_band_floor"] and result["new_evals_pass"]):
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
