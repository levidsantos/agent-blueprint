# AGENTS.md

<one-line purpose>. Status: <planning | active | maintenance>.

## Golden rule

**Read only what the task needs.** Find the task in the table, open that doc, follow its links. If the task crosses areas, read each affected row and the docs in their `Related:` line. Do not read archived docs. If a doc exceeds its size limit, split it instead of letting it grow.

## Task -> what to read

| If you will touch... | Read |
|---|---|
| <area> | `.agents/<folder>/README.md` |

## Stack (summary)

<one paragraph>

## Hard rules

<only rules that must never be broken; paste chosen items from references/rules-optin.md>

## Language

<docs language>; <code/commit language>.

## Keeping these docs healthy

- AGENTS.md <= 100 lines; every other doc <= 150; every doc starts with "Read when: ...".
- One decision lives in one place; other docs point to it.
- A changed decision updates the doc and its ADR, never a parallel copy.
- Lint: `node <skill-dir>/scripts/check-docs.js .agents`.
