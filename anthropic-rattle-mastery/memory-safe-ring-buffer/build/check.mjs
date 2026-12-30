import { Ring } from "./ring.mjs";
export function replay(capacity, ops, create = (n) => new Ring(n)) {
  const ring = create(capacity),
    queue = [],
    steps = [];
  for (const op of ops) {
    let expected, actual;
    if (op === null) {
      expected = queue.length ? queue.shift() : null;
      actual = ring.pop();
    } else {
      expected = queue.length < capacity;
      if (expected) queue.push(op);
      actual = ring.push(op);
    }
    const { head, size, slots } = ring.snapshot();
    const valid =
      actual === expected &&
      size === queue.length &&
      slots.length === capacity &&
      Number.isInteger(head) &&
      head >= 0 &&
      head < capacity &&
      slots.every((value, i) => value === (queue[(i - head + capacity) % capacity] ?? null));
    if (!valid) throw Error("Counterexample: " + JSON.stringify(ops.slice(0, steps.length + 1)));
    steps.push({
      operation: op ?? "pop",
      actual,
      head,
      size,
      slots: JSON.stringify(slots),
      fifo: queue.join(" "),
    });
  }
  return steps;
}
export function sweep(capacity, depth) {
  if (!Number.isInteger(depth) || depth < 1 || depth > 8) throw Error("Choose depth 1–8");
  let count = 0;
  function visit(ops) {
    if (ops.length === depth) {
      replay(capacity, ops);
      count++;
      return;
    }
    for (const next of ["A", "B", null]) visit([...ops, next]);
  }
  visit([]);
  return count;
}
