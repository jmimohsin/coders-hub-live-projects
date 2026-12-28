from secrets import token_urlsafe
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

hasher = PasswordHasher()
password = token_urlsafe(24)
stored = hasher.hash(password)
sessions = set()

def login(candidate, second_factor_verified, attempts):
    if attempts >= 5:
        return None
    try:
        hasher.verify(stored, candidate)
    except VerifyMismatchError:
        return None
    if not second_factor_verified:
        return None
    session = token_urlsafe(32)
    sessions.add(session)
    return session

if __name__ == "__main__":
    assert login(password, False, 0) is None
    assert login(password, True, 5) is None
    assert login(password, True, 0) in sessions
    print("Session checks passed")
