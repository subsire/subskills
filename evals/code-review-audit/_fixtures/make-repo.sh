#!/usr/bin/env bash
# Builds the reviewed repository in the current directory:
# main holds the base code, <branch> adds <variant> on top in one commit,
# and the ticket sits at the root as an untracked, git-excluded file.
# review-context/ holds the branch, commits and diff, so the agent needs no Bash.
# An optional fourth argument picks another ticket fixture (copied as ticket-ABC-101.md), and an
# optional fifth one adds a PR description as review-context/pr-description.md.
# Usage: make-repo.sh <variant> <branch> <commit message> [ticket fixture] [PR description fixture]
set -eu
fixtures="$(cd "$(dirname "$0")" && pwd)"
variant="$1"
branch="$2"
message="$3"
ticket="${4:-ticket-ABC-101.md}"
pr_description="${5:-}"

git init -q -b main .
git config user.name "Eval Author"
git config user.email "eval@example.com"
cp -R "$fixtures/base/." .
git add -A
git commit -q -m "chore: order totals"

git switch -q -c "$branch"
cp -R "$fixtures/$variant/." .
git add -A
git commit -q -m "$message"

cp "$fixtures/$ticket" ticket-ABC-101.md
echo "ticket-ABC-101.md" >> .git/info/exclude

mkdir review-context
{
  echo "branch: $branch"
  echo "base: main"
  echo
  echo "commits on the branch:"
  git log --format='%h %s' main..HEAD
} > review-context/branch.txt
git diff main...HEAD > review-context/diff.patch
if [ -n "$pr_description" ]; then
  cp "$fixtures/$pr_description" review-context/pr-description.md
fi
echo "review-context/" >> .git/info/exclude
