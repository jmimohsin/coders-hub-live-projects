// Automated CI/CD Pipeline · local training example
export async function run(input) {
  // Step 1 · Build ID
  const { build, tested, passed, approved } = input ?? {};
  if (typeof build !== "string" || !build.trim() || typeof passed !== "boolean")
    return { result: "Blocked" };
  // Step 2 · Run tests
  if (!passed || tested !== build) return { result: "Blocked" };
  // Step 3 · Review release
  if (approved !== build) return { result: "Await approval" };
  // Step 4 · Promote build
  return { result: "Promote", artifact: build };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Ready",
    {
      build: "v7",
      tested: "v7",
      passed: true,
      approved: "v7",
    },
    "Promote",
  ],
  [
    "Old tests",
    {
      build: "v7",
      tested: "v6",
      passed: true,
      approved: "v7",
    },
    "Blocked",
  ],
  [
    "New build",
    {
      build: "v7",
      tested: "v7",
      passed: true,
      approved: "v6",
    },
    "Await approval",
  ],
];
