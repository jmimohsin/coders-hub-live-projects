export function train(rows) {
  if (!rows.some((r) => r.label === 1) || !rows.some((r) => r.label === 0))
    throw Error("Supply both classes");
  const weights = [0, 0, 0];
  function features({ amount, attempts }) {
    if (
      ![amount, attempts].every((n) => Number.isFinite(n) && n >= 0) ||
      !Number.isInteger(attempts)
    )
      throw Error("Invalid transaction");
    return [1, Math.min(amount / 500, 2), Math.min(attempts / 5, 2)];
  }
  const score = (row) =>
    1 / (1 + Math.exp(-features(row).reduce((dot, n, i) => dot + n * weights[i], 0)));
  for (let epoch = 0; epoch < 400; epoch++) {
    const gradient = [0, 0, 0];
    for (const row of rows) {
      if (![0, 1].includes(row.label)) throw Error("Invalid label");
      const error = score(row) - row.label;
      features(row).forEach((x, i) => (gradient[i] += x * error));
    }
    gradient.forEach((g, i) => (weights[i] -= (0.25 * g) / rows.length));
  }
  return score;
}
