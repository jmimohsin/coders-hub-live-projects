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
