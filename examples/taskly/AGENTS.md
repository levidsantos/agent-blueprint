# AGENTS.md

Taskly: small task tracker (login + tasks). Status: planning.

## Golden rule

**Read only what the task needs.** Find the task in the table, open that doc, follow its links. If the task crosses areas, read each affected row and the docs in their `Related:` line. Do not read archived docs. If a doc exceeds its size limit, split it instead of letting it grow.

## Task -> what to read

| If you will touch... | Read |
|---|---|
| backend routes, frontend pages, project layout | `.agents/architecture/README.md` |
| schema, migrations, queries | `.agents/database/README.md` |
| login, tokens, secrets, passwords | `.agents/security/README.md` |
| CI, branches, commits, deploy | `.agents/workflow/README.md` |
| a past or new decision | `.agents/decisions/README.md` |
| unknowns, "to confirm" items | `.agents/product/open-questions.md` |

## Stack (summary)

Python API (FastAPI, PyJWT) in `backend/`, static HTML/JS frontend in `frontend/`, SQL schema in `db/`, GitHub Actions CI. Tests: none found (to confirm).

## Hard rules

- Never commit secrets; validate input at every trust boundary.

## Language

English docs; English code/commits (to confirm).

## Keeping these docs healthy

- AGENTS.md <= 100 lines; every other doc <= 150; every doc starts with "Read when: ...".
- One decision lives in one place; other docs point to it.
- A changed decision updates the doc and its ADR, never a parallel copy.
- Lint: `node <skill-dir>/scripts/check-docs.js .agents`.
