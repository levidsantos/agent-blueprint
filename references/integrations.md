# Agent integrations

Read when: step "entry point" of init/extend, or when the user switches or adds an agent tool.

The router (`.agents/AGENTS.md`) and the docs are plain Markdown and work with any agent. The only tool-specific part is the small file that makes a tool load the router. That file only points to it; never copy router content into it.

| Tool | Entry file | Content |
|---|---|---|
| Claude Code | `CLAUDE.md` (root) | `@.agents/AGENTS.md` (the `@` import is Claude Code syntax) |
| Tools that read a root `AGENTS.md` | `AGENTS.md` (root) | one line: "Instructions live in `.agents/AGENTS.md`; read it first." |
| Anything else | the file that tool loads | same one-line pointer; if it has no import syntax, plain text works |

Conventions differ per tool and change over time: confirm the file name and import syntax in the tool's own docs before relying on this table. Add a row when you support a new tool.

The skill itself (`SKILL.md` and its folder) follows the Claude Code skill layout. For another tool, copy the contents to wherever that tool reads instructions. Mentions of other skills (`grilling`, `writing-for-agents`) are optional: without them the agent does the same step directly.
