// Recommendation Engine · local training example
export async function run(input) {
  // Step 1 · Viewing history
  const { likes, seen, catalog } = input;
  const strings = (items) => Array.isArray(items) && items.every((t) => typeof t === "string");
  if (
    !strings(likes) ||
    !strings(seen) ||
    !Array.isArray(catalog) ||
    !catalog.every(
      (row) =>
        Array.isArray(row) && row.length === 2 && typeof row[0] === "string" && strings(row[1]),
    )
  )
    throw new TypeError("Use lists of interests, seen titles and title/tag pairs.");
  // Step 2 · Build profile
  const profile = new Set(likes);
  // Step 3 · Score titles
  const ranked = catalog
    .filter(([name]) => !seen.includes(name))
    .map(([name, tags]) => {
      const matches = [...profile].filter((t) => tags.includes(t));
      return {
        name,
        matches,
        score: matches.length / Math.max(1, new Set([...profile, ...tags]).size),
      };
    })
    .sort((a, b) => b.score - a.score);
  // Step 4 · Recommend
  return { result: ranked[0]?.score ? ranked[0].name : "Ask for interests", ranked };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Space fan",
    {
      likes: ["space"],
      seen: ["Moon"],
      catalog: [
        ["Moon", ["space"]],
        ["Voyage", ["space", "history"]],
        ["Reef", ["ocean"]],
      ],
    },
    "Voyage",
  ],
  [
    "Ocean fan",
    {
      likes: ["ocean"],
      seen: ["Moon"],
      catalog: [
        ["Moon", ["space"]],
        ["Voyage", ["space", "history"]],
        ["Reef", ["ocean"]],
      ],
    },
    "Reef",
  ],
  [
    "New account",
    {
      likes: [],
      seen: ["Moon"],
      catalog: [
        ["Moon", ["space"]],
        ["Voyage", ["space", "history"]],
        ["Reef", ["ocean"]],
      ],
    },
    "Ask for interests",
  ],
];
