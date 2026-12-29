// Real-Time Notification Service · local training example
export async function run(input) {
  // Step 1 · Event stream
  const { events, user, after } = input;
  // Step 2 · Select inbox
  const channels = [input.email ? "Email" : null, input.push ? "Push" : null].filter(Boolean);
  const inbox = events.filter((e) => e[1] === user);
  // Step 3 · Resume cursor
  const fresh = inbox.filter(([seq]) => seq > after).sort((a, b) => a[0] - b[0]);
  // Step 4 · Deliver updates
  const unique = new Map(fresh.map(([seq, , text]) => [seq, text]));
  return {
    result: unique.size,
    deliveries: [...unique.keys()].flatMap((seq) =>
      channels.map((channel) => channel + " #" + seq),
    ),
    messages: [...unique.values()],
    cursor: fresh.at(-1)?.[0] ?? after,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "New client",
    {
      user: "Jo",
      after: 0,
      events: [
        [3, "Jo", "Ready"],
        [2, "Ali", "Sent"],
        [1, "Jo", "Paid"],
        [3, "Jo", "Ready"],
      ],
    },
    2,
  ],
  [
    "Reconnect",
    {
      user: "Jo",
      after: 1,
      events: [
        [3, "Jo", "Ready"],
        [2, "Ali", "Sent"],
        [1, "Jo", "Paid"],
        [3, "Jo", "Ready"],
      ],
    },
    1,
  ],
  [
    "Caught up",
    {
      user: "Jo",
      after: 3,
      events: [
        [3, "Jo", "Ready"],
        [2, "Ali", "Sent"],
        [1, "Jo", "Paid"],
        [3, "Jo", "Ready"],
      ],
    },
    0,
  ],
];
