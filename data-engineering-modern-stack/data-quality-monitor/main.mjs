// Data Quality Monitor · local training example
export async function run(input) {
  // Step 1 · Customer rows
  const seen = new Set(),
    issues = [];
  // Step 2 · Check keys
  for (const [id, age] of input.rows) {
    const reasons = [];
    if (!id || seen.has(id)) reasons.push("key");
    seen.add(id);
    // Step 3 · Validate fields
    if (!Number.isInteger(age) || age < 0) reasons.push("age");
    if (reasons.length) issues.push({ id, reasons });
  }
  // Step 4 · Quality report
  return {
    result: issues.length,
    issues,
    accepted: input.rows.length - issues.length,
    gate: !input.rows.length
      ? "No data"
      : issues.length > (input.tolerance ?? 0)
        ? "Alert"
        : "Pass",
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Clean",
    {
      rows: [["a", 0]],
    },
    0,
  ],
  [
    "Two defects",
    {
      rows: [
        ["a", 1],
        ["a", -2],
      ],
    },
    1,
  ],
  [
    "Two bad rows",
    {
      rows: [
        ["", 4],
        ["b", null],
      ],
    },
    2,
  ],
];
