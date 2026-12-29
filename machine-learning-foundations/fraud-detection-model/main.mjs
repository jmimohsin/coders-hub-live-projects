// Fraud Detection Model · local training example
export async function run(input) {
  // Step 1 · Risk signals
  const { records, threshold } = input;
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 1)
    throw new RangeError("Use a threshold between 0 and 1.");
  if (
    !Array.isArray(records) ||
    !records.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 3 &&
        [0, 1].includes(row[0]) &&
        Number.isFinite(row[1]) &&
        typeof row[2] === "boolean",
    )
  )
    throw new TypeError("Each record needs a device flag, amount and boolean label.");
  // Step 2 · Score records
  const scores = records.map(
    ([device, amount]) => 1 / (1 + Math.exp(3 - 2 * device - amount / 100)),
  );
  // Step 3 · Review queue
  const flags = scores.map((p) => p >= threshold);
  // Step 4 · Audit errors
  return {
    result: flags.filter(Boolean).length,
    falseAlarms: flags.filter((f, i) => f && !records[i][2]).length,
    misses: flags.filter((f, i) => !f && records[i][2]).length,
    scores: scores.map((p) => p.toFixed(2)),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Balanced",
    {
      threshold: 0.5,
      records: [
        [1, 400, true],
        [1, 100, false],
        [0, 100, true],
      ],
    },
    2,
  ],
  [
    "Strict",
    {
      threshold: 0.9,
      records: [
        [1, 400, true],
        [1, 100, false],
        [0, 100, true],
      ],
    },
    1,
  ],
  [
    "Broad",
    {
      threshold: 0.1,
      records: [
        [1, 400, true],
        [1, 100, false],
        [0, 100, true],
      ],
    },
    3,
  ],
];
