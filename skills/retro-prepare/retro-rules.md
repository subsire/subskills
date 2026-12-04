# Retro rules

Shared by `retro-prepare` and `retro-wrap-up`. Change them here, not in either skill.

## References

Replace the placeholders with your team's values before installing. If a value is still a placeholder, ask the user for it.

- Notion main page (Engineering Retros): `<notion-main-page-id>`
- Notion template page (Retro #0 — Template): `<notion-template-page-id>`
- Linear project (Engineering Retro Actions): `<linear-project-url>`
- Linear team: `<linear-team-key>`. Statuses: Todo, In Progress, Done, Canceled.

## Conventions

- Retro page title and Linear milestone: `Retro #N — DD/MM/YYYY`. A new retro takes N = last retro number + 1.
- Milestone = retro where the action was agreed, or where its scope was last changed. No due dates: the milestone is the only date reference.
- Every open issue in the project is reviewed at each retro, whatever its milestone.
- Topic structure (from the template): `### <title>` toggle heading with `#### Context`, `#### Observations`, `#### Discussion`, `#### Decisions & action items`.
- Linear issue titles: imperative and specific. An action without an owner is flagged, not silently created as unowned.
- Linear issue description template:

  ```markdown
  **Context:** <problem raised in the retro, 1–2 lines>
  **Expected outcome:** <what "done" looks like>
  **Retro:** [Retro #N — DD/MM/YYYY](<notion retro page url>)
  ```
