#!/usr/bin/env bash
set -eu
exec bash "$(dirname "$0")/../_fixtures/make-repo.sh" other-ticket "feat/ABC-205-format-order-totals" "feat(ABC-205): format order totals in euros"
