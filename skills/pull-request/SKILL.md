---
name: pull-request
description: "Write a GitHub pull request title (`action(ticket-code): title`) and Markdown description (Overview, optional Decisions, Main changes, optional Screenshots and Test plan) from the current branch changes, with the Linear ticket code taken from the arguments, a Linear URL, the branch name or the commits. When `/task-kickoff` notes exist for the ticket, the Decisions section lists the decisions that shaped the PR, linked to the ticket comment that records them, and where the work left the plan. Recommended model: Sonnet 5.5 with medium effort."
argument-hint: [ticket code and optional context]
---

Write a GitHub pull request title and description using $ARGUMENTS and the current repository context.

Before drafting, read and follow [references/format.md](references/format.md). It is the authoritative title and description contract.

## Sources

Determine what the pull request contains from:

1. Information explicitly provided in $ARGUMENTS or the conversation.
2. The current branch name.
3. The complete branch diff against its base branch.
4. The commits included in the branch.
5. Test results produced during the current session.
6. Screenshots or recordings explicitly supplied by the user.
7. The `/task-kickoff` notes for the ticket, when present: `codex-notes/<ticket-code>/kickoff.md` (its `## Decisions` section) and `codex-notes/<ticket-code>/plan.md`, at the repository root. They are gitignored, so read them from the working tree.
   Describe the complete pull request, not only the latest commit or the currently staged changes.

Do not modify files, run tests, create commits, push changes, or open the pull request unless explicitly requested.

Do not invent requirements, motivations, trade-offs, test results, screenshots, ticket codes, decisions, links, or implementation details.

## Ticket resolution

Determine the ticket code from, in order:

1. An explicit ticket code in $ARGUMENTS.
2. A Linear issue URL in $ARGUMENTS.
3. The current branch name.
4. Included commit messages.
5. The conversation context.
   A ticket code normally matches a value such as `SQU1-258`.

When reading a Linear URL, extract the value immediately following `/issue/`.

Example:

`https://linear.app/acme/issue/SQU1-258/mytraffic-api-service`

produces:

`SQU1-258`

If both an explicit code and a URL are supplied, use the explicit code.

Preserve the original casing and format.

If no ticket code can be found, use `TBD`. Never invent one.

## Decisions

When kickoff notes or a plan exist for the ticket, build the Decisions section as [references/format.md](references/format.md) describes:

- From `kickoff.md` `## Decisions`: the decisions that change or settle what the PR delivers. Use the ticket comment link recorded next to a decision; never look one up or guess it. When a decision has no recorded link, list it without one.
- From `plan.md`, compared with the diff and the conversation: plan steps left out or done differently, and changes the plan did not foresee, each with its reason.

Before drafting, when a departure's reason is unknown, or a kickoff decision is ambiguous, ask the user in one message: list each one and what is missing. Draft only after the answers, and never fill a gap with a guess or a placeholder.

When neither file exists, omit the section.

## Output format

Once any questions from the Decisions step are answered, return exactly:

1. The title inside one fenced `text` code block.
2. A blank line.
3. The description inside one fenced `md` code block.
   Do not add labels such as `Title:` or `Description:`.

Do not render the title as ordinary Markdown because `[action](ticket-code)` would be interpreted as a link.

Do not add explanations, introductions, conclusions, or text after the Markdown block.

## Final check

Validate the title and description against [references/format.md](references/format.md), then return only the two fenced code blocks.
