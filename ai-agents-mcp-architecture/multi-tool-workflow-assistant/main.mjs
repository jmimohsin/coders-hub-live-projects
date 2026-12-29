// Multi-Tool Workflow Assistant · local training example
export async function run(input) {
  // Step 1 · Tool registry
  const prices = new Map([
    ["pen", 150],
    ["book", 600],
  ]);
  const { sku, qty } = input;
  // Step 2 · Find product
  const budget = input.steps ?? 3;
  if (budget < 1) return { result: "Budget exhausted", trace: [] };
  if (input.offline && !input.fallback) return { result: "Tool unavailable", trace: ["lookup"] };
  const trace = input.offline ? ["lookup", "local catalog"] : ["lookup"];
  if (trace.length > budget) return { result: "Budget exhausted", trace: ["lookup"] };
  const unit = prices.get(sku);
  if (unit === undefined) return { result: "Unknown SKU" };
  // Step 3 · Validate count
  if (!Number.isSafeInteger(qty) || qty <= 0) return { result: "Invalid quantity" };
  // Step 4 · Draft quote
  trace.push("multiply", "draft");
  if (budget < trace.length) return { result: "Budget exhausted", trace: trace.slice(0, budget) };
  return { result: unit * qty, trace, draft: qty + " x " + sku };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Quote",
    {
      sku: "pen",
      qty: 3,
    },
    450,
  ],
  [
    "Missing item",
    {
      sku: "pad",
      qty: 2,
    },
    "Unknown SKU",
  ],
  [
    "Zero quantity",
    {
      sku: "book",
      qty: 0,
    },
    "Invalid quantity",
  ],
];
