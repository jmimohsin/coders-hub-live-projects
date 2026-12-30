import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
export function enroll() {
  const salt = randomBytes(16);
  const password = randomBytes(15).toString("base64url");
  // Synchronous work is confined to this single-user terminal exercise.
  const derive = (value) =>
    scryptSync(value, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 });
  const hash = derive(password);
  return { password, verify: (value) => timingSafeEqual(hash, derive(value)) };
}
