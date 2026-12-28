// Verified Inventory Counter · local training example
export async function run(input) {
  // Step 1 · Opening count
  let stock = input.start;
  const accepted = [],
    rejected = [];
  // Step 2 · Signed delta
  for (const delta of input.deltas) {
    const next = stock + delta;
    // Step 3 · Validate range
    if (next >= 0 && next <= 255) {
      accepted.push(delta);
      stock = next;
    } else rejected.push(delta);
    // Step 4 · Check invariant
    if (stock !== input.start + accepted.reduce((a, b) => a + b, 0) || stock < 0 || stock > 255)
      throw Error("Invariant failed");
  }
  return { result: stock, accepted, rejected };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Upper edge",
    {
      start: 5,
      deltas: [250, 1],
    },
    255,
  ],
  [
    "Underflow",
    {
      start: 5,
      deltas: [-6, -5],
    },
    0,
  ],
  [
    "Reconcile",
    {
      start: 5,
      deltas: [5, -3],
    },
    7,
  ],
];
