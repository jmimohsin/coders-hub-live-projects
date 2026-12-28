import unittest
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
