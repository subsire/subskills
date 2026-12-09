# Changelog

## 0.4.1

- `task-kickoff`: recommends Opus 5.5 with high effort, in its description and in `skills/README.md`, instead of the outdated "Sonnet 5".
- README: the ticket skills are grouped as one workflow, from ticket to merge, with a diagram; `ticket-estimate` is marked optional.

## 0.4.0

- New `linear-ticket` skill, moved from the `engineering-workflows` plugin: drafts or rewrites a Linear ticket from the facts given. It now asks for missing essential information instead of writing `[TBD]`, runs whenever a ticket is to be written without being named, and writes to Linear only on request, after approval and a check for an existing ticket.

## 0.3.0

- New `pull-request` skill, moved from the `technis` plugin: writes the PR title and description. When `task-kickoff` notes exist for the ticket, a Decisions section lists the decisions that shaped the PR, each linked to the ticket comment that records it, and where the work left the plan.
- `task-kickoff`: after your answers, posts the decisions that change the ticket's scope or criteria as one ticket comment, once you approve the text, and records its URL in the notes. A plan asked for later is written to `codex-notes/<ID>/plan.md`.
- `code-review-audit`: reads the PR's Decisions section first. A decision recorded on the ticket amends its criterion, so the gate judges the amended criterion and doesn't question it; one stated only in the PR is still raised with the ticket owner. Bullets marked "not in the plan" are checked against the diff.
- New eval cases `decision-recorded` and `decision-unrecorded`; `make-repo.sh` takes an optional ticket fixture and PR description.

## 0.2.2

- `code-review-audit`: PR comments carry only what the author can act on: findings, differences from the ticket or design that are the PR's doing, and evidence to supply. Questions for product, design or the ticket owner go on the ticket, and a review with no findings gets a short comment.
- `code-review-audit`: work beyond the ticket is raised only when it conflicts with the ticket, the design or another ticket, or carries a concrete risk; a ticket that contradicts itself is a ticket problem, not the PR's.
- `code-review-audit`: a defect that breaks the ticket's own criteria is fixed in the same PR even when the fix is in shared code; follow-up tickets are for defects outside the criteria or owned by another team.

## 0.2.1

- `retro-prepare` and `retro-wrap-up` read their team references and shared conventions from one file, `skills/retro-prepare/retro-rules.md`, so the IDs are filled in once and the rules can't drift apart. `retro-wrap-up` now needs `retro-prepare` installed next to it.

## 0.2.0

- New `code-review-first-pass` agent: `code-review-audit` hands it the first pass on larger changes. It runs on Sonnet with read-only tools and returns candidate findings that the main model verifies. Without the agent, the skill reviews directly and says so.

## 0.1.1

- `code-review-audit`: when the acceptance gate fails, report nothing outside the acceptance criteria, not even issues noticed in passing.
- `code-review-audit`: when the branch is for another ticket, ask which ticket applies without predicting the outcome against the supplied one.
- New `claude plugin eval` cases for the acceptance gate in `evals/code-review-audit/`: a branch that meets its ticket, one that misses criteria, and one for another ticket.

## 0.1.0

- First plugin release, installable with `/plugin install subskills@subskills`.
- Skills: `code-review-audit`, `figjam-epic-sync`, `retro-prepare`, `retro-wrap-up`, `task-kickoff`, `ticket-estimate`.
- Output style: Engineering colleague.
- `code-review-audit` starts with an acceptance gate: it recommends requesting changes, without reviewing the code, when the ticket's criteria are clearly unmet.
