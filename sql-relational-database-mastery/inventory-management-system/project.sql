PRAGMA foreign_keys=ON;
CREATE TABLE stock(sku TEXT PRIMARY KEY, qty INTEGER NOT NULL CHECK(qty>=0));
CREATE TABLE reservations(
  request TEXT PRIMARY KEY NOT NULL, sku TEXT NOT NULL REFERENCES stock(sku),
  qty INTEGER NOT NULL CHECK(typeof(qty)='integer' AND qty>0)
);
CREATE TRIGGER reserve AFTER INSERT ON reservations BEGIN
  UPDATE stock SET qty=qty-NEW.qty WHERE sku=NEW.sku AND qty>=NEW.qty;
  SELECT CASE WHEN changes()!=1 THEN RAISE(ABORT,'insufficient stock') END;
END;
INSERT INTO stock VALUES('pen',5);
BEGIN IMMEDIATE;
INSERT INTO reservations VALUES('a','pen',2) ON CONFLICT(request) DO NOTHING;
INSERT INTO reservations VALUES('a','pen',2) ON CONFLICT(request) DO NOTHING;
INSERT INTO reservations SELECT 'b',sku,6 FROM stock WHERE sku='pen' AND qty>=6;
COMMIT;
SELECT sku,qty FROM stock;
