import test from "node:test";
import assert from "node:assert/strict";
import { Ring } from "./ring.mjs";
import { replay, sweep } from "./check.mjs";
test("wrap, refuse overflow and clear old slots", () => {
  const r = new Ring(1);
  assert.equal(r.pop(), null);
  assert.ok(r.push("A"));
  assert.equal(r.push("B"), false);
  assert.equal(r.pop(), "A");
  assert.deepEqual(r.snapshot().slots, [null]);
  assert.throws(() => new Ring(0));
  assert.throws(() => sweep(2, 9));
});
test("bounded sweep catches a deliberately wrong pop", () => {
  for (const n of [1, 2, 3, 4]) assert.equal(sweep(n, 5), 243);
  class Broken extends Ring {
    pop() {
      super.pop();
      return "wrong";
    }
  }
  assert.throws(() => replay(2, ["A", null, "B"], (n) => new Broken(n)), /\["A",null\]/);
});

test("boundary cases for memory-safe-ring-buffer", async (t) => {
  assert.throws(() => new Ring(1.5));
});
