import test from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "./score.mjs";
import { render } from "./dashboard.mjs";
const row = { id: "1", segment: "<script>", expected: " A ", baseline: "a", candidate: "b" };
test("fixes cannot hide regressions", () => {
  const result = evaluate([row, { ...row, id: "2", baseline: "b", candidate: "a" }], 50);
  assert.equal(result.gate, "Review");
  assert.equal(result.segments[0].fixes, 1);
  assert.equal(result.segments[0].regressions, 1);
  assert.doesNotMatch(render(result), /<script>/);
});
test("reject ambiguous datasets and include cutoff", () => {
  assert.throws(() => evaluate([], 80));
  assert.throws(() => evaluate([row, row], 80));
  assert.throws(() => evaluate([row], 101));
  assert.equal(evaluate([{ ...row, candidate: "a" }], 100).gate, "Pass");
});

test("boundary cases for ai-answer-quality-dashboard", async (t) => {
  assert.throws(() => evaluate([row], -1));
  assert.equal(evaluate([{ ...row, candidate: "a", baseline: "b" }], 100).segments[0].fixes, 1);
});
