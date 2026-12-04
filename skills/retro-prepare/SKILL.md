---
name: retro-prepare
description: "Prepare the next engineering retro: collect and iteratively polish discussion topics with the user, create the Notion retro page from the template, add the Linear actions review, create the milestone, and draft the Slack announcement. Recommended model: Opus 5.5 with high effort."
argument-hint: [retro date DD/MM/YYYY] [optional topics or notes]
disable-model-invocation: true
---

# Retro Prepare

Prepare the engineering retrospective for the date supplied in $ARGUMENTS.

The goal is a ready-to-use retro page with well-framed discussion topics, the list of open actions to review, and a draft announcement. Topics are refined together with the user before anything is written.

## Input

- First token: retro date (`DD/MM/YYYY`). Ask for it if missing.
- Remaining text: optional topics, notes or context. Treat it as the starting point for the topics phase, not as final content.

## References

Replace the placeholders with your team's values before installing. If a value is still a placeholder, ask the user for it.

- Notion main page (Engineering Retros): `<notion-main-page-id>`
- Notion template page (Retro #0 — Template): `<notion-template-page-id>`
- Linear project (Engineering Retro Actions): `<linear-project-url>`
- Linear team: `<linear-team-key>`

## Conventions

- Retro page title: `Retro #N — DD/MM/YYYY`, where N = last retro number + 1.
- Linear milestone per retro: `Retro #N — DD/MM/YYYY`.
- Milestone = retro where the action was agreed, or where its scope was last changed. No due dates: the milestone is the only date reference.
- Every open issue in the project is reviewed at each retro, whatever its milestone.
- Topic structure (from the template): `### <title>` toggle heading with `#### Context`, `#### Observations`, `#### Discussion`, `#### Decisions & action items` (left empty).

## Steps

### 1. Read current state

- Fetch the Notion main page: find the page under "Current cycle", the latest retro number, and the Working agreements.
- Fetch the template page to get the current structure.
- List open issues in the Linear project (not Done, Canceled or Duplicate).
- If a page for this retro already exists (e.g. under "Current cycle"), use it instead of creating a new one, and read the topics already added by the team, including topics carried over from the previous retro.

### 2. Collect topics

Ask the user for the topics to discuss. For each topic, ask for:

- a short title;
- what triggered it (event, ticket, PR, incident, recurring pain);
- any facts, examples or data available;
- the questions the user wants the team to answer.

Also propose candidate topics, clearly marked as suggestions, from:

- open Linear actions that are stalled, overdue or unowned;
- Working agreements that seem not to be followed, if the user mentions it;
- topics already added to the page by the team.

Ask all questions in one message. Accept partial answers; do not block on missing details.

### 3. Polish topics iteratively

For each topic, draft:

- **Context**: what happened and why it matters, 2–3 lines, facts only.
- **Observations**: concrete, specific bullets; facts separated from assumptions.
- **Discussion**: 3–6 open questions that lead the team to decisions.

Check every draft against the retro guidelines and fix it before showing it:

- blameless: describe situations and processes, not people;
- specific: concrete examples instead of general statements;
- open: questions, not pre-made decisions or solutions;
- autonomy over bureaucracy: avoid framing that pushes towards extra process or approval steps;
- concise: one idea per bullet, no filler.

Present all topics together, then iterate with the user:

- apply requested edits, merges, splits, reorderings or removals;
- point out overlaps between topics and weak or leading questions;
- suggest an order (most impactful first) and a rough timebox if the meeting length is known.

Repeat until the user explicitly approves the topics. Never write them to Notion before approval.

### 4. Create or update the retro page

- If no page exists, create `Retro #N — DD/MM/YYYY` under the main page following the template structure exactly.
- Add an "Actions review" section before "Discussion topics": one line per open Linear issue with identifier (linked), title, assignee, status. Flag issues with no assignee.
- Write the approved topics under "Discussion topics". Keep "What went well" and all "Decisions & action items" sections empty.
- Keep topics already added by the team; integrate them only as approved in step 3.

### 5. Update the main page

- Move the previous "Current cycle" page link to the top of "Past retrospectives".
- Put the new page under "Current cycle".

### 6. Create the Linear milestone

Create `Retro #N — DD/MM/YYYY` in the project, with target date = retro date. Skip if it already exists. Do not move existing issues to it.

### 7. Draft the Slack announcement

Short and casual. Include: link to the Notion main page and the retro page, the retro date, a one-line list of topics, an invitation to add topics before the meeting, and a mention of the actions review. Present it as a draft; never send it.

## Rules

- Show the planned writes (page, main-page moves, milestone) and get one confirmation before writing to Notion or Linear.
- Never invent facts, examples or observations; ask the user or mark the gap.
- Do not modify Working agreements or existing Linear issues in this skill.

## Output

Links to the retro page and the milestone, the final topic list, and the Slack draft.
