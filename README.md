# agent-blueprint

A Claude Code skill that prepares and organizes a project's context for AI agents: a short routing `AGENTS.md` plus small topic docs under `.agents/`, so agents read only what a task needs, and a lint that keeps the tree healthy.

- Skill entry: [SKILL.md](SKILL.md)
- Lint: `node scripts/check-docs.js <agents-dir> [--terms a,b]`

Works with any agent tool: the generated docs are plain Markdown, and only a small entry file differs per tool (see [references/integrations.md](references/integrations.md)). The skill folder itself uses the Claude Code layout; for another tool, copy its contents where that tool reads instructions. Needs Node for the lint (optional; the checks can be done by hand).

Recommended, not required: install Matt Pocock's skills (`grilling` for the interview, `writing-for-agents` for the docs). Without them the skill still works, but the interview and the writing guidance are less thorough.

Status: v0, extracted from a first real project; not yet validated across projects.
