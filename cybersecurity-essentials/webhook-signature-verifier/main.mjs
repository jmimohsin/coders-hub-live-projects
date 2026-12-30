// Webhook Signature Verifier · local training example
export async function run(input) {
  // Step 1 · Raw body
  const { body, received, stamp, now } = input;
  if (typeof body !== "string" || typeof received !== "string") return { result: "Rejected" };
  const encode = (s) => new TextEncoder().encode(s);
  // Step 2 · Test signature
  const key = await crypto.subtle.importKey(
    "raw",
    encode("public-test-key-only"),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encode(stamp + "." + body));
  // Step 3 · Freshness
  if (!Number.isSafeInteger(now) || !Number.isSafeInteger(stamp) || Math.abs(now - stamp) > 300)
    return { result: "Expired" };
  // Step 4 · Verify bytes
  const valid = await crypto.subtle.verify("HMAC", key, signature, encode(stamp + "." + received));
  return { result: valid ? "Verified" : "Rejected", bytes: encode(received).length };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Original",
    {
      body: "{}",
      received: "{}",
      stamp: 100,
      now: 120,
    },
    "Verified",
  ],
  [
    "Whitespace",
    {
      body: "{}",
      received: "{ }",
      stamp: 100,
      now: 120,
    },
    "Rejected",
  ],
  [
    "Late arrival",
    {
      body: "{}",
      received: "{}",
      stamp: 100,
      now: 401,
    },
    "Expired",
  ],
];
