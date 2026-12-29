// Scheduled Playwright Monitoring · local training example
export async function run(input) {
  // Step 1 · Check history
  let streak = 0,
    open = false;
  const alerts = [];
  // Step 2 · Failure streak
  input.passes.forEach((observed, i) => {
    const pass = !input.selectorBroken && (observed || (input.retry && input.recoversAt === i));
    streak = pass ? 0 : streak + 1;
    // Step 3 · Open incident
    if (streak === 2) {
      open = true;
      alerts.push("trace-" + i + ".zip");
    }
    // Step 4 · Recovery
    if (pass && open) {
      open = false;
      alerts.push("Recovered");
    }
  });
  return { result: open ? "Incident" : alerts.length ? "Recovered" : "Quiet", alerts };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Transient",
    {
      passes: [false, true],
    },
    "Quiet",
  ],
  [
    "Persistent",
    {
      passes: [false, false, false],
    },
    "Incident",
  ],
  [
    "Recovery",
    {
      passes: [false, false, true],
    },
    "Recovered",
  ],
];
