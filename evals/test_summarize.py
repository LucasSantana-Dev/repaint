import json
import tempfile
import unittest
from pathlib import Path

from summarize import compare, load_suite, read_run, summarize


class SummaryTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.cases = {"0": ["First", "Second", "Third"], "1": ["Fourth"]}
        self.fingerprints = {"0": "zero", "1": "one"}
        self.runs = [{"0": 1, "1": 0}, {"0": 1, "1": 1}, {"0": 2, "1": 1}]

    def write_json(self, path, payload):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(payload), encoding="utf-8")

    def test_weighted_rate_noise_and_medians(self):
        data = summarize(self.runs, self.cases)
        self.assertEqual(data["per_run_pass_rate"], [0.25, 0.5, 0.75])
        self.assertEqual(data["aggregate_pass_rate_mean"], 0.5)
        self.assertEqual(data["noise_band_pp"], 50)
        self.assertEqual(data["per_eval_median"], {
            "0": {"passed": 1, "total": 3},
            "1": {"passed": 1, "total": 1},
        })

    def test_new_cases_leave_shared_score_unchanged(self):
        baseline = {
            **summarize(self.runs, self.cases),
            "case_sha256": self.fingerprints,
            "validates_commit": "original",
        }
        updated_suite = {**self.cases, "2": ["New assertion"]}
        updated_fingerprints = {**self.fingerprints, "2": "new"}
        updated_runs = [{**sample, "2": n} for sample, n in zip(self.runs, [1, 0, 1])]
        report = compare(baseline, updated_runs, updated_suite, updated_fingerprints, {})
        self.assertEqual(report["delta_pp"], 0)
        self.assertTrue(report["new_evals_pass"])
        self.assertEqual(report["new_evals"]["per_run_pass_rate"], [1, 0, 1])
        with self.assertRaisesRegex(ValueError, "shared cases or fixtures changed"):
            compare(baseline, updated_runs, updated_suite, {**updated_fingerprints, "0": "changed"}, {})

    def test_load_suite_rejects_duplicate_ids_and_fingerprints_fixtures(self):
        suite = self.root / "evals" / "evals.json"
        fixture = self.root / "fixture.txt"
        case = {"id": 0, "assertions": ["A"], "files": ["fixture.txt"]}
        fixture.write_text("first", encoding="utf-8")
        self.write_json(suite, {"skill_name": "repaint", "evals": [case]})
        _, first = load_suite(suite)
        fixture.write_text("second", encoding="utf-8")
        _, second = load_suite(suite)
        self.assertNotEqual(first, second)
        self.write_json(suite, {"skill_name": "repaint", "evals": [case, case]})
        with self.assertRaisesRegex(ValueError, "unique numeric IDs"):
            load_suite(suite)

    def test_read_run_rejects_incomplete_grading_and_target_errors(self):
        run = self.root / "iteration-1"
        directory = run / "eval-0" / "with_skill"
        self.write_json(run / "meta.json", {
            "name": "repaint", "target": "target", "judge": "judge",
            "modes": ["with_skill"], "generated_at": "2026-12-27T12:00:00Z",
        })
        self.write_json(run / "provider.json", {
            "harness": "agent-skills-eval@0.1.1", "provider": "claude-max-cli",
            "concurrency": 4, "models": {"target": "target", "judge": "judge"},
            "cases": 1, "fingerprint": "snapshot",
        })
        self.write_json(run / "benchmark.json", {})
        response = directory / "outputs" / "response.txt"
        response.parent.mkdir(parents=True)
        response.write_text("answer", encoding="utf-8")
        grading = {
            "assertion_results": [{"text": "First", "passed": False, "evidence": "Wrong value"}],
            "summary": {"passed": 0, "failed": 1, "total": 1, "pass_rate": 0},
        }
        self.write_json(directory / "grading.json", grading)
        self.assertEqual(read_run(run, {"0": ["First"]})[3], {"0": 0})
        grading["assertion_results"][0]["evidence"] = "judge omitted this assertion result"
        self.write_json(directory / "grading.json", grading)
        with self.assertRaisesRegex(ValueError, "incomplete judge grading"):
            read_run(run, {"0": ["First"]})
        response.write_text("ERROR: provider error", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "target error"):
            read_run(run, {"0": ["First"]})
