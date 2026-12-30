import test from "node:test";
import assert from "node:assert/strict";
import { enroll } from "./accounts.mjs";
import { signIn } from "./session.mjs";
function fixture() {
  let now = 0,
    code;
  const auth = signIn(
    (p) => p === "sample",
    (v) => {
      code = v;
    },
    () => now,
  );
  return {
    auth,
    advance: (n) => (now += n),
    login() {
      auth.start("sample");
      return auth.finish(code);
    },
    code: () => code,
  };
}
test("real password check", () => {
  const { password, verify } = enroll();
  assert.ok(verify(password));
  assert.equal(verify(password + "!"), false);
});
test("expiry and one attempt per challenge", () => {
  const f = fixture();
  f.auth.start("sample");
  f.advance(30000);
  assert.equal(f.auth.finish(f.code()), false);
  f.auth.start("sample");
  assert.equal(f.auth.finish("wrong"), false);
  assert.equal(f.auth.finish(f.code()), false);
});
test("lockout ends after sixty seconds", () => {
  const f = fixture();
  for (let i = 0; i < 5; i++) assert.equal(f.auth.start("wrong"), false);
  f.advance(59999);
  assert.equal(f.auth.start("sample"), false);
  f.advance(1);
  assert.ok(f.login());
});
test("rotation, replay, expiration and logout", () => {
  const f = fixture(),
    old = f.login();
  assert.equal(f.auth.finish(f.code()), false);
  const current = f.login();
  assert.equal(f.auth.profile(old), "Access denied");
  assert.equal(f.auth.profile(current), "Welcome, Ada");
  f.advance(300000);
  assert.equal(f.auth.profile(current), "Access denied");
  const latest = f.login();
  f.auth.logout();
  assert.equal(f.auth.profile(latest), "Access denied");
});
