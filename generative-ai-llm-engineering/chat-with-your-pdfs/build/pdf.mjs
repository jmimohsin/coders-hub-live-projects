import { fileURLToPath } from "node:url";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { readFile, stat } from "node:fs/promises";
export async function extract(path) {
  if ((await stat(path)).size > 20 * 1024 * 1024) throw Error("Choose a PDF under 20 MB");
  const root = new URL("../../", import.meta.resolve("pdfjs-dist/legacy/build/pdf.mjs"));
  const assets = (dir) => fileURLToPath(new URL(dir, root)).replaceAll("\\", "/");
  const task = getDocument({
    standardFontDataUrl: assets("standard_fonts/"),
    cMapUrl: assets("cmaps/"),
    cMapPacked: true,
    data: new Uint8Array(await readFile(path)),
    isEvalSupported: false,
    useSystemFonts: false,
  });
  try {
    const doc = await task.promise;
    if (doc.numPages > 100) throw Error("Choose at most 100 pages");
    const pages = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const text = await page.getTextContent();
      pages.push(
        text.items
          .map((item) => item.str ?? "")
          .join(" ")
          .replace(/\s+/g, " ")
          .trim(),
      );
      page.cleanup();
    }
    if (!pages.some(Boolean)) throw Error("No text layer. This exercise needs a searchable PDF.");
    return pages;
  } finally {
    await task.destroy();
  }
}
