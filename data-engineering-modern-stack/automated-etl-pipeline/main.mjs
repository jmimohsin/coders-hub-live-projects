// Automated ETL Pipeline · local training example
export async function run(input) {
  // Step 1 · Extract rows
  const warehouse = new Map(),
    rejects = [];
  // Step 2 · Clean fields
  for (const [id, raw] of input.rows) {
    const value = raw.trim();
    if (!id || !/^\d+(\.\d{1,2})?$/.test(value)) {
      rejects.push(id);
      continue;
    }
    // Step 3 · Upsert IDs
    warehouse.set(id, Math.round(Number(value) * 100));
  }
  // Step 4 · Reconcile
  if (input.atomic && rejects.length) return { result: "Rolled back", records: 0, rejects };
  return {
    result: [...warehouse.values()].reduce((a, b) => a + b, 0),
    records: warehouse.size,
    rejects,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Import",
    {
      rows: [
        ["a", " 2.45 "],
        ["b", "3"],
      ],
    },
    545,
  ],
  [
    "Replay",
    {
      rows: [
        ["a", "2"],
        ["a", "2"],
      ],
    },
    200,
  ],
  [
    "Bad row",
    {
      rows: [
        ["a", "oops"],
        ["b", "4.5"],
      ],
    },
    450,
  ],
];
