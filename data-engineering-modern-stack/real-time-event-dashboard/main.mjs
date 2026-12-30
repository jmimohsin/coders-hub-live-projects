// Real-Time Event Dashboard · local training example
export async function run(input) {
  // Step 1 · Event log
  const { now, width, events } = input;
  // Step 2 · Window bounds
  if (!Number.isFinite(now) || !Number.isFinite(width) || width < 0)
    throw new RangeError("Use a finite time and a nonnegative window width.");
  if (
    !Array.isArray(events) ||
    !events.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 2 &&
        typeof row[0] === "string" &&
        row[0].trim() &&
        Number.isFinite(row[1]),
    )
  )
    throw new TypeError("Each event needs an ID and a timestamp.");
  const active = events.filter(([, time]) => time > now - width && time <= now);
  // Step 3 · Deduplicate
  const ids = new Set(active.map(([id]) => id));
  // Step 4 · Live count
  return { result: ids.size, ids: [...ids], duplicates: active.length - ids.size };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Second 10",
    {
      now: 10,
      width: 10,
      events: [
        ["a", 1],
        ["b", 5],
        ["b", 5],
        ["c", 11],
      ],
    },
    2,
  ],
  [
    "Second 15",
    {
      now: 15,
      width: 10,
      events: [
        ["a", 1],
        ["b", 5],
        ["b", 5],
        ["c", 11],
      ],
    },
    1,
  ],
  [
    "Second 21",
    {
      now: 21,
      width: 10,
      events: [
        ["a", 1],
        ["b", 5],
        ["b", 5],
        ["c", 11],
      ],
    },
    0,
  ],
];
