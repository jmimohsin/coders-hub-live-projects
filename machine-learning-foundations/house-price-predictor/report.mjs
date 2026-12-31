import { readFile, writeFile } from "node:fs/promises";
import { examples, run } from "./main.mjs";
const args = process.argv.slice(2);
const out = args.indexOf("--out");
const output = out === -1 ? "report.html" : args[out + 1];
if (!output || !/\.html$/i.test(output))
  throw Error("Choose an HTML filename with --out name.html");
if (out !== -1) args.splice(out, 2);
if (args.length > 1) throw Error("Usage: node report.mjs [samples.json] [--out report.html]");
const source = args[0];
const rows = source ? JSON.parse(await readFile(source, "utf8")) : examples;
const escape = (text) =>
  String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const results = await Promise.all(
  rows.map(async ([label, input]) => ({ label, ...(await run(input)) })),
);
const cards = results
  .map(({ label, result, ...data }) => {
    const facts = {
      Baseline: data.baseline ?? "Unavailable",
      "Observed minus estimate": data.residual ?? "No residual",
      "Training range":
        data.extrapolated == null
          ? "Needs more than one size"
          : data.extrapolated
            ? "Outside the training range"
            : "Within the training range",
    };
    const rows = Object.entries(facts)
      .map(([name, value]) => `<dt>${escape(name)}</dt><dd>${escape(value)}</dd>`)
      .join("");
    return `<article>
<h2>${escape(label)}</h2>Estimated price<strong>${escape(result)}</strong>
<dl>${rows}</dl>
<details><summary>Inspect raw output</summary><pre>${escape(JSON.stringify({ result, ...data }, null, 2))}</pre></details>
</article>`;
  })
  .join("");
await writeFile(
  output,
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>House Price Predictor</title>
<style>body{font:1rem system-ui;margin:5%;color:#142b49}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}article{border:1px solid #bed3ed;border-radius:16px;padding:18px;min-width:0}strong{display:block;font-size:2rem;color:#085ed3}pre{white-space:pre-wrap;overflow-wrap:anywhere}article{overflow-wrap:anywhere}dt{margin-top:.8rem;font-weight:600}dd{margin:.2rem 0}summary{cursor:pointer;color:#085ed3}</style>
<h1>House Price Predictor</h1><p>Estimate price · Predict from the mean and flag sizes outside the sample.</p><main>${cards}</main>`,
  { flag: "wx" },
);
console.log("Created", output);
