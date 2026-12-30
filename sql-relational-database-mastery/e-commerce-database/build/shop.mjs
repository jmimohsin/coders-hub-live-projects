import { open, transaction } from "./store.mjs";
export function shop(memory = false) {
  const db = open(memory);
  db.exec(`CREATE TABLE IF NOT EXISTS products(
 sku TEXT PRIMARY KEY, cents INTEGER NOT NULL CHECK(cents>0), stock INTEGER NOT NULL CHECK(stock>=0));
 CREATE TABLE IF NOT EXISTS orders(
 receipt TEXT PRIMARY KEY, basket TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN ('paid','refunded')));
 CREATE TABLE IF NOT EXISTS lines(
 receipt TEXT REFERENCES orders, sku TEXT REFERENCES products, qty INTEGER CHECK(qty>0), unit_cents INTEGER NOT NULL,
 PRIMARY KEY(receipt,sku));
 INSERT OR IGNORE INTO products VALUES ('book',1200,4),('pen',150,10);`);
  const lineItems = db.prepare("SELECT * FROM lines WHERE receipt=?");
  function checkout(receipt, items) {
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(receipt ?? "") || !items.length)
      throw Error("Provide a receipt and at least one item");
    const cart = new Map();
    for (const [sku, qty] of items) {
      if (!Number.isSafeInteger(qty) || qty < 1 || qty > 100)
        throw Error("Use quantities from 1 to 100");
      cart.set(sku, (cart.get(sku) ?? 0) + qty);
    }
    const basket = JSON.stringify([...cart].sort());
    return transaction(db, () => {
      const existing = db.prepare("SELECT * FROM orders WHERE receipt=?").get(receipt);
      if (existing) {
        if (existing.basket !== basket) throw Error("Receipt conflict");
        return "Replay · " + existing.status;
      }
      db.prepare("INSERT INTO orders VALUES(?,?,'paid')").run(receipt, basket);
      for (const [sku, qty] of cart) {
        const row = db
          .prepare("UPDATE products SET stock=stock-? WHERE sku=? AND stock>=? RETURNING cents")
          .get(qty, sku, qty);
        if (!row) throw Error("Unavailable item: " + sku);
        db.prepare("INSERT INTO lines VALUES(?,?,?,?)").run(receipt, sku, qty, row.cents);
      }
      return "Paid";
    });
  }
  function refund(receipt) {
    return transaction(db, () => {
      if (
        !db
          .prepare("UPDATE orders SET status='refunded' WHERE receipt=? AND status='paid'")
          .run(receipt).changes
      )
        throw Error("No paid order");
      for (const { qty, sku } of lineItems.all(receipt))
        db.prepare("UPDATE products SET stock=stock+? WHERE sku=?").run(qty, sku);
      return "Refunded";
    });
  }
  function report() {
    const orders = db
      .prepare(
        "SELECT o.receipt,status,SUM(qty*unit_cents) AS cents FROM orders o JOIN lines USING(receipt) GROUP BY o.receipt,status ORDER BY o.receipt",
      )
      .all();
    return {
      orders,
      stock: db.prepare("SELECT * FROM products ORDER BY sku").all(),
      net: orders.reduce((sum, row) => sum + (row.status === "paid" ? row.cents : 0), 0),
    };
  }
  return { checkout, refund, report, close: () => db.close() };
}
