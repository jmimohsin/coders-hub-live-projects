export function evaluate(rows, threshold) {
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 1)
    throw Error("Threshold must be between 0 and 1");
  let tp = 0,
    fp = 0,
    tn = 0,
    fn = 0;
  for (const { score, label } of rows) {
    if (![0, 1].includes(label) || !Number.isFinite(score) || score < 0 || score > 1)
      throw Error("Invalid labeled score");
    if (score >= threshold) {
      if (label) tp++;
      else fp++;
    } else if (label) fn++;
    else tn++;
  }
  return {
    threshold,
    tp,
    fp,
    tn,
    fn,
    precision: tp + fp ? tp / (tp + fp) : null,
    recall: tp + fn ? tp / (tp + fn) : null,
    cost: fp + fn * 8,
  };
}
