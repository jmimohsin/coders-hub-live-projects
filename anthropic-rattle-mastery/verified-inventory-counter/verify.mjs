import { run } from "./main.mjs";
import assert from "node:assert/strict";
let count = 0;
for (let start = 0; start < 256; start++)
  for (let delta = -255; delta <= 255; delta++) {
    const expected = delta < -start || delta > 255 - start ? start : start + delta;
    assert.equal((await run({ start, deltas: [delta] })).result, expected);
    count++;
  }
console.log(count, "cases passed");
