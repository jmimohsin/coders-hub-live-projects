import { run } from "../main.mjs";
export async function summarize({ start, goal, rows, updated }, now = Date.now()) {
  const day = 86400000;
  if (!/^\d{4}-\d\d-\d\d$/.test(start) || new Date(start).toISOString().slice(0, 10) !== start)
    throw Error("Use a valid YYYY-MM-DD start");
  const dates = Array.from({ length: 7 }, (_, i) =>
    new Date(Date.parse(start) + day * i).toISOString().slice(0, 10),
  );
  const counts = new Map();
  for (const [date, count] of rows) {
    if (!dates.includes(date) || counts.has(date)) throw Error("Duplicate or out-of-week date");
    if (!Number.isSafeInteger(count) || count < 0 || count > 1000000) throw Error("Invalid count");
    counts.set(date, count);
  }
  const daily = dates.map((date) => counts.get(date) ?? null);
  const hoursOld = (now - Date.parse(updated)) / 3600000;
  if (!Number.isFinite(hoursOld) || hoursOld < 0 || !Number.isSafeInteger(goal) || goal < 0)
    throw Error("Invalid timestamp or goal");
  return { dates, daily, goal, ...(await run({ daily, hoursOld, goal })) };
}
