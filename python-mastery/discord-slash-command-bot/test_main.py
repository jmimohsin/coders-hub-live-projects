import unittest
from main import Ballot


class PollTest(unittest.TestCase):
    def test_repeated_vote(self):
        poll = Ballot()
        poll.record(1, "Yes")
        self.assertEqual(poll.record(1, "Yes"), "Yes 1 | No 0")
        poll.record(2, "No")
        self.assertEqual(poll.record(1, "No"), "Yes 0 | No 2")
        self.assertEqual(Ballot().summary(), "Yes 0 | No 0")

    def test_unknown_button(self):
        with self.assertRaises(ValueError):
            Ballot().record(2, "Maybe")

    def test_invalid_choice_preserves_existing_vote(self):
        poll = Ballot()
        poll.record(1, "No")
        with self.assertRaises(ValueError):
            poll.record(1, "")
        self.assertEqual(poll.summary(), "Yes 0 | No 1")

    def test_timeout_freezes_tally(self):
        poll = Ballot()
        poll.record(7, "Yes")
        poll.closed = True
        with self.assertRaisesRegex(ValueError, "closed"):
            poll.record(7, "No")
        self.assertEqual(poll.summary(), "Yes 1 | No 0")

    def test_independent_polls(self):
        a, b = Ballot(), Ballot()
        a.record(9, "Yes")
        self.assertEqual(b.record(9, "No"), "Yes 0 | No 1")
        self.assertEqual(a.summary(), "Yes 1 | No 0")

    def test_distinct_large_ids(self):
        poll = Ballot()
        poll.record(2**60, "Yes")
        self.assertEqual(poll.record(2**60 + 1, "Yes"), "Yes 2 | No 0")
