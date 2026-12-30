import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "./week.mjs";
import { render } from "./report.mjs";
const start = "2024-02-26",
  now = Date.parse("2024-03-04T00:00:00Z");
const rows = Array.from({ length: 7 }, (_, i) => [
  new Date(Date.parse(start) + 86400000 * i).toISOString().slice(0, 10),
  i,
]);
const week = { start, rows, goal: 20, updated: "2024-03-03T00:00:00Z" };
test("UTC leap day and inclusive freshness boundary", async () => {
  const data = await summarize(week, now);
  assert.equal(data.gap, 1);
  assert.equal(data.daily[0], 0);
  assert.match(render(data), /2024-02-29/);
  assert.equal((await summarize(week, now + 1)).result, "Stale");
});
test("missing and duplicate days", async () => {
  const data = await summarize({ ...week, rows: rows.slice(1) }, now);
  assert.equal(data.result, "Incomplete");
  assert.match(render(data), /withheld/);
  await assert.rejects(summarize({ ...week, rows: [...rows, rows[0]] }, now));
});

test("boundary cases for automated-kpi-reporting", async (t) => {
  const blank = await summarize({ ...week, rows: [] }, now);
  assert.equal(blank.result, "Incomplete");
  assert.equal(blank.daily[0], null);
  assert.equal(blank.daily.length, 7);
});
