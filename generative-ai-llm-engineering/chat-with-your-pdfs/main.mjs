// Chat with Your PDFs · local training example
export async function run(input) {
  // Step 1 · Page text
  const { pages, question } = input;
  if (
    !Array.isArray(pages) ||
    !pages.every((page) => typeof page === "string") ||
    typeof question !== "string"
  )
    throw new TypeError("Supply text pages and a question.");
  // Step 2 · Query words
  const words = (s) => new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
  const keys = [...words(question)].filter((w) => w.length > 2);
  // Step 3 · Rank pages
  const width = input.chunkWords;
  let best;
  for (const [i, page] of pages.entries()) {
    const tokens = page.match(/\S+/gu) ?? [];
    const chunks = [];
    if (Number.isSafeInteger(width) && width > 0) {
      for (let start = 0; start < tokens.length; start += width)
        chunks.push(tokens.slice(start, start + width).join(" "));
    } else chunks.push(page);
    for (const text of chunks) {
      const bag = words(text);
      const score = keys.filter((k) => bag.has(k)).length;
      if (!best || score > best.score) best = { page: i + 1, text, score };
    }
  }
  // Step 4 · Cite evidence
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
