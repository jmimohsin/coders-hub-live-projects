// Chat with Your PDFs · local training example
export async function run(input) {
  // Step 1 · Page text
  const { pages, question } = input;
  // Step 2 · Query words
  const words = (s) => new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
  const keys = [...words(question)].filter((w) => w.length > 2);
  // Step 3 · Rank pages
  const hits = pages
    .map((text, i) => {
      const bag = words(text);
      return { page: i + 1, text, score: keys.filter((k) => bag.has(k)).length };
    })
    .sort((a, b) => b.score - a.score);
  // Step 4 · Cite evidence
  const best = hits[0];
  return best?.score
    ? { result: "Page " + best.page, quote: best.text, matches: best.score }
    : { result: "No evidence" };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Return policy",
    {
      pages: ["Shipping takes five days.", "Returns accepted within 30 days."],
      question: "Returns",
    },
    "Page 2",
  ],
  [
    "Shipping",
    {
      pages: ["Shipping takes five days.", "Returns accepted within 30 days."],
      question: "Shipping",
    },
    "Page 1",
  ],
  [
    "Missing policy",
    {
      pages: ["Returns within 30 days."],
      question: "Warranty",
    },
    "No evidence",
  ],
];
