// Order Management Backend · local training example
export async function run(input) {
  // Step 1 · New order
  if (!Array.isArray(input?.actions) || !input.actions.every((a) => typeof a === "string"))
    throw new TypeError("Supply a list of order actions.");
  let state = "New";
  const history = [];
  // Step 2 · Allowed moves
  const rules = new Map([
    ["New:pay", "Paid"],
    ["New:cancel", "Cancelled"],
    ["Paid:ship", "Shipped"],
    ["Paid:cancel", "Refund due"],
  ]);
  // Step 3 · Apply events
  for (const action of input.actions) {
    const next = rules.get(state + ":" + action);
    history.push({ action, accepted: !!next });
    state = next ?? state;
  }
  // Step 4 · Audit history
  return { result: state, history };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Early shipment",
    {
      actions: ["ship"],
    },
    "New",
  ],
  [
    "Dispatched",
    {
      actions: ["pay", "ship", "cancel"],
    },
    "Shipped",
  ],
  [
    "Cancellation",
    {
      actions: ["pay", "cancel"],
    },
    "Refund due",
  ],
];
