import { examples, run } from "./main.mjs";
const [model, index = "0"] = process.argv.slice(2);
if (!model || !examples[Number(index)])
  throw Error("Supply a local model name and a valid example number");
const [, input] = examples[Number(index)];
const evidence = await run(input);
const task =
  "Draft short minutes from the extracted decisions and tasks. Flag missing owners without inventing names.";
const prompt = task;
const chosen = model;
if (!evidence.tasks.length && !evidence.decisions.length) {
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
