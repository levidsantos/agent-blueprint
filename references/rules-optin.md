# Opt-in working rules

Read when: the interview asks which working rules to enable. Paste only the ones the user picks, into the "Hard rules" section of AGENTS.md and the details into `workflow/README.md`.

## Git authorization
Never commit, push or merge without direct authorization, and each one needs its own (approving a commit does not approve the push). Never on the main branch, even with authorization: propose a branch; if the user insists, they run the command themselves. Prepare changes and show a summary for review first.

## Docs stay in sync
A decision that changes something documented updates the doc and its ADR in the same change, then greps the docs for the changed term to find duplicates. One decision lives in one place.

## Trunk-based flow
Protected main, short `feat/`, `fix/`, `chore/` branches, PR with green CI, squash merge, Conventional Commits.

## YAGNI
Do not add a dependency, service or layer without a real need; record relevant decisions as ADRs.

## Secrets
Never commit `.env` or secrets; validate input at every trust boundary; privileged keys stay out of user-facing code.

## Language
State the docs language and the code/commit language explicitly (they can differ).
