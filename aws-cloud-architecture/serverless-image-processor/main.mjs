// Serverless Image Processor · local training example
export async function run(input) {
  // Step 1 · Object event
  const { key, pixels } = input;
  // Step 2 · Check prefix
  if (typeof key !== "string" || !key.startsWith("incoming/")) return { result: "Skipped" };
  // Step 3 · Sample pixels
  if (!/\.(pgm|png|jpe?g)$/i.test(key)) return { result: "Unsupported" };
  if (
    !Array.isArray(pixels) ||
    !pixels.length ||
    !Array.isArray(pixels[0]) ||
    !pixels[0].length ||
    pixels.some(
      (row) =>
        !Array.isArray(row) ||
        row.length !== pixels[0].length ||
        row.some((value) => !Number.isInteger(value) || value < 0 || value > 255),
    )
  )
    return { result: "Invalid grid" };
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
