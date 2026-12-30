import test from "node:test";
import assert from "node:assert/strict";
import { search } from "./search.mjs";
import { extract } from "./pdf.mjs";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
test("page ranking, abstention and word boundaries", () => {
  const pages = ["Red returns", "Blue returns today"];
  assert.equal(search(pages, "BLUE returns")[0].page, 2);
  for (const term of ["the", "return", "missing", ""]) assert.deepEqual(search(pages, term), []);
  assert.equal(search(["note ".repeat(59) + "silver badge"], "silver badge")[0].matches.length, 2);
});
test("read an actual PDF text layer", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "evidence-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const stream = "BT /F1 12 Tf 15 60 Td (Ticket 402) Tj ET";
  let pdf = "%PDF-1.4\n",
    offsets = [];
  for (const data of [
    "/Type /Catalog /Pages 2 0 R",
    "/Type /Pages /Kids [3 0 R] /Count 1",
    "/Type /Page /Parent 2 0 R /MediaBox [0 0 150 100] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >>",
    "/Length " + stream.length + " >>\nstream\n" + stream + "\nendstream",
    "/Type /Font /Subtype /Type1 /BaseFont /Helvetica",
  ]) {
    offsets.push(pdf.length);
    pdf +=
      offsets.length +
      " 0 obj\n<< " +
      data +
      (data.endsWith("endstream") ? "" : " >>") +
      "\nendobj\n";
  }
  const xref = pdf.length;
  pdf +=
    "xref\n0 6\n0000000000 65535 f \n" +
    offsets.map((n) => String(n).padStart(10, "0") + " 00000 n \n").join("") +
    "trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n" +
    xref +
    "\n%%EOF";
  const file = join(folder, "ticket.pdf");
  writeFileSync(file, pdf);
  assert.deepEqual(await extract(file), ["Ticket 402"]);
});

test("boundary cases for chat-with-your-pdfs", async (t) => {
  const pages = ["", "Café costs 10", "Cafe expenses"];
  assert.deepEqual(search(pages, "CAFÉ café"), [
    { page: 2, quote: "Café costs 10", matches: ["café"] },
  ]);
  assert.deepEqual(search([], "test"), []);
  assert.deepEqual(search(pages, "   "), []);
  assert.equal(search(["a b z", "z"], "z")[0].page, 1);
  assert.equal(search(Array(9).fill("alpha"), "alpha").length, 3);
  assert.equal(search(["token ".repeat(61) + "needle"], "needle")[0].page, 1);
  const path = mkdtempSync(join(tmpdir(), "pdf-limit-"));
  t.after(() => rmSync(path, { force: true, recursive: true }));
  const large = join(path, "large.pdf");
  writeFileSync(large, Buffer.alloc(20 * 1024 * 1024 + 1));
  await assert.rejects(extract(large), /20 MB/);
});
