// Autocomplete Search Engine · local training example
export async function run(input) {
  // Step 1 · Search terms
  if (
    typeof input.prefix !== "string" ||
    !Array.isArray(input.words) ||
    !input.words.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 2 &&
        typeof row[0] === "string" &&
        Number.isSafeInteger(row[1]) &&
        row[1] >= 0,
    )
  )
    throw new TypeError("Use a text prefix and word/count pairs.");
  if (input.k !== undefined && (!Number.isSafeInteger(input.k) || input.k < 1))
    throw new RangeError("Choose a positive suggestion limit.");
  const root = { next: new Map(), hits: [] };
  // Step 2 · Build trie
  for (const [word, count] of input.words) {
    let node = root;
    for (const ch of word.toLowerCase()) {
      if (!node.next.has(ch)) node.next.set(ch, { next: new Map(), hits: [] });
      node = node.next.get(ch);
      node.hits.push({ word, count });
    }
  }
  // Step 3 · Walk prefix
  let node = root;
  for (const ch of input.prefix.toLowerCase()) node = node?.next.get(ch);
  // Step 4 · Rank matches
  const hits = (node?.hits ?? []).sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  return {
    result: hits[0]?.word ?? "No match",
    suggestions: hits.slice(0, input.k ?? 3),
    depth: [...input.prefix].length,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Ca",
    {
      prefix: "Ca",
      words: [
        ["cart", 5],
        ["cat", 8],
        ["cup", 7],
      ],
    },
    "cat",
  ],
  [
    "CAR",
    {
      prefix: "CAR",
      words: [
        ["cart", 5],
        ["cat", 8],
        ["cup", 7],
      ],
    },
    "cart",
  ],
  [
    "z",
    {
      prefix: "z",
      words: [
        ["cart", 5],
        ["cat", 8],
        ["cup", 7],
      ],
    },
    "No match",
  ],
];
