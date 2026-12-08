---
name: linear-ticket
description: "Draft or rewrite a concise Linear ticket (title, short description, observable acceptance criteria) using only the supplied facts, asking for anything essential that is missing. Use whenever a Linear ticket or issue is to be written, created, drafted, rewritten or split, or a bug, request or idea is to be turned into one — even if the user doesn't name this skill. Recommended model: Sonnet 5.5 with high effort."
argument-hint: [notes or existing ticket]
---

Create or rewrite a Linear ticket from $ARGUMENTS and the relevant conversation context.

## Output format

**<Short imperative title>**

<Description in one to three short paragraphs.>

### Acceptance criteria

- <Observable result>
- <Observable result>

## Scope firewall

- Use only facts, requirements, and decisions explicitly supplied by the user or present in a referenced source.
- Every requirement in the ticket must be traceable to that input.
- Do not invent product requirements, implementation details, dependencies, edge cases, risks, or follow-up work.
- Do not broaden the problem or combine it with related problems.
- Do not add recommendations that were not requested.
- Do not create additional tickets.

## Missing information

- Before drafting, when essential information is missing, ask the user in one message: list each gap and why the ticket needs it. Draft only after the answers.
- Essential means the ticket cannot be implemented or accepted without it. Leave out optional details instead of asking about them.
- Never fill a gap with a guess or a placeholder, and never add an "Open questions" section.

## Writing rules

- Maximum 180 words, excluding the title.
- Use direct, concrete language.
- Include between two and five acceptance criteria.
- Acceptance criteria must describe observable outcomes, so a reviewer can check the pull request against each one.
- Do not include generic criteria such as "properly tested", "user-friendly", "robust", or "handle all edge cases".
- Do not add sections named "Background", "Why this matters", "Considerations", "Risks", "Dependencies", or "Next steps" unless explicitly requested.

## Writing to Linear

- Draft only, unless the user asks to create or update the ticket in Linear.
- When they do, show the final text and write it only after they approve it.
- Before creating, search the team's issues for a matching one and, if found, ask whether to update it instead.
- Report the ticket's identifier and URL once written.

## Output

Output only the finished ticket, or the questions when information is missing.
