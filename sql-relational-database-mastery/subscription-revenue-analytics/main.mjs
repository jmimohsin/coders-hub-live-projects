// Subscription Revenue Analytics · local training example
export async function run(input) {
  // Step 1 · Contracts
  const { month, contracts } = input;
  // Step 2 · Active window
  const active = contracts.filter(([start, end]) => month >= start && month < end);
  // Step 3 · Normalize fees
  const fees = active.map(([, , price, months]) => price / months);
  // Step 4 · Monthly revenue
  return { result: Math.round(fees.reduce((a, b) => a + b, 0)), active: fees.length, fees };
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
