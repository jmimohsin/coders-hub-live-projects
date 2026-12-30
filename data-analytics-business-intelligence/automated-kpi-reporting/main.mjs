// Automated KPI Reporting · local training example
export async function run(input) {
  // Step 1 · Daily counts
  const { daily, goal } = input;
  // Step 2 · Validate week
  if (
    !Number.isSafeInteger(goal) ||
    goal < 0 ||
    !Number.isFinite(input.hoursOld ?? 0) ||
    (input.hoursOld ?? 0) < 0
  )
    return { result: "Incomplete" };
  if ((input.hoursOld ?? 0) > 24) return { result: "Stale" };
  if (
    !Array.isArray(daily) ||
    daily.length !== 7 ||
    !Array.from(daily).every((n) => Number.isSafeInteger(n) && n >= 0)
  )
    return { result: "Incomplete" };
  // Step 3 · Compare target
  const total = daily.reduce((a, b) => a + b, 0),
    gap = total - goal;
  // Step 4 · Publish bulletin
  return {
    result: gap >= 0 ? "On target" : "Below target",
    report: total + " signups against " + goal,
    gap,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "At goal",
    {
      daily: [2, 3, 1, 5, 3, 2, 4],
      goal: 20,
    },
    "On target",
  ],
  [
    "Quiet Sunday",
    {
      daily: [2, 3, 1, 5, 3, 2, 0],
      goal: 20,
    },
    "Below target",
  ],
  [
    "Feed delayed",
    {
      daily: [2, 3, 1, 5, 3, 2, null],
      goal: 20,
    },
    "Incomplete",
  ],
];
