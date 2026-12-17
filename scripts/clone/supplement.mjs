// Stage A supplement for topics that were skipped earlier: pulls extra Amazon candidates with query variants
// and, for "duplicate of X" topics, records X's ASINs so the writer can build a different lineup.
// Usage: SLUGS_FILE=docs/rounds/round-05-slugs.txt node scripts/clone/supplement.mjs
import { readFileSync, writeFileSync, existsSync } from "fs";
import { token, search, sleep } from "./env.mjs";
const slugs = readFileSync(process.env.SLUGS_FILE, "utf-8").split(/\s+/).filter(Boolean);
const tsv = Object.fromEntries(readFileSync("docs/rounds/skipped-topics.tsv", "utf-8").split("\n").slice(1).filter(Boolean).map((l) => { const [s, k, ...n] = l.split("\t"); return [s, { kind: k, note: n.join("\t") }]; }));
const tok = await token();
const clean = (s) => s.replace(/\b(under|below)\s*\$?\d+\b/gi, "").replace(/\s+/g, " ").trim();
for (const slug of slugs) {
  const f = `scripts/clone/work/${slug}.input.json`; if (!existsSync(f)) { console.log("no input", slug); continue; }
  const d = JSON.parse(readFileSync(f, "utf-8")); d.candidates ||= [];
  const kw = d.mainKeyword; const base = clean(kw).replace(/\bfor (seniors|elderly|the elderly)\b/i, "").trim();
  const qs = [...new Set([clean(kw), `best ${clean(kw)}`, `${base} for seniors`, `${base} for elderly`, `${base} easy to use`, `${base} heavy duty`, `${base} lightweight`, `${base} top rated`])].filter((q) => q.length > 3);
  const have = new Set([...(d.picks || []), ...d.candidates].map((i) => i.asin)); let added = 0;
  for (const q of qs) { for (const i of await search(tok, q)) if (!have.has(i.asin)) { have.add(i.asin); d.candidates.push(i); added++; } await sleep(1100); }
  const note = tsv[slug]?.note || ""; const m = note.match(/duplicate of (best-[a-z0-9-]+)/);
  if (m && existsSync(`data/guides/${m[1]}.ts`)) {
    d.siblingGuide = m[1];
    d.siblingAsins = [...new Set([...readFileSync(`data/guides/${m[1]}.ts`, "utf-8").matchAll(/amazon\.com\/dp\/([A-Z0-9]{10})/g)].map((x) => x[1]))];
    for (const c of d.candidates) c.inSiblingGuide = d.siblingAsins.includes(c.asin);
  }
  d.supplemented = true; d.previousSkip = tsv[slug] || null;
  writeFileSync(f, JSON.stringify(d, null, 1));
  console.log(slug, `+${added} candidates, total ${d.candidates.length}`, d.siblingGuide ? `sibling ${d.siblingGuide}` : "");
}
