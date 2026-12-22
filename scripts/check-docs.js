#!/usr/bin/env node
// Lint for an agent-docs tree. Usage:
//   node check-docs.js <agents-dir> [--agents-max 100] [--doc-max 150]
//        [--header "^(read when|ler quando)\s*:"] [--skip "^\d{4}-|/research/"] [--terms a,b]
// Exit 1 on errors (size, header, broken links, unreachable). Warnings (one-way "Related:" links)
// and --terms are informational.
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const dir = path.resolve(args[0] || ".agents");
const opt = (name, def) => {
  const i = args.indexOf("--" + name);
  return i >= 0 ? args[i + 1] : def;
};
const agentsMax = +opt("agents-max", 100);
const docMax = +opt("doc-max", 150);
const header = new RegExp(opt("header", "^(read when|ler quando)\\s*:"), "i");
const skip = new RegExp(opt("skip", "(^|[\\\\/])\\d{4}-|[\\\\/]research[\\\\/]"));
const terms = opt("terms", "").split(",").filter(Boolean);

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(d, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
  });

// Router: <agents-dir>/AGENTS.md, or the project root's AGENTS.md (the parent of <agents-dir>).
const router = [path.join(dir, "AGENTS.md"), path.join(dir, "..", "AGENTS.md")].map((p) => path.resolve(p)).find(fs.existsSync);
if (!router) {
  console.error("ERROR AGENTS.md not found in " + dir + " or its parent");
  process.exit(1);
}
const files = [...new Set([router, ...walk(dir)])];
const rel = (f) => path.relative(dir, f).replace(/\\/g, "/");
const errors = [];
const links = new Map(); // file -> resolved existing targets
const related = new Map(); // file -> targets of its "Related:" line

for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const lines = text.split(/\r?\n/);
  const isRoot = f === router;
  const max = isRoot ? agentsMax : docMax;
  if (lines.length > max) errors.push(`${rel(f)}: ${lines.length} lines (max ${max})`);

  if (!isRoot && !skip.test(f)) {
    const first = lines.filter((l) => l.trim()).slice(0, 4);
    if (!first.some((l) => header.test(l.trim()))) errors.push(`${rel(f)}: missing "Read when:" header`);
  }

  const found = new Set();
  for (const m of text.matchAll(/`([^`\s]+\.md)`|\]\(([^)\s#]+\.md)\)/g)) found.add(m[1] || m[2]);
  const ok = [];
  for (const l of found) {
    if (/[<*]|\.\.\./.test(l) || /^https?:/.test(l)) continue;
    const t = [path.resolve(path.dirname(f), l), path.resolve(dir, l)].find(fs.existsSync);
    if (t) ok.push(t);
    else errors.push(`${rel(f)}: broken link ${l}`);
  }
  links.set(f, ok);

  const rl = new Set();
  for (const line of lines.filter((x) => /^related\s*:/i.test(x.trim())))
    for (const m of line.matchAll(/`([^`\s]+\.md)`|\]\(([^)\s#]+\.md)\)/g)) {
      const t = [path.resolve(path.dirname(f), m[1] || m[2]), path.resolve(dir, m[1] || m[2])].find(fs.existsSync);
      if (t) rl.add(t);
    }
  related.set(f, rl);
}

const seen = new Set([router]);
const queue = [...seen];
while (queue.length) {
  for (const t of links.get(queue.pop()) || []) if (!seen.has(t)) { seen.add(t); queue.push(t); }
}
for (const f of files) if (!seen.has(f) && !skip.test(f)) errors.push(`${rel(f)}: unreachable from AGENTS.md`);

// A -> B in "Related:" without B -> A is often a forgotten link; warning only (one-way links can be legitimate).
const warns = [];
for (const [a, ts] of related)
  for (const b of ts) if (b !== a && !related.get(b)?.has(a)) warns.push(`${rel(a)} -> ${rel(b)}: no Related link back`);

errors.forEach((e) => console.log("ERROR " + e));
warns.forEach((w) => console.log("WARN " + w));
for (const t of terms) {
  const hits = files
    .map((f) => [rel(f), (fs.readFileSync(f, "utf8").match(new RegExp(t, "gi")) || []).length])
    .filter(([, n]) => n);
  console.log(`TERM "${t}": ` + (hits.map(([f, n]) => `${f}(${n})`).join(", ") || "no matches"));
}
const w = warns.length ? `, ${warns.length} warning(s)` : "";
console.log(errors.length ? `${errors.length} error(s)${w}` : `OK (${files.length} docs${w})`);
process.exit(errors.length ? 1 : 0);
