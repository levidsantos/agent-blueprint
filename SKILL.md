---
name: agent-blueprint
description: Prepare, initialize, extend, or audit a project's agent context architecture. Creates and maintains a lightweight routing AGENTS.md plus a structured `.agents/` tree of small topic docs, so an agent reads only what the task needs. Use when the user wants to set up, restructure, split into topics, or audit how AI agents find and use the project's instructions, or invokes /agent-blueprint. If a request only resembles this, ask the user whether to use the skill before starting; if they decline, do nothing. Not for ordinary documentation edits, isolated AGENTS.md or CLAUDE.md changes, or general questions about AI agents. Também: "estruturar o .agents", "organizar o contexto dos agentes", "configurar a estrutura de instruções do projeto".
---

# agent-blueprint

Goal: a small router (`AGENTS.md`) that points to focused docs, so agents load only what the current task needs.

## Activation scope

The `description` decides automatic activation; this section is the check once running (including explicit calls).

- Use for: initializing an agent context structure, restructuring or splitting existing agent docs, auditing or extending a `.agents/` tree.
- Do not use for: an isolated edit of one doc or of an existing `AGENTS.md`, writing docs for a single module, or general questions about AI agents or project architecture. Just do that task normally.
- If it is unclear which side the request falls on, ask before starting.

## Principles

- **Technology-agnostic**: assume no language, framework or architecture. Detect them from evidence in the project.
- **Agent-agnostic**: the docs are plain Markdown; `AGENTS.md` is the shared core. Tool-specific files only point to it (see `references/integrations.md`).
- **Mechanism-driven**: capabilities are small mechanisms run on demand (below), not one fixed flow.
- Also: minimal duplication, context efficiency, accuracy (never invent), maintainability, extensibility. Add a mechanism only when it pays for itself.

## Modes and mechanisms

Pick a mode from the request; if unclear, ask. Run only the mechanisms listed for it.

| Mode | Mechanisms |
|---|---|
| **init**: create the structure | map -> route -> validate |
| **extend**: add a domain/doc | map (only the affected part) -> route -> validate |
| **audit**: check for drift | validate; map first if validation shows drift |

### Context Mapping (init, extend)

Read the project before asking anything: manifests, lockfiles, config, CI, folder layout, existing docs. Infer stack and conventions from that; never assume them. Then list the modules, what each is responsible for, and how they depend on each other (who calls whom, what a change in one touches). Choose domains from this (`references/domains.md` is a menu, not a checklist). Ask the user only what the evidence cannot answer: purpose, docs language, size limits (defaults: AGENTS.md 100 lines, others 150), opt-in rules (`references/rules-optin.md`). Use the `grilling` skill for this if available (recommended, see README); otherwise one round of numbered questions, each with a recommended answer.

Dependency mapping lives here: only when modules interact, and its result is recorded as `Related:` links in the docs, not as a separate doc.

### Instruction Routing (init, extend)

1. Create `AGENTS.md` **at the project root** (the router; most tools load it by themselves) from `templates/AGENTS.md`, listing **only docs that exist**, with paths under `.agents/`. One row per task type. If a root `AGENTS.md` already has content, split it by topic like a legacy doc (below) and keep only the router in it.
2. Create each chosen domain folder with a `README.md` from `templates/doc.md`; fill `Related:` from the dependency map. Add `decisions/` (ADR template) and `product/open-questions.md` when relevant.
3. Add the entry point for the user's agent tool (`references/integrations.md`).
4. Seed docs with facts from the interview and the codebase. Mark anything unverified **to confirm** and list it in `open-questions.md`.

If a large legacy doc exists, split it by topic, move the original out of the router and `.agents/` (e.g. `docs/archive/`) with a "historical, not source of truth" banner, and never link to it from the router.

### Documentation Validation (after any create or change; the whole of audit)

Run `node <skill-dir>/scripts/check-docs.js .agents [--terms <terms>]` (it finds the router in `.agents/` or in the project root; terms = revised decisions, e.g. old and new names, to find duplicates). Fix errors, check the router table still matches the files, report what remains. In audit, also re-derive how modules interact from the code (the docs are what is being checked) and compare with the `Related:` lines; report missing or stale links. The lint only warns about one-way `Related:` links (A lists B, B does not list A); an absent `Related:` with no link at all it cannot see. Without Node, check by hand: sizes, `Read when:` header, links resolve, every doc reachable from `AGENTS.md`.

End every init/extend with a hand-over: what was created, what is marked to confirm, what needs the user's decision.

## Rules the structure must keep

- **Read only what the task needs.** `AGENTS.md` is a table: task type -> doc path. A task that crosses areas reads each affected row plus their `Related:` docs.
- **One decision, one place.** Other docs point to it. A changed decision updates the doc and its ADR in the same change, then greps for duplicates.
- Every doc starts with `Read when: ...` (or the project's language equivalent) and stays under the size limit; split instead of growing.
- Unverified facts are labelled and dated; limits and prices come with their source and date.
- Research notes live next to the doc that uses them (e.g. `integrations/research/`), not in the router.
- Docs describe decisions and rules, not what the code already shows.
- `Related:` links say when to read them ("read if ...") and point to the doc that owns a fact instead of repeating it.
- Never write a placeholder file name in backticks (e.g. `NNNN-title.md`): the lint reads it as a link.

## Files

- `references/domains.md`: catalog of folders and when to include each.
- `references/integrations.md`: how to point each agent tool at the router.
- `references/rules-optin.md`: optional working rules to paste into AGENTS.md.
- `templates/`: AGENTS.md, doc, ADR, open-questions.
- `scripts/check-docs.js`: deterministic lint (sizes, headers, links, reachability, duplicate terms).
