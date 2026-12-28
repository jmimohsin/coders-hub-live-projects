import { readFile } from "node:fs/promises";
import { run, examples } from "./main.mjs";
const path = process.argv[2];
const items = path
  ? JSON.parse(await readFile(path, "utf8")).items
  : examples.map(([name, item]) => ({ ...item, metadata: { name, generation: item.generation } }));
const results = [];
for (const { metadata, spec, status } of items) {
  const row = await run({
    spec: { replicas: spec.replicas ?? 1 },
    generation: metadata.generation,
    status: { updatedReplicas: 0, replicas: 0, availableReplicas: 0, ...status },
  });
  results.push({ name: metadata.name, namespace: metadata.namespace ?? "default", ...row });
}
console.table(results);
