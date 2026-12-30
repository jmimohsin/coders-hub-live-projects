import { Cache } from "./cache.mjs";
export function replay(keys, limit, trace = false) {
  const cache = new Cache(limit),
    steps = [];
  let hits = 0;
  for (const key of keys) {
    const { hit } = cache.get(key);
    let evicted;
    if (hit) hits++;
    else evicted = cache.put(key, key);
    if (trace) steps.push({ key, hit, evicted, order: cache.keys().join(" → ") });
  }
  return {
    limit,
    hits,
    misses: keys.length - hits,
    ratio: keys.length ? hits / keys.length : 0,
    steps,
  };
}
