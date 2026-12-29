// Automated AI Release Gate · local training example
export async function run(input) {
  // Step 1 · Paired cases
  const { cases, ms, safe } = input;
  // Step 2 · Check safety
  if (!safe || !cases.length) return { result: "Blocked" };
  // Step 3 · Find regressions
  const regressions = cases.filter(([before, after]) => before && !after).length;
  // Step 4 · Release verdict
  return {
    result: regressions > (input.allowed ?? 0) ? "Regression" : ms > 500 ? "Too slow" : "Ship",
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
