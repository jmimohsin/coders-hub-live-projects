import unittest
from main import alert, deliver


class MonitorTest(unittest.TestCase):
    def test_transitions(self):
        self.assertIsNone(alert(None, "up"))
        self.assertEqual(alert(None, "down"), "Outage detected")
        self.assertIsNone(alert("down", "down"))
        self.assertEqual(alert("down", "up"), "Service recovered")

    def test_wait_before_retry(self):
        replies = iter([(429, {"parameters": {"retry_after": 7}}), (200, {"ok": True})])
        waits = []
        self.assertTrue(deliver(lambda: next(replies), waits.append))
        self.assertEqual(waits, [7])

    def test_stop_after_three(self):
        waits = []
        self.assertFalse(deliver(lambda: (429, {}), waits.append))
        self.assertEqual(len(waits), 3)
        self.assertFalse(deliver(lambda: (401, {}), waits.append))

    def test_repeated_rate_limits_then_success(self):
        replies = iter([(429, {"parameters": {"retry_after": 0}}),
                        (429, {"parameters": {"retry_after": 9}}),
                        (200, {"ok": True})])
        waits = []
        self.assertTrue(deliver(lambda: next(replies), waits.append))
        self.assertEqual(waits, [1, 9])

    def test_permanent_error_stops_retry(self):
        replies = iter([(429, {}), (403, {})])
        waits = []
        self.assertFalse(deliver(lambda: next(replies), waits.append))
        self.assertEqual(waits, [30])
