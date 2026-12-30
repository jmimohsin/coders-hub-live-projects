import { randomBytes, randomInt, createHash } from "node:crypto";
const digest = (token) => createHash("sha256").update(token).digest("hex");
export function signIn(verify, deliver, clock = Date.now) {
  let failures = 0,
    lockedUntil = 0,
    challenge,
    session;
  function reject() {
    challenge = undefined;
    if (++failures >= 5) {
      lockedUntil = clock() + 60000;
      failures = 0;
    }
    return false;
  }
  function start(password) {
    if (clock() < lockedUntil) return false;
    if (!verify(password)) return reject();
    const code = String(randomInt(100000, 1000000));
    challenge = { code, until: clock() + 30000 };
    deliver(code);
    return true;
  }
  function finish(code) {
    if (!challenge || clock() >= challenge.until || code !== challenge.code) return reject();
    challenge = undefined;
    failures = 0;
    const token = randomBytes(32).toString("base64url");
    session = { id: digest(token), until: clock() + 300000 };
    return token;
  }
  function profile(token) {
    return session &&
      clock() < session.until &&
      typeof token === "string" &&
      digest(token) === session.id
      ? "Welcome, Ada"
      : "Access denied";
  }
  return {
    start,
    finish,
    profile,
    logout() {
      session = undefined;
      challenge = undefined;
    },
  };
}
