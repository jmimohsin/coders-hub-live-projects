import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Duplicate revisions overwrite accepted moves and rollback removes the wrong move. Keep the first accepted revision and drop only the rejected tail.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), moves: [] });
assert.equal(check1.result, "To do");
const check2 = await run({ ...structuredClone(base), rejectLast: true });
assert.equal(check2.result, "To do");
assert.deepEqual(check2.rolledBack, true);
const check3 = await run({
  ...structuredClone(base),
  moves: [
    ["T1", "Doing", 1],
    ["T1", "Done", 1],
  ],
});
assert.equal(check3.result, "Doing");
const check4 = await run({
  ...structuredClone(base),
  moves: [
    ["T1", "Doing", 1],
    ["T1", "Done", 2],
  ],
  rejectLast: true,
});
assert.equal(check4.result, "Doing");

// Revisions belong to a card, not to the whole board.
const moves = [
  ["T1", "Done", 4],
  ["T2", "Doing", 1],
  ["T1", "Doing", 2],
  ["T2", "Done", 2],
];
const board = await run({ moves });
assert.deepEqual(board.board.T1, { column: "Done", version: 4 });
assert.deepEqual(board.board.T2, { column: "Done", version: 2 });
assert.equal((await run({ moves, rejectLast: true })).board.T2.column, "Doing");
assert.equal((await run({ moves: [], rejectLast: true })).rolledBack, false);
assert.deepEqual(await run({ moves: [...moves, ...moves] }), board);
for (const row of [null, ["T1", "Doing", -1], ["", "Done", 1], ["T1", "Done", "2"]]) {
  await assert.rejects(run({ moves: [row] }), /revision/);
}
