#!/usr/bin/env bash
# Publishes the site: moves the `live` branch, which Vercel builds, up to master's latest commit.
# Vercel does not build master itself (vercel.json): the nightly jobs save to master after every
# step, and each save used to rebuild the whole site (178 rebuilds by bots in November 2026).
# Does nothing when master is already published. Never forces: `live` only moves forward.
set -euo pipefail
repo="${GITHUB_REPOSITORY:-mm28055/finance-app}"
master=$(gh api "repos/$repo/git/ref/heads/master" --jq .object.sha)
live=$(gh api "repos/$repo/git/ref/heads/live" --jq .object.sha)
if [ "$master" = "$live" ]; then
  echo "Already published: ${master:0:7}."
  exit 0
fi
gh api -X PATCH "repos/$repo/git/refs/heads/live" -f sha="$master" -F force=false --silent
echo "Published ${live:0:7} -> ${master:0:7}."
