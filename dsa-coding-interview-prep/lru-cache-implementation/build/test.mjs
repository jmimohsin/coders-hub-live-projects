import test from "node:test";
import assert from "node:assert/strict";
import { Cache } from "./cache.mjs";
import { replay } from "./trace.mjs";
test("overwrite and falsy values refresh recency", () => {
  const c = new Cache(2);
  c.put("a", 1);
  c.put("b", 2);
  c.put("a", false);
  assert.equal(c.put("c", 3), "b");
  assert.equal(c.get("a").value, false);
  assert.deepEqual(c.keys(), ["c", "a"]);
  assert.equal(replay(["a", "a"], 0).hits, 0);
  assert.throws(() => new Cache(-1));
});
test("compare list to an array reference", () => {
  for (let size = 0; size <= 8; size++) {
    const c = new Cache(size),
      list = [];
    for (let i = 0; i < 150; i++) {
      const k = (i * i + 3 * i) % 13;
      assert.equal(c.get(k).hit, list.includes(k));
      if (list.includes(k)) list.splice(list.indexOf(k), 1);
      else c.put(k, k);
      list.push(k);
      if (list.length > size) list.shift();
      assert.deepEqual(c.keys(), list);
    }
  }
});

test("boundary cases for lru-cache-implementation", async (t) => {
  const c = new Cache(1);
  c.put("a", 0);
  assert.equal(c.get("a").value, 0);
  assert.equal(c.put("b", null), "a");
  assert.equal(c.get("a").hit, false);
  assert.deepEqual(c.keys(), ["b"]);
});
