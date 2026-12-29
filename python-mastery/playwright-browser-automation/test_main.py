import unittest
from zipfile import ZipFile
from pathlib import Path
import os
from main import run


class CheckoutTest(unittest.TestCase):
    def test_normal_and_wrapper(self):
        for scenario in ("normal", "wrapped"):
            run(scenario, os.getenv("BROWSER_CHANNEL"))

    def test_failure_evidence(self):
        with self.assertRaises(AssertionError):
            run("broken", os.getenv("BROWSER_CHANNEL"))
        for name in ("failure.png", "trace.zip"):
            self.assertGreater(Path("artifacts", name).stat().st_size, 0)
        with ZipFile("artifacts/trace.zip") as trace:
            self.assertIsNone(trace.testzip())
            self.assertTrue(any(name.endswith(".trace") for name in trace.namelist()))
        self.assertTrue(Path("artifacts/failure.png").read_bytes().startswith(b"\x89PNG"))
