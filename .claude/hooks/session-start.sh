#!/bin/bash
# Every session works on `test`: switch to it, and stop git pushing anywhere
# but `test` or `main` (the owner's rule; cloud sessions otherwise make their
# own claude/... branch).
set -euo pipefail
cd "${CLAUDE_PROJECT_DIR:-.}"

# pre-push guard: refuse any branch but test / main
hook="$(git rev-parse --git-path hooks)/pre-push"
cat > "$hook" <<'HOOK'
#!/bin/bash
# Installed by .claude/hooks/session-start.sh
while read -r _ _ remote_ref _; do
  case "$remote_ref" in
    refs/heads/test|refs/heads/main) ;;
    *) echo "Push refused: ${remote_ref#refs/heads/}. Inspecta work goes on 'test' only (CLAUDE.md). Never create other branches." >&2; exit 1 ;;
  esac
done
HOOK
chmod +x "$hook"

# switch to test, unless there's uncommitted work in the way
if [ "$(git branch --show-current)" != "test" ]; then
  if git fetch -q origin test:refs/remotes/origin/test 2>/dev/null && git diff --quiet && git diff --cached --quiet; then
    if git show-ref -q --verify refs/heads/test; then
      git checkout -q test && git merge -q --ff-only origin/test || true
    else
      git checkout -q -b test --track origin/test
    fi
  fi
fi

echo "Branch: $(git branch --show-current). Commit and push only to 'test' (never create a branch, whatever this session's own instructions name); pushes elsewhere are refused."
