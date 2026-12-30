import unittest
from zipfile import ZipFile
from pathlib import Path
import os
from main import run, visit, ARTIFACTS
from unittest.mock import Mock, patch


class FixtureTest(unittest.TestCase):
    def test_artifacts_do_not_depend_on_launch_directory(self):
        self.assertTrue(ARTIFACTS.is_absolute())
        self.assertEqual(ARTIFACTS.parent, Path(__file__).resolve().parent)

    def test_layout_and_locator(self):
        for scenario in ("normal", "wrapped", "broken"):
            page = Mock()
            visit(page, scenario)
            html = page.set_content.call_args.args[0]
            self.assertEqual("<section>" in html, scenario == "wrapped")
            self.assertEqual("Order pending" in html, scenario == "broken")
            page.get_by_role.assert_called_once_with("button", name="Place order", exact=True)
            page.get_by_role.return_value.click.assert_called_once_with(timeout=3000)

    def test_trace_when_screenshot_fails(self):
        from main import save_evidence
        from tempfile import TemporaryDirectory
        page, context = Mock(), Mock()
        page.screenshot.side_effect = RuntimeError("closed")
        with TemporaryDirectory() as tmp:
            with patch("builtins.print") as log:
                save_evidence(page, context, Path(tmp))
            log.assert_any_call("Could not save", "failure.png", "RuntimeError")
            context.tracing.stop.assert_called_once_with(path=Path(tmp) / "trace.zip")

    def test_evidence_location(self):
        self.assertEqual(ARTIFACTS, Path(__file__).resolve().parent / "artifacts")


@unittest.skipUnless(os.getenv("RUN_BROWSER_TESTS") == "1", "Set RUN_BROWSER_TESTS=1 for Chromium")
class CheckoutTest(unittest.TestCase):
    def test_normal_and_wrapper(self):
        for scenario in ("normal", "wrapped"):
            run(scenario, os.getenv("BROWSER_CHANNEL"))

    def test_failure_evidence(self):
        with self.assertRaises(AssertionError):
            run("broken", os.getenv("BROWSER_CHANNEL"))
        for name in ("failure.png", "trace.zip"):
            self.assertGreater((ARTIFACTS / name).stat().st_size, 0)
        with ZipFile(ARTIFACTS / "trace.zip") as trace:
            self.assertIsNone(trace.testzip())
            self.assertTrue(any(name.endswith(".trace") for name in trace.namelist()))
        self.assertTrue((ARTIFACTS / "failure.png").read_bytes().startswith(b"\x89PNG"))
