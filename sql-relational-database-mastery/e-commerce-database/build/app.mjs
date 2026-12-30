import { shop } from "./shop.mjs";
const [command = "demo", receipt, ...items] = process.argv.slice(2);
const store = shop(command === "demo");
try {
  if (command === "demo") {
    const cart = [
      ["book", 1],
      ["pen", 2],
    ];
    console.log(store.checkout("r1", cart), store.checkout("r1", cart));
  } else if (command === "buy") {
    console.log(
      store.checkout(
        receipt,
        items.map((item) => {
          const match = /^(book|pen):([0-9]+)$/.exec(item);
          if (!match) throw Error("Use book:1 or pen:2");
          return [match[1], Number(match[2])];
        }),
      ),
    );
  } else if (command === "refund") console.log(store.refund(receipt));
  else if (command !== "report") throw Error("Choose buy, refund or report");
  const { orders, stock, net } = store.report();
  console.table(orders);
  console.table(stock);
  console.log("Net cents:", net);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  store.close();
}
