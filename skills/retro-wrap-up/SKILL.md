---
name: retro-wrap-up
description: "Wrap up an engineering retro: fill the Notion retro page from the FigJam board or notes, update Working agreements, and create or update the Linear action issues. Recommended model: Opus 5.5 with high effort."
argument-hint: [Notion retro page URL] [FigJam URL, notes or extra context]
disable-model-invocation: true
---

# Retro Wrap-up

Turn the raw output of the engineering retro supplied in $ARGUMENTS into the Notion retro page, updated Working agreements, and Linear issues.

## Input

- Notion retro page URL (`Retro #N — DD/MM/YYYY`). Ask for it if missing.
- Source of the retro content, one or more of: FigJam board URL, meeting notes or transcript, text pasted by the user.
- Outcome of the actions review, if not already in the sources.

## References and conventions

Read [`../retro-prepare/retro-rules.md`](../retro-prepare/retro-rules.md) before anything else. It holds the team's Notion and Linear references and the conventions shared with `retro-prepare`. If the file cannot be read, stop and say that `retro-prepare` must be installed next to this skill.

## Steps

### 1. Collect sources

- FigJam: create a Figma session, read the board with `get_figjam`; take a screenshot when the layout (columns, groups, colors) carries meaning. Ignore empty stickies.
- Fetch the Notion retro page and keep its existing structure and any content already there.

### 2. Classify every item

Meeting notes from AI note-takers (e.g. Gemini) can mishear names and ticket references: flag doubtful ones instead of acting on them. Ignore next steps that belong to regular project work rather than to the retro.

Put each item into exactly one bucket:

- **What went well.**
- **Discussion topic**: group related stickies; each topic has Context / Observations / Discussion / Decisions & action items.
- **Working agreement**: standing norm with no end ("always…", "when X, do Y").
- **Action**: one-off, has an end, needs an owner.

### 3. Confirm with the user

Show the classification as a compact list: topics, new or changed Working agreements, actions with proposed owner, and the review outcome for existing issues. Mark anything inferred (topic grouping, context wording, owner) as inferred. Wait for confirmation.

### 4. Fill the Notion retro page

- Follow the template structure exactly. Add a short "Team updates" section when the notes contain team or organisation changes, and an "Actions review" section summarising the outcome of the review.
- Topics not discussed: remove them from this page and carry them over unchanged to the next retro page (create it under "Current cycle" if needed; move this retro to "Past retrospectives").
- Use only content from the sources; questions from stickies go under Discussion, never invented answers.
- In the final "Decisions & action items" section, link each Linear issue (after step 6).

### 5. Update Working agreements

On the main page, add new agreements tagged `(Retro #N)`, edit or remove the ones the retro changed. Never delete without confirmation.

### 6. Update Linear

- Existing open issues in the project: apply the statuses decided in the retro (Done, Canceled, or still open). Add a comment `Retro #N (DD/MM/YYYY): <outcome>` to every reviewed issue; when closing, say whether it helped. If the retro changed an issue's scope, update its description and move it to the current retro milestone.
- New issues: milestone `Retro #N — DD/MM/YYYY`, the team from the rules file, status Todo, assignee if known, no due date, description from the issue template in the rules file.
- Prefer folding a new proposal into an existing open issue when it covers the same goal.
- Check for duplicates in the project before creating.

## Rules

- Never fabricate discussion content, decisions or owners.
- Confirm before any write to Notion or Linear; batch writes after one confirmation.
- Do not send Slack messages; drafts only.

## Output

Links to the retro page and to each created or updated issue, plus the list of actions still without an owner.
