# agent-blueprint

A skill that prepares and organizes a project's context for AI agents. Instead of one huge instructions file, it builds a short routing `AGENTS.md` plus small topic docs under `.agents/`, so an agent reads only what the task needs. A lint keeps the tree healthy.

It is technology-agnostic (the stack is detected from the project, not assumed) and agent-agnostic (the docs are plain Markdown; only a small entry file differs per tool).

## What it generates

```
AGENTS.md              router: task type -> doc, a table and a few hard rules
CLAUDE.md              one line, `@AGENTS.md` (Claude Code only)
.agents/
  architecture/README.md   topic docs, each starting with "Read when: ..."
  security/README.md       and a "Related:" line pointing to neighbouring docs
  ...                      only the domains the project actually has
```

See [examples/taskly](examples/taskly) for a full output.

## Install and use

Copy this folder to where your agent tool reads skills (for Claude Code: `~/.claude/skills/agent-blueprint`). Then ask in plain words ("set up AGENTS.md for this project", "audit the .agents docs") or call `/agent-blueprint`.

Three modes: **init** (create the structure), **extend** (add a domain), **audit** (check for drift). How they work: [SKILL.md](SKILL.md).

## Lint

```
node scripts/check-docs.js .agents [--terms a,b]
```

Checks sizes, the `Read when:` header, links, reachability from the router and duplicate terms, and warns about one-way `Related:` links. Needs Node; without it the same checks can be done by hand.

## Other agent tools

The skill folder itself uses the Claude Code layout; for another tool, copy its contents where that tool reads instructions. How each tool reaches the router: [references/integrations.md](references/integrations.md).

## Recommended, not required

Matt Pocock's skills: `grilling` for the interview and `writing-for-agents` for the docs. Without them the skill still works, but the interview and the writing guidance are less thorough.

## Status

Used on a first real project and on the example. Limits (100 lines for the router, 150 for other docs) are defaults to tune with use. Licensed under [MIT](LICENSE).
