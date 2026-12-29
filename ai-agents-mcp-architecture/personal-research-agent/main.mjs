// Personal Research Agent · local training example
export async function run(input) {
  // Step 1 · Question
  const { term, notes, budget } = input;
  // Step 2 · Read notes
  const opened = notes.slice(0, Math.max(0, budget));
  // Step 3 · Check evidence
  const citations = opened.filter(
    ([source, text]) =>
      (!input.reviewed || source !== "C") &&
      term.trim() &&
      text.toLowerCase().includes(term.trim().toLowerCase()),
  );
  // Step 4 · Cited findings
  return {
    result: citations.length,
    reads: opened.length,
    citations,
    next: citations.length
      ? "Cite matches"
      : input.requireCitation
        ? "Abstain"
        : "Request more sources",
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Budget 1",
    {
      term: "solar",
      budget: 1,
      notes: [
        ["A", "Wind power"],
        ["B", "Solar panels"],
        ["C", "Solar output"],
      ],
    },
    0,
  ],
  [
    "Budget 2",
    {
      term: "solar",
      budget: 2,
      notes: [
        ["A", "Wind power"],
        ["B", "Solar panels"],
        ["C", "Solar output"],
      ],
    },
    1,
  ],
  [
    "Budget 3",
    {
      term: "solar",
      budget: 3,
      notes: [
        ["A", "Wind power"],
        ["B", "Solar panels"],
        ["C", "Solar output"],
      ],
    },
    2,
  ],
];
