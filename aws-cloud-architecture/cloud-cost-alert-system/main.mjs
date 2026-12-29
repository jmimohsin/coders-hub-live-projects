// Cloud Cost Alert System · local training example
export async function run(input) {
  // Step 1 · Daily spend
  const { daily, budget, days, sent } = input;
  // Step 2 · Forecast costs
  if (!daily.length) return { result: "No data" };
  const forecast = (daily.reduce((a, b) => a + b, 0) * days) / daily.length;
  // Step 3 · Check budget
  const over = forecast >= budget;
  // Step 4 · Alert decision
  return {
    result: !over ? "Within budget" : sent ? "Suppressed" : "Alert",
    forecast,
    budget,
    spike: daily.length > 1 && daily.at(-1) > 2 * daily.at(-2),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Threshold",
    {
      daily: [10, 10],
      budget: 300,
      days: 30,
      sent: false,
    },
    "Alert",
  ],
  [
    "Normal",
    {
      daily: [5, 6],
      budget: 300,
      days: 30,
      sent: false,
    },
    "Within budget",
  ],
  [
    "Already sent",
    {
      daily: [13, 15],
      budget: 300,
      days: 30,
      sent: true,
    },
    "Suppressed",
  ],
];
