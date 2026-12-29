// Serverless File-Sharing App · local training example
export async function run(input) {
  // Step 1 · Share request
  const { reader, grant, now } = input;
  // Step 2 · Check recipient
  if (reader !== grant.reader || !grant.key.startsWith("private/")) return { result: "Denied" };
  // Step 3 · Check expiry
  const ttl = Math.min(300, grant.expires - now);
  if (ttl <= 0) return { result: "Expired" };
  // Step 4 · Grant access
  return { result: "Allowed", object: grant.key, seconds: ttl };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Owner",
    {
      reader: "Ada",
      grant: {
        reader: "Ada",
        expires: 900,
        key: "private/report.pdf",
      },
      now: 100,
    },
    "Allowed",
  ],
  [
    "Other user",
    {
      reader: "Sam",
      grant: {
        reader: "Ada",
        expires: 900,
        key: "private/report.pdf",
      },
      now: 100,
    },
    "Denied",
  ],
  [
    "Deadline",
    {
      reader: "Ada",
      grant: {
        reader: "Ada",
        expires: 900,
        key: "private/report.pdf",
      },
      now: 900,
    },
    "Expired",
  ],
];
