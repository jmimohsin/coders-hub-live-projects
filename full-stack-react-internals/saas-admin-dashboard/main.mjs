// SaaS Admin Dashboard · local training example
export async function run(input) {
  // Step 1 · Workspace
  const { team, members, limit } = input;
  // Step 2 · Scope members
  const visible = members.filter(([id]) => id === team);
  // Step 3 · Active seats
  const used = visible.filter(([, state]) => state === "active").length;
  // Step 4 · Seat balance
  const roles = { Jo: "Admin", Ali: "Member", Lin: "Member", Tia: "Admin" };
  const matches = visible.filter(
    ([, , name]) =>
      (!input.role || input.role === "All" || roles[name] === input.role) &&
      name.toLowerCase().includes((input.search ?? "").toLowerCase()),
  );
  const size = input.pageSize ?? 2;
  const pages = Math.ceil(matches.length / size);
  const page = Math.min(input.page ?? 1, Math.max(1, pages));
  return {
    result: Math.max(0, limit - used),
    used,
    overage: Math.max(0, used - limit),
    page: pages ? page : 0,
    pages,
    members: matches.slice((page - 1) * size, page * size).map((row) => row[2]),
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Team A",
    {
      team: "A",
      limit: 2,
      members: [
        ["A", "active", "Jo"],
        ["A", "invited", "Ali"],
        ["B", "active", "Lin"],
        ["B", "active", "Tia"],
      ],
    },
    1,
  ],
  [
    "Team B",
    {
      team: "B",
      limit: 2,
      members: [
        ["A", "active", "Jo"],
        ["A", "invited", "Ali"],
        ["B", "active", "Lin"],
        ["B", "active", "Tia"],
      ],
    },
    0,
  ],
  [
    "Team C",
    {
      team: "C",
      limit: 2,
      members: [
        ["A", "active", "Jo"],
        ["A", "invited", "Ali"],
        ["B", "active", "Lin"],
        ["B", "active", "Tia"],
      ],
    },
    2,
  ],
];
