# agent-blueprint

A Claude Code skill that prepares and organizes a project's context for AI agents: a short routing `AGENTS.md` plus small topic docs under `.agents/`, so agents read only what a task needs, and a lint that keeps the tree healthy.

- Skill entry: [SKILL.md](SKILL.md)
- Lint: `node scripts/check-docs.js <agents-dir> [--terms a,b]`

Status: v0, extracted from a first real project; not yet validated across projects.
