function words(text) {
  const skip = new Set(
    "what where when who does how are the and for from with this that can is a an".split(" "),
  );
  return new Set((text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => !skip.has(w)));
}
export function search(pages, query) {
  const terms = words(query);
  if (!terms.size) return [];
  const hits = [];
  pages.forEach((page, i) => {
    const tokens = page.trim().split(/\s+/);
    for (let start = 0; start < tokens.length; start += 45) {
      const quote = tokens.slice(start, start + 60).join(" ");
      const found = words(quote);
      const matches = [...terms].filter((w) => found.has(w));
      if (matches.length) hits.push({ page: i + 1, quote, matches });
      if (start + 60 >= tokens.length) break;
    }
  });
  return hits.sort((a, b) => b.matches.length - a.matches.length || a.page - b.page).slice(0, 3);
}
