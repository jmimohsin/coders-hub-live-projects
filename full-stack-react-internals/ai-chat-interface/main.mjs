// AI Chat Interface · local training example
export async function run(input) {
  // Step 1 · Chat turn
  const { request, events } = input;
  if (!Number.isSafeInteger(request) || !Array.isArray(events))
    throw new TypeError("Use a numeric request ID and an event list.");
  let text = "",
    cancelled = false;
  // Step 2 · Read chunks
  for (const event of events) {
    if (
      !Array.isArray(event) ||
      event.length !== 2 ||
      !Number.isSafeInteger(event[0]) ||
      (typeof event[1] !== "string" && event[1] !== null)
    )
      throw new TypeError("Use an ID and a text chunk or null.");
    const [id, chunk] = event;
    // Step 3 · Filter stream
    if (id !== request) continue;
    if (chunk === null) {
      cancelled = true;
      break;
    }
    text += chunk;
  }
  // Step 4 · Display reply
  return { result: text || "Empty", cancelled };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Stream",
    {
      request: 1,
      events: [
        [1, "Hello"],
        [1, " there"],
      ],
    },
    "Hello there",
  ],
  [
    "Cancel",
    {
      request: 1,
      events: [
        [1, "Hi"],
        [1, null],
        [1, "!"],
      ],
    },
    "Hi",
  ],
  [
    "Stale turn",
    {
      request: 1,
      events: [[2, "Old"]],
    },
    "Empty",
  ],
];
