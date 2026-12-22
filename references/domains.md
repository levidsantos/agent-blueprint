# Domain catalog

Read when: choosing which folders to create in `.agents/`. Include a domain only if the project has it; add later with **extend**.

| Folder | Include when | Holds |
|---|---|---|
| `architecture/` | always | components, layers, module boundaries, background jobs, hosting; `limits.md` for quotas and upgrade triggers |
| `architecture/frontend/` | the project has a UI | pages, components, styling, patterns (split into sibling files; README is the index) |
| `database/` | there is a database | schema, migrations, access rules, retention |
| `integrations/` | external APIs or services | one adapter per service, contracts, terms-of-use findings, `research/` notes |
| `security/` | always (even small) | auth, secrets, input validation, privacy/legal, accounts hardening |
| `workflow/` | always | git flow, commits, PRs, CI/CD, environments, agent rules about git |
| `testing/` | tests exist or are planned | what must be tested, tools, fixtures |
| `decisions/` | always | ADRs, one file per decision, plus an index |
| `product/` | there is a product scope | scope, roadmap, gates, `open-questions.md` |
| `skills/` | the agent tool supports skills or similar extensions | map: task type -> skill (tool-specific; skip otherwise) |

Keep the router table to one row per task type. If two folders always get read together, merge them.
