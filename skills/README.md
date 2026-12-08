# Skills

Claude Code skills. Install them all with the `subskills` plugin (see the main README), or install one at a time as below.

## Available skills

| Skill                | Purpose                                                                               | Recommended model     | Effort        |
| -------------------- | ------------------------------------------------------------------------------------- | --------------------- | ------------- |
| `/code-review-audit` | Evidence-based review of branch or PR changes across repositories                     | Opus 5.5              | high          |
| `/linear-ticket`     | Draft or rewrite a Linear ticket with observable acceptance criteria                  | Sonnet 5.5            | high          |
| `/pull-request`      | Write a PR title and description, with the kickoff decisions                          | Sonnet 5.5            | medium        |
| `/figjam-epic-sync`  | Add or refresh a Linear epic on a FigJam ticket-dependency board                      | Opus 5.5 or Fable 5.2 | high          |
| `/retro-prepare`     | Prepare a team retro: polish topics, create the Notion page, actions review           | Opus 5.5              | high          |
| `/retro-wrap-up`     | Fill the Notion retro page, update Working agreements and Linear actions              | Opus 5.5              | high          |
| `/task-kickoff`      | Kick off a Linear ticket: gather context, create the branch, ask clarifying questions | Opus 5.5 or Fable 5.2 | high or extra |
| `/ticket-estimate`   | Size a ticket on the team's standard T-shirt scale                                    | Sonnet 5.5            | medium        |

## Install one skill manually

Copy or symlink a skill directory into your personal skills directory. A symlink picks up edits immediately, without a version bump:

```bash
mkdir -p ~/.claude/skills
ln -s /path/to/subskills/skills/ticket-estimate ~/.claude/skills/ticket-estimate
```

To share a skill only within one project, place it under `.claude/skills/` in that project instead.

Invoke the skill with:

```text
/ticket-estimate [ticket ID, URL, or description]
```

## Upload to Claude

Package the complete skill directory as a ZIP:

```bash
cd skills
zip -r ticket-estimate.zip ticket-estimate -x "*/.DS_Store"
```

Upload the archive from **Customize → Skills**.

## Adding a skill

Create one directory per skill with a required `SKILL.md` entrypoint. Keep each skill self-contained and document any required tools, supporting files, and recommended model.
