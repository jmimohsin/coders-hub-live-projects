CREATE TABLE contracts(
  start_month INTEGER NOT NULL,
  end_month INTEGER NOT NULL CHECK(end_month>start_month),
  fee INTEGER NOT NULL, months INTEGER NOT NULL CHECK(months>0)
);
INSERT INTO contracts VALUES(1,4,30,1),(2,14,120,12);
WITH RECURSIVE calendar(m) AS (
  SELECT 1 UNION ALL SELECT m+1 FROM calendar WHERE m<4
), revenue AS (
  SELECT m, COALESCE(SUM(1.0*fee/months),0) AS mrr
  FROM calendar LEFT JOIN contracts ON m>=start_month AND m<end_month
  GROUP BY m
)
SELECT m,mrr,mrr-LAG(mrr) OVER(ORDER BY m) AS change FROM revenue ORDER BY m;
