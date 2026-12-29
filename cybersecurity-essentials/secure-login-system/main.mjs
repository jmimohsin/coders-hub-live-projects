// Secure Login System · local training example
export async function run(input) {
  // Step 1 · Login attempt
  const { attempts, passwordOK, secondFactorOK } = input ?? {};
  if (!Number.isSafeInteger(attempts) || attempts < 0)
    return { result: "Try again", rotate: false };
  // Step 2 · Rate limit
  if (attempts >= 5) return { result: "Wait", rotate: false };
  // Step 3 · Verify factors
  if (typeof passwordOK !== "boolean" || typeof secondFactorOK !== "boolean")
    return { result: "Try again", rotate: false };
  const valid = passwordOK && secondFactorOK;
  // Step 4 · Session action
  return { result: valid ? "Signed in" : "Try again", rotate: valid };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Verified",
    {
      attempts: 0,
      passwordOK: true,
      secondFactorOK: true,
    },
    "Signed in",
  ],
  [
    "Missing factor",
    {
      attempts: 1,
      passwordOK: true,
      secondFactorOK: false,
    },
    "Try again",
  ],
  [
    "Cooldown",
    {
      attempts: 5,
      passwordOK: true,
      secondFactorOK: true,
    },
    "Wait",
  ],
];
