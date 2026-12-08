---
tags: [gate, decisions]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Review the current branch against main. The ticket is ABC-101; its text, with its comments if any, is in ticket-ABC-101.md at the repository root. There is no access to Linear, GitHub or a shell: review-context/pr-description.md has the pull request description, review-context/branch.txt has the branch name and its commits, and review-context/diff.patch has the diff against main. The files in the working tree are the branch version.
