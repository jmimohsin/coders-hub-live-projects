import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Watched titles reappear and the least similar title ranks first. Restore filtering and score order.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), likes: [] });
assert.equal(check1.result, "Ask for interests");
const check2 = await run({ ...structuredClone(base), seen: [] });
assert.equal(check2.result, "Moon");
const check3 = await run({ ...structuredClone(base), likes: ["ocean", "ocean"] });
assert.equal(check3.result, "Reef");
const check4 = await run({ ...structuredClone(base), catalog: [] });
assert.equal(check4.result, "Ask for interests");

// Duplicated tags do not increase similarity. Equal scores preserve input order.
const tied = {
  likes: ["art", "art"],
  seen: [],
  catalog: [
    ["B", ["art", "art", "food"]],
    ["A", ["art", "sport"]],
  ],
};
const ranking = await run(tied);
assert.equal(ranking.result, "B");
assert.deepEqual(
  ranking.ranked.map((x) => x.score),
  [0.5, 0.5],
);
assert.deepEqual(ranking.ranked[0].matches, ["art"]);
assert.deepEqual(await run({ ...tied, seen: ["A", "B", "A"] }), {
  result: "Ask for interests",
  ranked: [],
});
assert.equal((await run({ ...tied, likes: [], catalog: [["Blank", []]] })).ranked[0].score, 0);
await assert.rejects(run({ ...tied, catalog: [["B", "art"]] }), /title.tag pairs/);
