// Multi-Model AI Assistant · local training example
export async function run(input) {
  // Step 1 · Request
  const { tokens, deadline } = input;
  if (!Number.isSafeInteger(tokens) || tokens < 0 || !Number.isFinite(deadline) || deadline < 0)
    throw new RangeError("Use a nonnegative whole token count and a nonnegative deadline.");
  // Step 2 · Model catalog
  const models = [
    { name: "Long", context: 8192, ms: 800, cost: 4, reply: "The report lists three risks." },
    { name: "Fast", context: 2048, ms: 150, cost: 1, reply: "Three risks." },
  ];
  // Step 3 · Apply limits
  const eligible = models.filter((m) => m.context >= tokens && m.ms <= deadline);
  // Step 4 · Choose reply
  const chosen = eligible.sort((a, b) => a.cost - b.cost)[0];
  return {
    result: chosen?.name ?? "No fit",
    reply: chosen?.reply ?? "Reduce the request or extend the deadline.",
    eligible: eligible.map((m) => m.name),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Short prompt",
    {
      tokens: 700,
      deadline: 900,
    },
    "Fast",
  ],
  [
    "Long report",
    {
      tokens: 5000,
      deadline: 900,
    },
    "Long",
  ],
  [
    "Urgent report",
    {
      tokens: 5000,
      deadline: 300,
    },
    "No fit",
  ],
];
