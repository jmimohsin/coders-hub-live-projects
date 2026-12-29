// E-commerce Sales Dashboard · local training example
export async function run(input) {
  // Step 1 · Order feed
  const { orders, channel } = input;
  // Step 2 · Filter channel
  const paid = orders.filter(
    ([c, s]) =>
      (channel === "all" || c === channel) && (s === "paid" || (input.includeVoid && s === "void")),
  );
  // Step 3 · Net sales
  const net = paid.reduce(
    (n, [, , amount, refund]) => n + amount - (input.ignoreRefunds ? 0 : refund),
    0,
  );
  // Step 4 · Order metrics
  return {
    result: net,
    paidOrders: paid.length,
    averageCents: paid.length ? Math.round(net / paid.length) : null,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "All sales",
    {
      orders: [
        ["web", "paid", 2500, 500],
        ["store", "paid", 1500, 0],
        ["store", "void", 800, 0],
      ],
      channel: "all",
    },
    3500,
  ],
  [
    "Web only",
    {
      orders: [
        ["web", "paid", 2500, 500],
        ["store", "paid", 1500, 0],
        ["store", "void", 800, 0],
      ],
      channel: "web",
    },
    2000,
  ],
  [
    "Store only",
    {
      orders: [
        ["web", "paid", 2500, 500],
        ["store", "paid", 1500, 0],
        ["store", "void", 800, 0],
      ],
      channel: "store",
    },
    1500,
  ],
];
