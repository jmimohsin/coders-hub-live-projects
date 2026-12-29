// Authentication REST API · local training example
export async function run(input) {
  // Step 1 · HTTP request
  const { session, path } = input;
  // Step 2 · Verify session
  const sessions = new Map([
    ["demo-a", "member"],
    ["demo-b", "admin"],
  ]);
  const role = sessions.get(session);
  if (input.age !== undefined && (!Number.isFinite(input.age) || input.age < 0))
    return { result: 401 };
  if (!role || (input.age ?? 0) >= 300) return { result: 401 };
  // Step 3 · Check role
  if (path === "/audit" && role !== "admin") return { result: 403 };
  // Step 4 · HTTP status
  return { result: path === "/audit" || path === "/me" ? 200 : 404, role };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Anonymous",
    {
      session: "missing",
      path: "/audit",
    },
    401,
  ],
  [
    "Member",
    {
      session: "demo-a",
      path: "/audit",
    },
    403,
  ],
  [
    "Admin",
    {
      session: "demo-b",
      path: "/audit",
    },
    200,
  ],
];
