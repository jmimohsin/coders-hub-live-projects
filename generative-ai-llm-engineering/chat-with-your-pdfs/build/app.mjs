import { search } from "./search.mjs";
import { createInterface } from "node:readline/promises";
function answer(pages, question) {
  const hits = search(pages, question);
  if (!hits.length) console.log("No matching passage");
  for (const hit of hits)
    console.log("Page " + hit.page + " · " + hit.matches.join(", ") + "\n" + hit.quote);
}
const [cmd, path, ...words] = process.argv.slice(2);
if (cmd === "ask") {
  const { extract } = await import("./pdf.mjs");
  const pages = await extract(path);
  if (words.length) answer(pages, words.join(" "));
  else {
    const chat = createInterface({ input: process.stdin, output: process.stdout });
    try {
      while (true) {
        const q = await chat.question("Question (blank to finish) > ");
        if (!q.trim()) break;
        answer(pages, q);
      }
    } finally {
      chat.close();
    }
  }
} else
  answer(
    ["Order received.", "Returns require a receipt within 14 days."],
    "What do returns require?",
  );
