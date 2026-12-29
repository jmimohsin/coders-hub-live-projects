// LRU Cache Implementation · local training example
export async function run(input) {
  // Step 1 · Key requests
  if (!Number.isSafeInteger(input.capacity) || input.capacity < 0)
    throw new RangeError("Capacity must be a nonnegative integer.");
  if (!Array.isArray(input.keys)) throw new TypeError("Keys must be an array.");
  const cache = new Map(),
    evicted = [];
  let hits = 0;
  // Step 2 · Find hits
  for (const key of input.keys) {
    if (cache.has(key)) hits++;
    // Step 3 · Refresh order
    cache.delete(key);
    cache.set(key, true);
    // Step 4 · Evict oldest
    if (cache.size > input.capacity) {
      const oldest = cache.keys().next().value;
      cache.delete(oldest);
      evicted.push(oldest);
    }
  }
  return { result: hits, oldestFirst: [...cache.keys()], evicted };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Capacity 2",
    {
      capacity: 2,
      keys: ["A", "B", "A", "C", "A", "A"],
    },
    3,
  ],
  [
    "Capacity 1",
    {
      capacity: 1,
      keys: ["A", "B", "A", "C", "A", "A"],
    },
    1,
  ],
  [
    "Capacity 0",
    {
      capacity: 0,
      keys: ["A", "B", "A", "C", "A", "A"],
    },
    0,
  ],
];
