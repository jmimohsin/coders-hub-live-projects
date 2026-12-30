// AI Meeting Summarizer · local training example
export async function run(input) {
  // Step 1 · Transcript
  if (typeof input?.transcript !== "string") throw new TypeError("Supply a text transcript.");
  const lines = input.transcript.split("\n").map((s) => s.trim());
  // Step 2 · Find decisions
  const decisions = lines
    .filter((s) => s.startsWith("Decision:"))
    .map((s) => s.slice(9).trim())
    .filter(Boolean);
  // Step 3 · Assign owners
  const tasks = lines
    .filter((s) => s.startsWith("Action:"))
    .map((s) => {
      const [name, ...rest] = s.slice(7).split(":");
      return {
        owner: rest.length ? name.trim() : "",
        task: rest.length ? rest.join(":").trim() : name.trim(),
      };
    })
    .filter((t) => t.task.length > 0);
  // Step 4 · Review minutes
  const missing = tasks.filter((t) => !t.owner).length;
  return { result: missing + " unassigned", decisions, tasks };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Sprint review",
    {
      transcript: "Decision: Launch Friday\nAction: Mia: Publish notes\nAction: Check translations",
    },
    "1 unassigned",
  ],
  [
    "Assigned",
    {
      transcript: "Action: Lee: Review at 15:00",
    },
    "0 unassigned",
  ],
  [
    "Loose ends",
    {
      transcript: "Action: : Review\nAction: Call supplier",
    },
    "2 unassigned",
  ],
];
