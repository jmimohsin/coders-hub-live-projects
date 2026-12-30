export function extract(text) {
  const records = [],
    rejects = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    try {
      const { id, amount } = JSON.parse(line);
      if (typeof id !== "string" || !id.trim() || id.length > 80) throw Error();
      const match = typeof amount === "string" && /^(\d{1,9})(?:\.(\d{1,2}))?$/.exec(amount.trim());
      if (!match) throw Error();
      records.push([id.trim(), Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"))]);
    } catch {
      rejects.push({ line: i + 1, reason: "Expected an ID and a decimal string" });
    }
  });
  return { records, rejects };
}
