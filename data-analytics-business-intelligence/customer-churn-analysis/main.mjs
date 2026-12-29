// Customer Churn Analysis · local training example
export async function run(input) {
  // Step 1 · Customer dates
  const { members, month } = input;
  // Step 2 · Opening cohort
  const base = members.filter(([start, end]) => start <= month && (end === null || end > month));
  // Step 3 · Count exits
  const lost = base.filter(([, end]) => end === month + 1).length;
  // Step 4 · Churn rate
  const retention = Array.from(
    { length: 4 },
    (_, i) => base.filter(([, end]) => end === null || end > month + i).length,
  );
  return {
    retention,
    result: base.length ? Math.round((100 * lost) / base.length) + "%" : "No cohort",
    opening: base.length,
    lost,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "February",
    {
      month: 2,
      members: [
        [1, 3],
        [2, null],
        [3, 6],
      ],
    },
    "50%",
  ],
  [
    "March",
    {
      month: 3,
      members: [
        [1, 3],
        [2, null],
        [3, 6],
      ],
    },
    "0%",
  ],
  [
    "Before launch",
    {
      month: 0,
      members: [
        [1, 3],
        [2, null],
        [3, 6],
      ],
    },
    "No cohort",
  ],
];
