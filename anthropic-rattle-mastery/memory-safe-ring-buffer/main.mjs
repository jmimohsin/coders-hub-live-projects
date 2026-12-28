// Memory-Safe Ring Buffer · local training example
export async function run(input) {
  // Step 1 · Fixed storage
  const n = input.capacity,
    slots = Array(n).fill(null),
    queue = [];
  let head = 0,
    size = 0;
  // Step 2 · Push or pop
  for (const item of input.ops) {
    if (item === null) {
      if (size) {
        queue.shift();
        slots[head] = null;
        head = (head + 1) % n;
        size--;
      }
    }
    // Step 3 · Wrap index
    else if (size < n) {
      slots[(head + size) % n] = item;
      size++;
      queue.push(item);
    }
    // Step 4 · Compare FIFO
    if (size !== queue.length || queue.some((v, i) => slots[(head + i) % n] !== v))
      throw Error("FIFO mismatch");
  }
  return { result: queue.join("") || "Empty", slots, head, size };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Wrap",
    {
      capacity: 2,
      ops: ["A", "B", null, "C"],
    },
    "BC",
  ],
  [
    "Full",
    {
      capacity: 2,
      ops: ["A", "B", "C"],
    },
    "AB",
  ],
  [
    "Empty",
    {
      capacity: 2,
      ops: [null, "A", null],
    },
    "Empty",
  ],
];
