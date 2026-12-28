import { examples, run } from "./main.mjs";
const [model, index = "0"] = process.argv.slice(2);
if (!model || !examples[Number(index)])
  throw Error("Supply a local model name and a valid example number");
const [, input] = examples[Number(index)];
const evidence = await run(input);
const task = "Answer the question concisely. Use the local model selected for this routing tier.";
const prompt = process.argv[4] || "Explain the three risks of stale caches in a paragraph.";
const chosen = evidence.result === "Long" ? process.env.LONG_MODEL || model : model;
if (evidence.result === "No fit") {
  console.log(evidence.result);
} else {
  const response = await fetch("http://127.0.0.1:11434/api/generate", {
    method: "POST",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: chosen,
      stream: false,
      system: task,
      prompt: JSON.stringify({ prompt, evidence }),
    }),
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) throw Error("Local model request failed: " + response.status);
  console.log((await response.json()).response);
}
