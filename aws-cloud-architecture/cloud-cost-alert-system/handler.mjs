import { run } from "./main.mjs";
export async function handler(event) {
  const { daily, budget, days, sent } = event;
  if (
    !Array.isArray(daily) ||
    !daily.every(Number.isFinite) ||
    !Number.isInteger(days) ||
    days < 1 ||
    days > 31 ||
    daily.length > days ||
    !Number.isFinite(budget) ||
    budget <= 0 ||
    typeof sent !== "boolean"
  )
    throw Error("Invalid cost snapshot");
  const verdict = await run(event);
  return {
    ...verdict,
    alert:
      verdict.result === "Alert"
        ? "Forecast " + verdict.forecast + " reaches budget " + budget
        : null,
  };
}
