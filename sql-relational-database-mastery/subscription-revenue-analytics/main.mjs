// Subscription Revenue Analytics · local training example
export async function run(input) {
  // Step 1 · Contracts
  const { month, contracts } = input;
  // Step 2 · Active window
  const active = contracts.filter(([start, end]) => month >= start && month < end);
  // Step 3 · Normalize fees
  const fees = active.map(([, , price, months], i) => {
    const monthly = price / months;
    if (i !== 0) return monthly;
    if (input.change === "Churn") return 0;
    return monthly * (input.change === "Upgrade" ? 2 : input.change === "Downgrade" ? 0.5 : 1);
  });
  const before = active.reduce((total, [, , price, months]) => total + price / months, 0);
  const after = fees.reduce((a, b) => a + b, 0);
  // Step 4 · Monthly revenue
  return {
    result: Math.round(after),
    delta: after - before,
    active: fees.filter((v) => v > 0).length,
    fees,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Month 1",
    {
      month: 1,
      contracts: [
        [1, 4, 30, 1],
        [2, 14, 120, 12],
      ],
    },
    30,
  ],
  [
    "Month 2",
    {
      month: 2,
      contracts: [
        [1, 4, 30, 1],
        [2, 14, 120, 12],
      ],
    },
    40,
  ],
  [
    "Month 4",
    {
      month: 4,
      contracts: [
        [1, 4, 30, 1],
        [2, 14, 120, 12],
      ],
    },
    10,
  ],
];
