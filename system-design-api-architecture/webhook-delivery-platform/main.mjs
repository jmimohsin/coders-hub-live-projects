// Webhook Delivery Platform · local training example
export async function run(input) {
  // Step 1 · Queued event
  const { event, statuses } = input,
    delays = [];
  // Step 2 · Delivery result
  for (const status of statuses.slice(0, 3)) {
    if (status >= 200 && status < 300) return { result: "Delivered", event, delays };
    // Step 3 · Retry budget
    if (status !== 429 && status < 500) return { result: "Rejected", event, delays };
    if (delays.length === 2) break;
    delays.push((input.baseDelay ?? 1) * 2 ** delays.length);
  }
  // Step 4 · Final queue
  return {
    result:
      delays.length === 2 && statuses.length >= 3
        ? input.deadLetter === false
          ? "Exhausted"
          : "Dead letter"
        : "Retry pending",
    event,
    delays,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Recovery",
    {
      event: "e7",
      statuses: [503, 429, 204],
    },
    "Delivered",
  ],
  [
    "Bad request",
    {
      event: "e7",
      statuses: [400],
    },
    "Rejected",
  ],
  [
    "Exhausted",
    {
      event: "e7",
      statuses: [500, 502, 503],
    },
    "Dead letter",
  ],
];
