// Payment Processing Sandbox · local training example
export async function run(input) {
  // Step 1 · Test charges
  const ledger = new Map(),
    events = [];
  // Step 2 · Lookup receipt
  for (const [key, amount] of input.charges) {
    const prior = ledger.get(key);
    // Step 3 · Compare amount
    if (prior !== undefined) {
      events.push(prior === amount ? "Replay" : "Conflict");
      continue;
    }
    // Step 4 · Settle once
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      events.push("Invalid");
      continue;
    }
    ledger.set(key, amount);
    events.push("Accepted");
  }
  return { result: [...ledger.values()].reduce((a, b) => a + b, 0), events };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Retry",
    {
      charges: [
        ["a", 500],
        ["a", 500],
      ],
    },
    500,
  ],
  [
    "Changed amount",
    {
      charges: [
        ["a", 300],
        ["a", 420],
      ],
    },
    300,
  ],
  [
    "Two charges",
    {
      charges: [
        ["a", 300],
        ["b", 420],
      ],
    },
    720,
  ],
];
