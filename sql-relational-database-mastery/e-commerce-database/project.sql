PRAGMA foreign_keys = ON;
CREATE TABLE orders(
  id INTEGER PRIMARY KEY, buyer TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('paid','void'))
);
CREATE TABLE lines(
  order_id INTEGER REFERENCES orders(id) NOT NULL,
  line_no INTEGER NOT NULL, qty INTEGER NOT NULL CHECK(qty>0),
  price_cents INTEGER NOT NULL CHECK(price_cents>=0),
  PRIMARY KEY(order_id,line_no)
);
INSERT INTO orders VALUES(1,'Ada','paid'),(2,'Ada','void'),(3,'Sam','paid');
INSERT INTO lines VALUES(1,1,2,30),(1,2,1,10),(2,1,1,100),(3,1,1,80);
SELECT buyer, SUM(qty*price_cents) AS paid_cents
FROM orders JOIN lines ON lines.order_id=orders.id
WHERE orders.status='paid'
GROUP BY buyer ORDER BY buyer;
