// Inventory Management System · local training example
export async function run(input) {
  // Step 1 · Stock ledger
  let remaining = input.stock;
  const seen = new Set(),
    log = [];
  // Step 2 · Request IDs
  for (const [id, qty] of input.requests) {
    if (seen.has(id)) {
      log.push("duplicate");
      continue;
    }
    // Step 3 · Guard quantity
    if (!Number.isSafeInteger(qty) || qty <= 0 || qty > remaining) {
      log.push("rejected");
      continue;
    }
    // Step 4 · Commit stock
    remaining -= qty;
    seen.add(id);
    log.push("reserved");
  }
  return { result: remaining, log };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Retry",
    {
      stock: 5,
      requests: [
        ["a", 2],
        ["a", 2],
      ],
    },
    3,
  ],
  [
    "Oversell",
    {
      stock: 5,
      requests: [["a", 6]],
    },
    5,
  ],
  [
    "Exact stock",
    {
      stock: 5,
      requests: [["a", 5]],
    },
    0,
  ],
];
