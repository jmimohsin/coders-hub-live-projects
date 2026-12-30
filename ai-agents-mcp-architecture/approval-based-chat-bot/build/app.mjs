import { queue } from "./queue.mjs";
import { createInterface } from "node:readline/promises";
const demo = process.argv[2] !== "chat";
const bot = queue(demo);
try {
  if (demo) {
    const { id } = bot.draft("support", "Ticket received");
    bot.approve(id, 1);
    bot.draft("ops", "Check queue", id);
    try {
      bot.send(id);
    } catch (e) {
      console.log(e.message);
    }
    bot.approve(id, 2);
    bot.send(id);
    console.table(bot.audit());
    console.table(bot.inbox());
  } else {
    const ui = createInterface({ input: process.stdin, output: process.stdout });
    console.log(
      "draft support MESSAGE | edit ID ops MESSAGE | list | approve ID REVISION | send ID | inbox | audit | quit",
    );
    try {
      while (true) {
        const [cmd, a, b, ...words] = (await ui.question("bot > ")).trim().split(/\s+/);
        if (cmd === "quit") break;
        try {
          switch (cmd) {
            case "draft":
              console.table([bot.draft(a, [b, ...words].join(" "))]);
              break;
            case "edit":
              console.table([bot.draft(b, words.join(" "), Number(a))]);
              break;
            case "approve":
              bot.approve(Number(a), Number(b));
              console.log("Approved");
              break;
            case "send":
              bot.send(Number(a));
              console.log("Delivered locally");
              break;
            case "inbox":
            case "audit":
            case "list":
              console.table(bot[cmd]());
              break;
            default:
              console.log("Try list, inbox or audit");
          }
        } catch (e) {
          console.log(e.message);
        }
      }
    } finally {
      ui.close();
    }
  }
} finally {
  bot.close();
}
