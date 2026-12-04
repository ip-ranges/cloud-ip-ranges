#!/usr/bin/env sh
# Refresh every provider and publish, in one command (macOS / Linux / Git Bash).
#
#   sh scripts/daily.sh
#   sh scripts/daily.sh --no-push      # update locally only
#
# Steps: pull latest -> run tests -> fetch all feeds -> commit -> push.
# Commits only when something changed. Safe to run as often as you like.

set -eu
cd "$(dirname "$0")/.."

echo "==> Pull latest";        git pull --rebase --quiet
echo "==> Run tests";          node --test tests/
echo "==> Fetch official feeds"; node scripts/update.mjs

if [ -z "$(git status --porcelain)" ]; then
  echo "No changes. Everything is up to date."
  exit 0
fi

date=$(date -u +%Y-%m-%d)
echo "==> Commit"
git add -A
git commit --quiet -m "Update IP ranges $date"

if [ "${1:-}" = "--no-push" ]; then
  echo "Committed locally (not pushed). Run 'git push' when ready."
else
  echo "==> Push"
  git push --quiet
  echo "Done: published the update for $date."
fi
