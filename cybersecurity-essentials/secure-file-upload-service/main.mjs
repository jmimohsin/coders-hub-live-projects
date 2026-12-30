// Real uploads also need content-based MIME detection and malware scanning before release.
// Secure File Upload Service · local training example
export async function run(input) {
  // Step 1 · Upload metadata
  const { name, text, limit } = input;
  // Step 2 · Limit bytes
  const bytes = new TextEncoder().encode(text).length;
  if (bytes > limit) return { result: "Too large", bytes };
  // Step 3 · Check text
  const allowed = /^[a-z0-9_-]+\.txt$/i.test(name) && !text.includes("\0");
  // Step 4 · Quarantine
  return { result: allowed ? "Quarantine" : "Rejected", bytes, public: false };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Text",
    {
      name: "notes.txt",
      text: "hello",
      limit: 5,
    },
    "Quarantine",
  ],
  [
    "Other type",
    {
      name: "notes.html",
      text: "hello",
      limit: 5,
    },
    "Rejected",
  ],
  [
    "Byte limit",
    {
      name: "memo.txt",
      text: "🌳🌳",
      limit: 5,
    },
    "Too large",
  ],
];
