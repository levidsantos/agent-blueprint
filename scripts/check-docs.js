#!/usr/bin/env node
// Lint for an agent-docs tree. Usage:
//   node check-docs.js <agents-dir> [--agents-max 100] [--doc-max 150]
//        [--header "^(read when|ler quando)\s*:"] [--skip "^\d{4}-|/research/"] [--terms a,b]
// Exit 1 on errors (size, header, broken links, unreachable). --terms is informational.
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

if (!fs.existsSync(path.join(dir, "AGENTS.md"))) {
  console.error("ERROR AGENTS.md not found in " + dir);
  process.exit(1);
}
const files = walk(dir);
const rel = (f) => path.relative(dir, f).replace(/\\/g, "/");
const errors = [];
const links = new Map(); // file -> resolved existing targets

for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const lines = text.split(/\r?\n/);
  const isRoot = rel(f) === "AGENTS.md";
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
}

const seen = new Set([path.join(dir, "AGENTS.md")]);
const queue = [...seen];
while (queue.length) {
  for (const t of links.get(queue.pop()) || []) if (!seen.has(t)) { seen.add(t); queue.push(t); }
}
for (const f of files) if (!seen.has(f) && !skip.test(f)) errors.push(`${rel(f)}: unreachable from AGENTS.md`);

errors.forEach((e) => console.log("ERROR " + e));
for (const t of terms) {
  const hits = files
    .map((f) => [rel(f), (fs.readFileSync(f, "utf8").match(new RegExp(t, "gi")) || []).length])
    .filter(([, n]) => n);
  console.log(`TERM "${t}": ` + (hits.map(([f, n]) => `${f}(${n})`).join(", ") || "no matches"));
}
console.log(errors.length ? `${errors.length} error(s)` : `OK (${files.length} docs)`);
process.exit(errors.length ? 1 : 0);
