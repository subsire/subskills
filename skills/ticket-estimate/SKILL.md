---
name: ticket-estimate
description: "Size a ticket, or check an existing size, on the team's standard T-shirt scale (XS to XL, time from In progress to Done). Use whenever a ticket estimate is requested, written, or reviewed. Recommended model: Sonnet 5.5."
argument-hint: [ticket ID, URL, or description]
---

# Ticket Estimate

Size the ticket in $ARGUMENTS, or the one under discussion, on the team's standard scale.

Source of truth: the team's estimation page, if the project instructions or the conversation link one. If that page and this skill disagree, the page wins; say so and use the page.

## Scale

| Size | Time from "In progress" to "Done" | Notes                                    |
| ---- | --------------------------------- | ---------------------------------------- |
| XS   | under 3 hours                     | Hot fixes, support, small tweaks         |
| S    | under 1 day                       |                                          |
| M    | under 3 days                      |                                          |
| L    | up to 5 days                      |                                          |
| XL   | more than 5 days                  | Break it down into smaller tickets       |

Working days only.

## What the time covers

The size is not coding time. It covers everything between "In progress" and "Done":

- the implementation and its tests;
- pull request review, including back-and-forth with the reviewer;
- waiting for and passing testing in DEV by someone other than the author;
- database migrations, when the ticket has any;
- the release to PROD and evidence that it worked there;
- documentation, when the task requires it.

A ticket hidden behind a feature flag is "Done" without the PROD evidence. Add a follow-up XS ticket to turn the flag on.

The estimate is a responsibility shared by the whole team, not only the assignee.

## Ticket lifecycle

| Status            | A ticket is here when                                                                 |
| ----------------- | ------------------------------------------------------------------------------------- |
| To do             | All criteria are listed and final, except for a blocker found later                   |
| In progress       | A developer started, and the estimate was adjusted if needed                          |
| In review         | A PR is open with context and test instructions; a weak description sends it back     |
| In testing        | The code is in DEV and any migration has run                                          |
| Ready for release | Someone other than the author tested it in DEV and all acceptance criteria are met    |
| Done              | The code is in PROD with evidence that it worked, and documentation exists if needed  |

## How to size

1. Read the ticket: goal, acceptance criteria, affected repositories. When working in a repository, look at the code that has to change before sizing.
2. List what has to happen between "In progress" and "Done" for this ticket, using the list above.
3. Pick the smallest size whose limit covers all of it.
4. When the ticket sits between two sizes, take the larger one.
5. If the result is XL, propose a split into tickets of L or smaller and size each one.
6. If the ticket cannot be sized, name what is missing, for example acceptance criteria that are not final. Do not guess.

## Limits of the scale

- The scale is for tickets. An epic, a project, or a scenario is XL by definition, so the scale cannot compare them. For work of that size, use relative sizes against a named anchor and state clearly that they are not ticket sizes.
- Reduced capacity, such as days off or a support rotation, does not change the size. The Notion page lists a "delay multiplier" as an open question; do not apply one unless the team asks for it.

## Output

Return the size, one sentence naming what drives it, and any assumption made. For an XL, return the proposed split with a size per ticket.

Example:

`M. The change is small, but it needs a migration and a release coordinated with the consumer service. Assumes the API contract in the ticket is final.`
