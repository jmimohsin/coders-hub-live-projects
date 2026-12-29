// House Price Predictor · local training example
export async function run(input) {
  // Step 1 · Training pairs
  const { train, size } = input;
  // Step 2 · Center values
  const mean = (i) => train.reduce((s, row) => s + row[i], 0) / train.length;
  const x = mean(0),
    y = mean(1);
  // Step 3 · Fit slope
  const variance = train.reduce((s, [a]) => s + (a - x) ** 2, 0);
  if (!variance) return { result: "No variation" };
  const slope = train.reduce((s, [a, p]) => s + (a - x) * (p - y), 0) / variance;
  // Step 4 · Estimate price
  const baseline = Math.round(y + slope * (size - x));
  const estimate = baseline + (input.location ?? 0) - (input.age ?? 0) * 2;
  return {
    result: estimate,
    baseline,
    residual: input.observed === undefined ? null : input.observed - estimate,
    slope,
    extrapolated: train.every(([a]) => a < size) || train.every(([a]) => a > size),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Interpolation",
    {
      size: 125,
      train: [
        [50, 150],
        [100, 250],
        [150, 350],
      ],
    },
    300,
  ],
  [
    "Beyond sample",
    {
      size: 200,
      train: [
        [50, 150],
        [100, 250],
        [150, 350],
      ],
    },
    450,
  ],
  [
    "Equal areas",
    {
      size: 100,
      train: [
        [100, 200],
        [100, 240],
      ],
    },
    "No variation",
  ],
];
