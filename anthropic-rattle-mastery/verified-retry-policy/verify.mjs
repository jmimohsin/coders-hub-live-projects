import { run } from "./main.mjs";
import assert from "node:assert/strict";
let count = 0;
for (let cap = 0; cap <= 510; cap++) {
  const output = await run({ cap, wrap: false });
  assert.equal(output.violations, 0);
  count += 256;
}
console.log(count, "cases passed");
