---
name: agent-blueprint
description: Prepare and organize a project's context for AI agents. Builds a short routing AGENTS.md plus a `.agents/` tree of small topic docs (architecture, database, security, workflow, decisions...) so an agent reads only what the task needs, and audits that tree for drift. Use when starting a project's agent docs, when asked to "set up AGENTS.md", "structure .agents", "organize context for agents", "split this big doc/CLAUDE.md", or to audit/maintain such docs. Também: "estruturar o .agents", "organizar contexto para agentes", "criar AGENTS.md".
---

# agent-blueprint

Goal: a small router (`AGENTS.md`) that points to focused docs, so agents load only what the current task needs.

## Modes

Pick one from the request; if unclear, ask.

- **init**: create the structure in a project.
- **audit**: check an existing structure and fix drift.
- **extend**: add a domain/doc to an existing structure.

## init

1. Read the project first (README, package files, any existing agent docs). Do not ask what you can look up.
2. Interview the user about what is missing. Use the `grilling` skill if available: one round of numbered questions, each with a recommended answer. Cover: one-line purpose, stack, which domains exist (see `references/domains.md`), docs language, size limits (defaults: AGENTS.md 100 lines, other docs 150), which opt-in rules to enable (see `references/rules-optin.md`).
3. Create `.agents/AGENTS.md` from `templates/AGENTS.md`, listing **only docs that exist**. Create each chosen domain folder with a `README.md` from `templates/doc.md`. Add `decisions/` (ADR template) and `product/open-questions.md` when relevant.
4. Add a root pointer so the tool loads it: `CLAUDE.md` containing `@.agents/AGENTS.md` (and a root `AGENTS.md` pointer if other tools are used).
5. Seed docs with facts from the interview and the codebase. Mark anything unverified as **to confirm** and list it in `open-questions.md`. Never invent facts.
6. Run `node <skill-dir>/scripts/check-docs.js .agents` and fix errors.
7. Hand over: what was created, what is marked to confirm, and what needs the user's decision.

If a large legacy doc exists, split it by topic, move the original out of `.agents/` (e.g. `docs/archive/`) with a "historical, not source of truth" banner, and never link to it from the router.

## audit

Run `node <skill-dir>/scripts/check-docs.js .agents --terms <terms>` (terms = decisions that were revised, e.g. old and new host names, to find duplicates). Fix errors. Report remaining items. Check the router table still matches the files.

## Rules the structure must keep

- **Read only what the task needs.** `AGENTS.md` is a table: task type -> doc path. Nothing else in it is long.
- **One decision, one place.** Other docs point to it. A changed decision updates the doc and its ADR in the same change, then greps for duplicates.
- Every doc starts with `Read when: ...` (or the project's language equivalent) and stays under the size limit; split instead of growing.
- Unverified facts are labelled and dated; limits and prices come with their source and date.
- Research notes live next to the doc that uses them (e.g. `integrations/research/`), not in the router.
- Docs describe decisions and rules, not what the code already shows.

## Files

- `references/domains.md`: catalog of folders and when to include each.
- `references/rules-optin.md`: optional working rules to paste into AGENTS.md.
- `templates/`: AGENTS.md, doc, ADR, open-questions.
- `scripts/check-docs.js`: deterministic lint (sizes, headers, links, reachability, duplicate terms).
