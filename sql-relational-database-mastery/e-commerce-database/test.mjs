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

// Each entry represents a distinct receipt line, even at an identical price.
const total = (lines) => run({ customer: "Ada", orders, lines });
assert.deepEqual(
  await total([
    [1, 1, 25],
    [1, 1, 25],
  ]),
  { result: 50, orders: 1, lines: 2 },
);
assert.deepEqual(await total([[1, 1, 0]]), { result: 0, orders: 1, lines: 1 });
assert.equal((await total([[1, 10, 1]])).result, 10);
assert.equal(
  (
    await total([
      [1, 2, 75],
      [1, 1, 0],
    ])
  ).result,
  150,
);
for (const [qty, price] of [
  [0, 1],
  [-1, 5],
  [1.5, 5],
  [1, -1],
  [1, 0.5],
]) {
  await assert.rejects(total([[1, qty, price]]), RangeError);
}

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), customer: "nobody" });
assert.deepEqual(boundaryCase.result, 0);
assert.deepEqual(boundaryCase.orders, 0);
