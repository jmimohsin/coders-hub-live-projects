// Approval-Based Chat Bot · local training example
export async function run(input) {
  // Step 1 · Draft request
  const { draft, approved, used } = input;
  const complete = (message) =>
    typeof message?.to === "string" &&
    message.to.trim() &&
    typeof message.text === "string" &&
    message.text.trim();
  if (!complete(draft) || !complete(approved) || typeof used !== "boolean")
    return { result: "Needs approval" };
  // Step 2 · Review payload
  if (!approved || used) return { result: "Needs approval" };
  // Step 3 · Match consent
  const same = approved.to === draft.to && approved.text === draft.text;
  // Step 4 · Local outbox
  return same ? { result: "Queued", outbox: [draft] } : { result: "Review changes" };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Approved",
    {
      draft: {
        to: "Jo",
        text: "Ready",
      },
      approved: {
        to: "Jo",
        text: "Ready",
      },
      used: false,
    },
    "Queued",
  ],
  [
    "New recipient",
    {
      draft: {
        to: "Kai",
        text: "Ready",
      },
      approved: {
        to: "Jo",
        text: "Ready",
      },
      used: false,
    },
    "Review changes",
  ],
  [
    "Reused",
    {
      draft: {
        to: "Jo",
        text: "Ready",
      },
      approved: {
        to: "Jo",
        text: "Ready",
      },
      used: true,
    },
    "Needs approval",
  ],
];
