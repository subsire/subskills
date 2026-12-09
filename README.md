# subskills

Personal Claude Code skills and output styles for engineering workflows.

## Contents

- `skills/`: the skills. See `skills/README.md` for recommended models and manual installation.
- `output-styles/`: output styles.
- `agents/`: agents the skills start; not meant to be used directly.
- `.claude-plugin/`: plugin and marketplace manifests.

## Install

The repo is a Claude Code plugin with its own marketplace. In Claude Code, run:

```text
/plugin marketplace add subsire/subskills
/plugin install subskills@subskills
```

Restart Claude Code. Plugin skills are namespaced, so `task-kickoff` runs as `/subskills:task-kickoff`, and the output style appears in `/output-style` as `subskills:Engineering colleague`.

Update with `/plugin marketplace update subskills`. Changes reach installed copies only after the `version` in `.claude-plugin/plugin.json` is bumped; `CHANGELOG.md` lists what each version changed. Uninstall with `/plugin uninstall subskills@subskills`.

To install a single skill, or to edit skills and see changes immediately, symlink them instead: see `skills/README.md`.

## Skills

The skills assume Linear for tickets and GitHub for pull requests. "Needs" lists the tools each one uses. The Run lines use the short names of a manual install; add the `subskills:` prefix when installed as a plugin.

### From ticket to merge

```mermaid
flowchart LR
    ticket["/linear-ticket<br/>write the ticket"] -.-> estimate["/ticket-estimate<br/>size it (optional)"]
    estimate -.-> kickoff["/task-kickoff<br/>branch and questions"]
    ticket --> kickoff
    kickoff --> build(["implement"])
    build --> pr["/pull-request<br/>title and description"]
    pr --> review["/code-review-audit<br/>gate, then review"]
    review -- "changes requested" --> build
    review -- "approved" --> merge(["merge"])
```

Implementation and merge are yours; the skills cover the steps around them. The kickoff decisions travel with the work: `task-kickoff` posts them on the ticket, `pull-request` lists them in a Decisions section, and `code-review-audit` reads them as amendments to the acceptance criteria.

- **`linear-ticket`**: drafts or rewrites a Linear ticket: a short imperative title, a description of up to 180 words, and two to five observable acceptance criteria. It uses only the facts you give it and asks for anything essential that is missing instead of writing a placeholder. It runs on its own whenever a ticket is to be written. It writes to Linear only when you ask, after you approve the text, and checks for an existing ticket first.

  Run: `/linear-ticket <notes or existing ticket>`, or ask for a ticket in conversation. Needs: Linear MCP to write the ticket.

- **`ticket-estimate`**: sizes a ticket on a T-shirt scale (XS under 3 hours to XL over 5 days). The size covers everything from "In progress" to "Done": code, review, testing, release and proof in production. It proposes a split for an XL and names what is missing when a ticket can't be sized.

  Run: `/ticket-estimate <ticket ID, URL or description>`, or ask for an estimate in conversation.

- **`task-kickoff`**: starts work on a Linear ticket from the current repository. It reads the ticket, its comments, linked resources and related tickets with their PRs, creates the branch (`feat/ABC-444-short-title`), and asks every question that could change the plan, grouped by spec, design, technical and dependencies. It writes no plan and no code. Notes go to a gitignored `codex-notes/<ID>/kickoff.md`. Once you answer, it posts the decisions that change the ticket's scope or criteria as one comment on the ticket, after you approve the text. A plan asked for later goes to `codex-notes/<ID>/plan.md`.

  Run: `/task-kickoff <ticket ID or URL> [context]`. Needs: Linear MCP, git.

- **`pull-request`**: writes a PR title (`feat(ABC-444): …`) and description (Overview, Main changes, Screenshots, Test plan) from the branch. When `task-kickoff` notes exist, a Decisions section lists the decisions that shaped the PR, each linked to its ticket comment, and where the work left the plan. It drafts only; it doesn't push or open the PR.

  Run: `/pull-request [ticket ID and context]`. Needs: git.

- **`code-review-audit`**: reviews a branch or PR. It first reads the PR's Decisions section: a decision recorded on the ticket amends its criteria. It then checks the ticket's acceptance criteria and, when one is clearly missing or contradicted, recommends requesting changes without reviewing the code. Otherwise it checks project instructions, follows the change outside the diff, looks at the running UI read-only, and challenges each finding before reporting it with a merge priority (MUST / SHOULD / NICE TO HAVE). It never edits code and drafts PR comments only on request. On larger changes it hands the first pass to the `code-review-first-pass` agent (Sonnet, read-only) and verifies every finding itself.

  Run: `/code-review-audit [PR, branch or ticket]`. Needs: git, `gh`; Linear MCP for the ticket. With a manual install, symlink `agents/code-review-first-pass.md` into `~/.claude/agents/` too; without it the skill reviews everything itself.

### Planning

- **`figjam-epic-sync`**: draws a Linear epic on a FigJam ticket-dependency board, or refreshes it: one box per ticket with its size, status stamps, critical-path colours and blocker arrows. It runs one idempotent script, so a second run updates instead of duplicating, and it touches nothing outside the epic's section.

  Run: `/figjam-epic-sync <FigJam section URL> <epic ID or URL> [instructions]`. Needs: Linear MCP, Figma MCP.

### Retrospectives

Both retro skills read the team's Notion and Linear IDs and their shared conventions from `skills/retro-prepare/retro-rules.md`. The IDs are placeholders: fill them in for a manual install; otherwise the skill asks for them. A manual install of `retro-wrap-up` needs `retro-prepare` installed next to it.

- **`retro-prepare`**: prepares the next retro. It polishes the discussion topics with you until you approve them, creates the Notion page from the template with a review of open actions, creates the Linear milestone, and drafts the Slack announcement without sending it.

  Run: `/retro-prepare <DD/MM/YYYY> [topics or notes]`. Needs: Notion MCP, Linear MCP.

- **`retro-wrap-up`**: turns the retro's FigJam board or notes into the filled Notion page, updated working agreements, and new or updated Linear action issues. It shows the classification and waits for confirmation before writing.

  Run: `/retro-wrap-up <Notion retro page URL> [FigJam URL or notes]`. Needs: Notion MCP, Linear MCP; Figma MCP for a board.

## Output styles

| Style                   | Purpose                                                 |
| ----------------------- | ------------------------------------------------------- |
| `Engineering colleague` | Direct, pragmatic answers without filler or scope creep |

The plugin includes it. Without the plugin, copy or symlink the file into your personal output styles directory, then select it with `/output-style`:

```bash
mkdir -p ~/.claude/output-styles
ln -s /path/to/subskills/output-styles/engineering-colleague.md ~/.claude/output-styles/engineering-colleague.md
```

## Tests

`evals/` holds `claude plugin eval` cases. `evals/code-review-audit/` checks the acceptance gate on a small fixture repository: a branch that meets its ticket gets a full review, a branch that misses criteria gets "request changes" and nothing else, a branch for another ticket gets a question instead of a verdict, and a criterion left out passes when a ticket comment records the decision but not when only the PR states it.

```bash
claude plugin eval . --scaffold --trust-plugin --ablation none --judge-model sonnet
```

- `--scaffold` lets each case build its fixture repository with git.
- `--judge-model sonnet`: the default judge (Haiku) misgrades correct replies on these cases.
- The cases read the diff from files and never use Bash, because a Bash-granting eval refuses to run on machines where `~/.docker` contains symlinks.
- Three runs per case cost about $1.80, so about $9 for the five cases.

## Contributing

- Keep resources self-contained and focused.
- Document required tools, setup, and invocation.
- Do not commit credentials, local configuration, caches, or generated output.
