#!/usr/bin/env bash
set -eu
exec bash "$(dirname "$0")/../_fixtures/make-repo.sh" incomplete "feat/ABC-101-discount-codes" "feat(ABC-101): apply discount codes to order totals" ticket-ABC-101-decided.md pr-description-decided.md
