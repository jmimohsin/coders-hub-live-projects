// Verified Retry Policy · local training example
export async function run(input) {
  // Step 1 · Byte domain
  const { cap, wrap } = input;
  const failures = [];
  // Step 2 · Double delay
  for (let wait = 0; wait < 256; wait++) {
    const doubled = wrap ? (2 * wait) % 256 : 2 * wait;
    // Step 3 · Apply ceiling
    const delay = Math.min(cap, doubled);
    // Step 4 · Check contract
    if (delay !== Math.min(cap, 2 * wait)) failures.push({ wait, delay });
  }
  const probe = input.wait ?? 128;
  const wide = probe * 2;
  return {
    wide,
    byte: wide % 256,
    selected: Math.min(cap, wrap ? wide % 256 : wide),
    result: failures[0]?.wait ?? "Pass",
    violations: failures.length,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Wide",
    {
      cap: 500,
      wrap: false,
    },
    "Pass",
  ],
  [
    "Byte wrap",
    {
      cap: 500,
      wrap: true,
    },
    128,
  ],
  [
    "Zero ceiling",
    {
      cap: 0,
      wrap: true,
    },
    "Pass",
  ],
];
