# Agent integrations

Read when: step "entry point" of init/extend, or when the user switches or adds an agent tool.

The router is the root `AGENTS.md`; the topic docs live in `.agents/`. All of it is plain Markdown and works with any agent. The only tool-specific part is how a tool gets to the router, and that file only points to it; never copy router content into it.

| Tool | Entry file | Content |
|---|---|---|
| Tools that read a root `AGENTS.md` (Codex, Cursor, Copilot, Aider, Zed, Windsurf...) | none: the router is the entry | nothing to add |
| Claude Code | `CLAUDE.md` (root) | `@AGENTS.md` (the `@` import is Claude Code syntax) |
| Anything else | the file that tool loads | one-line pointer: "Instructions live in `AGENTS.md`; read it first."; plain text works without import syntax |

Conventions differ per tool and change over time (newer Claude Code versions may also read `AGENTS.md` when there is no `CLAUDE.md`, but not everywhere): confirm the file name and import syntax in the tool's own docs before relying on this table. Add a row when you support a new tool.

The skill itself (`SKILL.md` and its folder) follows the Claude Code skill layout. For another tool, copy the contents to wherever that tool reads instructions. Mentions of other skills (`grilling`, `writing-for-agents`) are optional: without them the agent does the same step directly.
