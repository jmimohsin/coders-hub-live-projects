// RAG Evaluation Pipeline · local training example
export async function run(input) {
  // Step 1 · Gold evidence
  const { gold, ranked, k, cited, expected, answer } = input;
  // Step 2 · Top K
  const top = ranked.slice(0, k);
  // Step 3 · Check citation
  const hit = top.includes(gold),
    linked = hit && cited === gold;
  // Step 4 · Failure label
  return {
    result: !hit
      ? "Retrieval miss"
      : !linked
        ? "Citation miss"
        : answer !== expected
          ? "Wrong answer"
          : "Pass",
    top,
    retrieval: hit ? "Relevant passage found" : "Missing passage",
    evidence: linked ? "Gold citation linked" : "No gold citation",
    correct: answer === expected,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Small K",
    {
      k: 1,
      ranked: ["a", "b"],
      gold: "b",
      cited: "b",
      answer: "42",
      expected: "42",
    },
    "Retrieval miss",
  ],
  [
    "Wrong citation",
    {
      k: 2,
      ranked: ["a", "b"],
      gold: "b",
      cited: "a",
      answer: "42",
      expected: "42",
    },
    "Citation miss",
  ],
  [
    "Grounded ID",
    {
      k: 2,
      ranked: ["a", "b"],
      gold: "b",
      cited: "b",
      answer: "42",
      expected: "42",
    },
    "Pass",
  ],
];
