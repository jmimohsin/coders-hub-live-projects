// Serverless Image Processor · local training example
export async function run(input) {
  // Step 1 · Object event
  const { key, pixels } = input;
  // Step 2 · Check prefix
  if (!key.startsWith("incoming/")) return { result: "Skipped" };
  // Step 3 · Sample pixels
  const half = (rows) => rows.filter((_, i) => i % 2 === 0);
  const image = half(pixels).map(half);
  // Step 4 · Write preview
  return {
    result: image[0].length + "x" + image.length,
    key: key.replace("incoming/", "thumb/"),
    image,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Photo",
    {
      pixels: [
        [0, 50, 80],
        [40, 90, 23],
        [98, 6, 200],
      ],
      key: "incoming/a.pgm",
    },
    "2x2",
  ],
  [
    "Tiny image",
    {
      pixels: [[255]],
      key: "incoming/a.pgm",
    },
    "1x1",
  ],
  [
    "Output event",
    {
      pixels: [[100, 200]],
      key: "thumb/a.pgm",
    },
    "Skipped",
  ],
];
