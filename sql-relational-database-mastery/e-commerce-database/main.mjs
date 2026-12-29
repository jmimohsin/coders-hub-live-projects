// E-commerce Database · local training example
export async function run(input) {
  // Step 1 · Order headers
  const { customer, orders, lines } = input;
  // Step 2 · Paid IDs
  const paid = new Set(orders.filter((o) => o[1] === customer && o[2] === "paid").map((o) => o[0]));
  // Step 3 · Join lines
  const items = lines.filter(([id]) => paid.has(id));
  // Unit price is the final price after discounts, in cents.
  for (const [, qty, price] of items) {
    if (!Number.isSafeInteger(qty) || qty < 1 || !Number.isSafeInteger(price) || price < 0)
      throw new RangeError("Use positive whole quantities and nonnegative whole cents.");
  }
  // Step 4 · Receipt total
  return {
    result: items.reduce((n, [, qty, price]) => n + qty * price, 0),
    orders: paid.size,
    lines: items.length,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Ada",
    {
      customer: "Ada",
      orders: [
        [1, "Ada", "paid"],
        [2, "Ada", "void"],
        [3, "Sam", "paid"],
      ],
      lines: [
        [3, 1, 80],
        [1, 2, 30],
        [2, 1, 100],
        [1, 1, 10],
      ],
    },
    70,
  ],
  [
    "Sam",
    {
      customer: "Sam",
      orders: [
        [1, "Ada", "paid"],
        [2, "Ada", "void"],
        [3, "Sam", "paid"],
      ],
      lines: [
        [3, 1, 80],
        [1, 2, 30],
        [2, 1, 100],
        [1, 1, 10],
      ],
    },
    80,
  ],
  [
    "Jo",
    {
      customer: "Jo",
      orders: [
        [1, "Ada", "paid"],
        [2, "Ada", "void"],
        [3, "Sam", "paid"],
      ],
      lines: [
        [3, 1, 80],
        [1, 2, 30],
        [2, 1, 100],
        [1, 1, 10],
      ],
    },
    0,
  ],
];
