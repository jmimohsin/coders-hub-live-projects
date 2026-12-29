import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Only both factors together can rotate the session, before the limit.
for (const passwordOK of [true, false])
  for (const secondFactorOK of [true, false]) {
    const factors = { passwordOK, secondFactorOK };
    const allowed = passwordOK && secondFactorOK;
    assert.deepEqual(await run({ ...factors, attempts: 4 }), {
      result: allowed ? "Signed in" : "Try again",
      rotate: allowed,
    });
    assert.deepEqual(await run({ ...factors, attempts: 5 }), { result: "Wait", rotate: false });
  }
