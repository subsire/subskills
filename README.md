# subskills

Personal Claude Code skills and output styles for engineering workflows.

## Contents

- `skills/`: standalone skills. See `skills/README.md` for the list, recommended models, and installation.
- `output-styles/`: output styles.

## Output styles

| Style                   | Purpose                                                 |
| ----------------------- | ------------------------------------------------------- |
| `Engineering colleague` | Direct, pragmatic answers without filler or scope creep |

Copy or symlink the file into your personal output styles directory, then select it with `/output-style`:

```bash
mkdir -p ~/.claude/output-styles
ln -s /path/to/subskills/output-styles/engineering-colleague.md ~/.claude/output-styles/engineering-colleague.md
```

## Contributing

- Keep resources self-contained and focused.
- Document required tools, setup, and invocation.
- Do not commit credentials, local configuration, caches, or generated output.
