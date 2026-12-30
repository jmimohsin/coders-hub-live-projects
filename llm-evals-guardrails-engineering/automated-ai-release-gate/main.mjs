// Automated AI Release Gate · local training example
export async function run(input) {
  // Step 1 · Paired cases
  const { cases, ms, safe } = input;
  // Step 2 · Check safety
  const budget = input.allowed === undefined ? 0 : input.allowed;
  if (
    safe !== true ||
    !Array.isArray(cases) ||
    !cases.length ||
    !cases.every(
      (pair) =>
        Array.isArray(pair) &&
        pair.length === 2 &&
        typeof pair[0] === "boolean" &&
        typeof pair[1] === "boolean",
    ) ||
    !Number.isFinite(ms) ||
    ms < 0 ||
    !Number.isSafeInteger(budget) ||
    budget < 0
  )
    return { result: "Blocked" };
  // Step 3 · Find regressions
  const regressions = cases.filter(([before, after]) => before && !after).length;
  // Step 4 · Release verdict
  return {
    result: regressions > budget ? "Regression" : ms > 500 ? "Too slow" : "Ship",
    regressions,
    ms,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Stable",
    {
      safe: true,
      ms: 500,
      cases: [
        [true, true],
        [false, true],
      ],
    },
    "Ship",
  ],
  [
    "Quality loss",
    {
      safe: true,
      ms: 500,
      cases: [
        [true, false],
        [false, true],
      ],
    },
    "Regression",
  ],
  [
    "Safety failure",
    {
      safe: false,
      ms: 500,
      cases: [
        [true, true],
        [false, true],
      ],
    },
    "Blocked",
  ],
  [
    "Slow",
    {
      safe: true,
      ms: 600,
      cases: [
        [true, true],
        [false, true],
      ],
    },
    "Too slow",
  ],
];
