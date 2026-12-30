// Interactive Route Planner · local training example
export async function run(input) {
  // Step 1 · Road network
  const { roads, start, end } = input;
  if (
    !Array.isArray(roads) ||
    roads.some(
      (row) =>
        !Array.isArray(row) ||
        row.length !== 3 ||
        typeof row[0] !== "string" ||
        typeof row[1] !== "string" ||
        !Number.isFinite(row[2]) ||
        row[2] < 0,
    )
  )
    return { result: "Invalid cost" };
  // Step 2 · Frontier
  const visits = [];
  const queue = [[0, start, [start]]],
    best = new Map([[start, 0]]);
  // Step 3 · Relax edges
  while (queue.length) {
    queue.sort((a, b) => a[0] - b[0]);
    const [time, at, path] = queue.shift();
    if (time !== best.get(at)) continue;
    const relaxed = [];
    visits.push([at, time, relaxed]);
    if (at === end) return { result: time, path, visits };
    for (const [from, to, cost] of roads) {
      const next = time + cost;
      if (from === at && next < (best.get(to) ?? Infinity)) {
        best.set(to, next);
        relaxed.push(to);
        queue.push([next, to, [...path, to]]);
      }
    }
  }
  // Step 4 · Best route
  return { result: "Unreachable", visits };
}

// Step 5 · Check the examples
export const examples = [
  [
    "To C",
    {
      start: "A",
      end: "C",
      roads: [
        ["A", "C", 9],
        ["A", "B", 2],
        ["B", "C", 3],
      ],
    },
    5,
  ],
  [
    "To B",
    {
      start: "A",
      end: "B",
      roads: [
        ["A", "C", 9],
        ["A", "B", 2],
        ["B", "C", 3],
      ],
    },
    2,
  ],
  [
    "To D",
    {
      start: "A",
      end: "D",
      roads: [
        ["A", "C", 9],
        ["A", "B", 2],
        ["B", "C", 3],
      ],
    },
    "Unreachable",
  ],
];
