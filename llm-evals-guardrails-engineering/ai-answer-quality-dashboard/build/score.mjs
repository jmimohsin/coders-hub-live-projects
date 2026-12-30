export function evaluate(rows, target) {
  if (
    !Array.isArray(rows) ||
    !rows.length ||
    !Number.isFinite(target) ||
    target < 0 ||
    target > 100
  )
    throw Error("Provide cases and a target from 0 to 100");
  const ids = new Set(),
    groups = new Map();
  const normalize = (s) => s.trim().toLowerCase();
  for (const row of rows) {
    const { id, segment, expected, baseline, candidate } = row;
    if (
      ![id, segment, expected, baseline, candidate].every((s) => typeof s === "string") ||
      !id.trim() ||
      !segment.trim() ||
      !expected.trim() ||
      ids.has(id)
    )
      throw Error("Check text fields and unique IDs");
    ids.add(id);
    if (!groups.has(segment))
      groups.set(segment, { segment, correct: 0, regressions: 0, fixes: 0, cases: [] });
    const g = groups.get(segment),
      before = normalize(expected) === normalize(baseline),
      after = normalize(expected) === normalize(candidate);
    if (after) g.correct++;
    if (before && !after) g.regressions++;
    if (!before && after) g.fixes++;
    g.cases.push({ id, expected, candidate, baseline, after, before });
  }
  const segments = [...groups.values()].map((g) => ({
    ...g,
    percent: (100 * g.correct) / g.cases.length,
  }));
  return {
    segments,
    target,
    gate: segments.every((g) => g.correct * 100 >= target * g.cases.length && !g.regressions)
      ? "Pass"
      : "Review",
  };
}
