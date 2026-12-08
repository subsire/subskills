# Pull request format

This is the authoritative contract for pull request titles and descriptions.

## Title

Use exactly:

`action(ticket-code): title`

### Action

Use one lowercase action:

- `feat` — new functionality or user-facing behaviour;
- `fix` — normal bug fix;
- `hotfix` — urgent production fix explicitly identified as such;
- `refactor` — restructure without changing observable behaviour;
- `test` — test changes;
- `docs` — documentation changes;
- `ci` — continuous integration or deployment configuration;
- `chore` — maintenance when nothing more specific applies.

Never combine actions. Prefer `feat`, `fix`, or `refactor` over `chore` when applicable.

### Ticket code

Use the best available ticket code from explicit context, a Linear URL, the branch name, commits, or conversation. A Linear URL supplies the value immediately after `/issue/`. Preserve its casing and format. Use `TBD` only when no code is available; never invent one.

### Title text

- Describe the primary outcome in imperative form.
- Start with a lowercase letter.
- Be specific and concise; do not end with a period.
- Do not repeat the action or ticket code, list unrelated changes, or use vague text such as “update code”.

Example: `fix(DAT-123): prevent duplicate records during import`

## Description

Use valid GitHub-flavoured Markdown. Do not include template comments.

Always include, in this order:

- `## Overview`
- `### Main changes`

Include `### Decisions` (between the two), `#### Screenshots` and `### Test plan` only under the conditions below.

### Overview

Use one or two short paragraphs covering what the pull request does, why when known, and only implementation choices or trade-offs that materially help review.

Do not repeat the title, list files, add generic background, invent reasoning or benefits, or add a trade-off section without a meaningful trade-off.

### Decisions

Include it only when `/task-kickoff` notes (`codex-notes/<ticket-code>/kickoff.md`) or a plan (`codex-notes/<ticket-code>/plan.md`) exist for the ticket. It tells the reviewer which decisions shaped the PR and where the work left the plan, so the review judges the ticket as amended instead of questioning each difference.

```md
### Decisions

- **Strings ship in English only.** French and Arabic come from the translation sync, so the "en, fr and ar" criterion is met by that sync. ([ticket comment](https://linear.app/acme/issue/ABC-444#comment-1a2b3c4d))
- **Aligned the Capacity label with its field.** The always-visible note pushed the label down; not in the plan.
```

- One bullet per decision: the decision in bold as a short sentence, then why in one sentence.
- From the kickoff notes, include decisions that change or settle what the PR delivers: scope, acceptance criteria, design, or approach. Leave out process answers such as the ticket status.
- End a kickoff decision with the ticket comment link recorded next to it in the notes. Without a recorded link, list it without one. Never invent or look up a link.
- From the plan, include steps left out or done differently and changes the plan did not foresee, ending with "not in the plan" or "differs from the plan". The reason comes from the conversation, the commits or the user's answer; never write a placeholder for it.
- Do not repeat what Main changes already says, and do not paste the notes or the plan.

### Main changes

Group representative files by meaningful change:

```md
### Main changes

- **Concise change description**
  - `path/to/file`
```

- Describe observable or architectural changes, not low-level edits.
- Prefer one to three repository-relative paths per change.
- Keep related files together and do not repeat changes.
- Omit generated files, snapshots, lockfiles, and incidental formatting unless central to the pull request.

### Screenshots

Use `#### Screenshots` when the pull request changes visible UI, visual comparison helps, or screenshots were supplied.

- Use actual image references or URLs when available.
- For non-visual frontend changes, use `- [x] Not applicable (nothing changed visually)`.
- If a visual change lacks supplied screenshots, use `[TBD: add before and after screenshots]`.
- Omit the section when visual output is irrelevant.
- Never invent screenshot names or URLs.

### Test plan

Use `### Test plan` when verification information or concrete planned checks are available, or when explicitly requested. Include applicable entries:

```md
### Test plan

- [x] Not run — <reason>
- [x] Manual testing — <concrete checks>
- [x] Automated tests — `<command or suite>`
- [ ] Manual review — <steps still to perform>
```

- Use checked items for known results and unchecked items for planned verification or reviewer instructions.
- Include all performed verification types.
- Do not infer execution from test files or claim passing results without evidence.
- Use `Not run` only when that status and its reason are known.
- An unchecked item is valid and is not a warning by itself.
- Omit the section when neither results nor concrete planned checks are known.

## Content boundaries

- Describe only changes in the complete branch diff.
- Make every claim traceable to the diff, repository, user input, kickoff notes, plan, or known test output.
- Do not add recommendations, future work, unrelated risks, or code-review findings.
- Do not mention unchanged files.
- Preserve uncertainty.
- Do not add sections such as “Motivation”, “Technical details”, “Risks”, “Dependencies”, “Breaking changes”, or “Follow-up work” unless explicitly requested. Decisions is the only section beyond the four above.
