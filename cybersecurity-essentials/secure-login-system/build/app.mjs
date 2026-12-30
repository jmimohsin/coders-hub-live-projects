import { createInterface } from "node:readline/promises";
import { enroll } from "./accounts.mjs";
import { signIn } from "./session.mjs";
const { password, verify } = enroll();
let inbox;
const auth = signIn(verify, (code) => {
  inbox = code;
});
if (process.argv[2] === "play") {
  const ui = createInterface({ input: process.stdin, output: process.stdout });
  console.log("Use only this temporary password. Input is visible:", password);
  let token;
  try {
    while (true) {
      const command = await ui.question("login / profile / logout / quit > ");
      if (command === "quit") break;
      if (command === "login") {
        if (!auth.start(await ui.question("Temporary password > "))) {
          console.log("Denied. After five failures wait 60 seconds.");
          continue;
        }
        console.log("Simulated inbox ·", inbox);
        const next = auth.finish(await ui.question("Single-use code > "));
        if (next) token = next;
        console.log(next ? "Signed in" : "Challenge rejected");
      } else if (command === "profile") console.log(auth.profile(token));
      else if (command === "logout") {
        auth.logout();
        token = undefined;
        console.log("Signed out");
      }
    }
  } finally {
    ui.close();
  }
} else {
  console.log(auth.profile());
  auth.start(password);
  const token = auth.finish(inbox);
  console.log(auth.profile(token));
  auth.logout();
  console.log(auth.profile(token));
}
