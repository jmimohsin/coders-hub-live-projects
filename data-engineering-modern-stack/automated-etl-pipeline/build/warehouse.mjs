import { DatabaseSync } from "node:sqlite";
export function warehouse(file = ":memory:") {
  const db = new DatabaseSync(file);
  db.exec(
    "CREATE TABLE IF NOT EXISTS sales(id TEXT PRIMARY KEY,cents INTEGER NOT NULL CHECK(cents>=0))",
  );
  const upsert = db.prepare(
    "INSERT INTO sales VALUES(?,?) ON CONFLICT(id) DO UPDATE SET cents=excluded.cents",
  );
  const report = () =>
    db.prepare("SELECT count(*) AS orders,coalesce(sum(cents),0) AS cents FROM sales").get();
  function load({ records, rejects }, atomic) {
    if (atomic && rejects.length) return { state: "Rejected", ...report() };
    db.exec("BEGIN IMMEDIATE");
    try {
      for (const [id, cents] of records) upsert.run(id, cents);
      const totals = report();
      db.exec("COMMIT");
      return { state: "Committed", ...totals };
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  }
  return { load, report, close: () => db.close() };
}
