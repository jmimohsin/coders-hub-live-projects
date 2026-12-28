// AI Chat Interface · local training example
export async function run(input) {
  // Step 1 · Chat turn
  const { request, events } = input;
  let text = "",
    cancelled = false;
  // Step 2 · Read chunks
  for (const [id, chunk] of events) {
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
