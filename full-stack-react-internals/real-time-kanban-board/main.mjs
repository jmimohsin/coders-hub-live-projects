// Real-Time Kanban Board · local training example
export async function run(input) {
  // Step 1 · Board state
  if (
    !Array.isArray(input?.moves) ||
    !input.moves.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 3 &&
        typeof row[0] === "string" &&
        row[0].trim() &&
        typeof row[1] === "string" &&
        row[1].trim() &&
        Number.isSafeInteger(row[2]) &&
        row[2] >= 0,
    )
  )
    throw new TypeError("Use a card, column and nonnegative revision.");
  if (input.rejectLast !== undefined && typeof input.rejectLast !== "boolean")
    throw new TypeError("Use a boolean rollback flag.");
  const cards = new Map([["T1", { column: "To do", version: 0 }]]);
  // Step 2 · Incoming move
  const moves = input.rejectLast ? input.moves.slice(0, -1) : input.moves;
  for (const [id, column, version] of moves) {
    const old = cards.get(id);
    // Step 3 · Check revision
    if (!old || version > old.version) cards.set(id, { column, version });
  }
  // Step 4 · Render columns
  return {
    result: cards.get("T1").column,
    board: Object.fromEntries(cards),
    rolledBack: Boolean(input.rejectLast && input.moves.length),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Start",
    {
      moves: [["T1", "Doing", 1]],
    },
    "Doing",
  ],
  [
    "Late event",
    {
      moves: [
        ["T1", "Done", 2],
        ["T1", "Doing", 1],
      ],
    },
    "Done",
  ],
  [
    "Other card",
    {
      moves: [["T2", "Done", 1]],
    },
    "To do",
  ],
];
