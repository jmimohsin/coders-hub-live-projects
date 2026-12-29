import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Match by order ID, even if another buyer's row appears first.
const orders = [
  [1, "Ada", "paid"],
  [2, "Lin", "paid"],
  [3, "Ada", "void"],
];
const receipt = await run({
  customer: "Ada",
  orders,
  lines: [
    [2, 1, 500],
    [1, 2, 25],
    [3, 4, 10],
    [1, 1, 5],
  ],
});
assert.deepEqual(receipt, { result: 55, orders: 1, lines: 2 });
assert.deepEqual(await run({ customer: "Ada", orders: [], lines: [] }), {
  result: 0,
  orders: 0,
  lines: 0,
});
assert.equal((await run({ customer: "Ada", orders, lines: [[999, 1, 300]] })).result, 0);
