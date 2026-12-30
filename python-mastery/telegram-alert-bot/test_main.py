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

    def test_bad_delay_and_excessive_delay(self):
        for value in ("wrong", None, -1, True, 1.2):
            waits = []
            replies = iter([(429, {"parameters": {"retry_after": value}}), (200, {"ok": True})])
            self.assertTrue(deliver(lambda: next(replies), waits.append))
            self.assertEqual(waits, [30])
        self.assertFalse(deliver(lambda: (429, {"parameters": {"retry_after": 99999}}), self.fail))

    def test_proxy_error(self):
        from unittest.mock import patch
        from main import post_message
        with patch("main.HTTPSConnection") as connection:
            response = connection.return_value.getresponse.return_value
            response.status = 502
            response.read.return_value = b"<html>Bad gateway</html>"
            self.assertEqual(post_message("fake", 1, "test"), (502, {}))
            connection.return_value.close.assert_called_once()

    def test_invalid_state_shape(self):
        from main import load_status
        from unittest.mock import Mock
        state = Mock()
        for value in ('[]', 'null', '"up"', '{"url":"test","status":[]}', '{"url":"old","status":"up"}'):
            state.read_text.return_value = value
            self.assertIsNone(load_status(state, "test"))
        state.read_text.return_value = '{"url":"test","status":"down"}'
        self.assertEqual(load_status(state, "test"), "down")
