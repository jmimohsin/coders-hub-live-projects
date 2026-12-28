import { run } from "./main.mjs";
import assert from "node:assert/strict";
let count = 0;
for (let capacity = 1; capacity <= 4; capacity++) {
  for (let length = 0; length <= 8; length++)
    for (let mask = 0; mask < 2 ** length; mask++) {
      const ops = Array.from({ length }, (_, i) => ((mask >> i) & 1 ? String(i) : null));
      const { slots, size, head } = await run({ capacity, ops });
      assert.equal(slots.length, capacity);
      assert.ok(head >= 0 && head < capacity && size >= 0 && size <= capacity);
      count++;
    }
}
console.log(count, "cases passed");
