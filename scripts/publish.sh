#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch. GitHub Pages serves that branch;
# no GitHub Actions run. Usage: bash scripts/publish.sh
set -euo pipefail
cd "$(dirname "$0")/.."
remote="$(git remote get-url origin)"
ASTRO_TELEMETRY_DISABLED=1 npm run build
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Publish $(git -C .. rev-parse --short HEAD)"
git push -f "$remote" gh-pages
rm -rf .git
echo "Published at https://benja0rtzzz.github.io/loom-site/"
