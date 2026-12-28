// Scalable URL Shortener · local training example
export async function run(input) {
  // Step 1 · Link request
  const store = new Map(),
    rejected = [];
  // Step 2 · Validate target
  for (const [key, url, until] of input.links) {
    if (!URL.canParse(url) || new URL(url).protocol !== "https:") {
      rejected.push(key);
      continue;
    }
    // Step 3 · Reserve code
    if (!store.has(key)) store.set(key, { url, until });
    else rejected.push(key);
  }
  // Step 4 · Resolve link
  const hit = store.get(input.key);
  return {
    result: !hit ? 404 : hit.until <= input.now ? 410 : 302,
    location: hit && hit.until > input.now ? hit.url : null,
    rejected,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "docs",
    {
      key: "docs",
      now: 10,
      links: [
        ["docs", "https://example.org", 20],
        ["docs", "https://example.com", 40],
        ["old", "https://example.org", 5],
      ],
    },
    302,
  ],
  [
    "old",
    {
      key: "old",
      now: 10,
      links: [
        ["docs", "https://example.org", 20],
        ["docs", "https://example.com", 40],
        ["old", "https://example.org", 5],
      ],
    },
    410,
  ],
  [
    "lost",
    {
      key: "lost",
      now: 10,
      links: [
        ["docs", "https://example.org", 20],
        ["docs", "https://example.com", 40],
        ["old", "https://example.org", 5],
      ],
    },
    404,
  ],
];
