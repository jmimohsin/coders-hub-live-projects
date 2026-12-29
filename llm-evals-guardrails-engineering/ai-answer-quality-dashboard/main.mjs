// AI Answer Quality Dashboard · local training example
export async function run(input) {
  // Step 1 · Answer pairs
  const rows = input.rows;
  // Step 2 · Normalize text
  const clean = (s) => s.trim().toLowerCase();
  // Step 3 · Score cases
  const misses = rows.filter(([, expected, actual]) => clean(expected) !== clean(actual));
  // Step 4 · Report quality
  const accuracy = rows.length ? Math.round(100 * (1 - misses.length / rows.length)) : 0;
  const rubric = Math.min(input.clarity ?? 100, input.coverage ?? 100, accuracy);
  return {
    result: rows.length ? accuracy + "%" : "Unscored",
    gate: !rows.length ? "No cases" : rubric >= (input.target ?? 80) ? "Pass" : "Review",
    cases: rows.length,
    failedSegments: misses.map((row) => row[0]),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Mixed",
    {
      rows: [
        ["city", "Rome", " rome "],
        ["math", "4", "5"],
      ],
    },
    "50%",
  ],
  [
    "Case change",
    {
      rows: [["color", "Red", "RED"]],
    },
    "100%",
  ],
  [
    "Empty suite",
    {
      rows: [],
    },
    "Unscored",
  ],
];
