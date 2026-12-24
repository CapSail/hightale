#!/bin/sh
# Check, build, and put the game live. Work happens on branch dev; notes and the Bible stay off GitHub.
set -e; cd /d/_work/Hightale; node tools/check.mjs; node tools/paths.mjs; node tools/build.mjs; git add -A 2>/dev/null; git commit -qm "${1:-Update}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" || true
T=$(mktemp -d); git worktree add -q "$T/w" main; rm -rf "$T/w/game" "$T/w/tools"; cp -r game tools README.md "$T/w/"; cd "$T/w"
if git ls-files -co --exclude-standard | grep -E "NOTES.md|BIBLE.md|CRITIQUE.md"; then echo "private file, stopping"; exit 1; fi
git add -A 2>/dev/null; git commit -qm "${1:-Update}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" || true
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never; git push -q origin main; git subtree split -q --prefix=game -b gh-pages; git push -q origin gh-pages; cd /d/_work/Hightale; git worktree remove --force "$T/w"; echo live soon: https://capsail.github.io/hightale/
