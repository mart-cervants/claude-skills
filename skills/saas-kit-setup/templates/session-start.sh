#!/usr/bin/env bash
# saas-kit v1 — SessionStart hook.
# Prints the project's memory (docs/PROGRESS.md + docs/TODO.md) so a new session
# starts knowing where the work stands. Whatever this prints becomes context for
# the agent. It never writes anything and never blocks a session: missing files
# or a missing git repo just mean less output.
set -u

root="${CLAUDE_PROJECT_DIR:-$(pwd)}"
progress="$root/docs/PROGRESS.md"
todo="$root/docs/TODO.md"
max_lines=150
max_chars=9000   # hook output beyond ~10k characters may not reach the session

[ -f "$progress" ] || [ -f "$todo" ] || exit 0

# Lines under "## <heading>" up to the next "## " heading.
section() {
  awk -v h="$2" '
    /^## / { inside = (index(substr($0, 4), h) == 1); next }
    inside { print }
  ' "$1"
}

# The first 3 "### " entries under "## Log" (newest first by convention).
recent_log() {
  awk '
    /^## / { inlog = (index(substr($0, 4), "Log") == 1); next }
    inlog && /^### / { n++ }
    inlog && n >= 1 && n <= 3 && !/^<!--/ { print }
  ' "$1"
}

# Drop comment lines and leading blanks; say "(none)" when nothing is left.
strip() {
  body=$(grep -v '^<!--' | sed -e '/./,$!d')
  if [ -n "$(printf '%s' "$body" | tr -d '[:space:]')" ]; then printf '%s\n' "$body"; else echo "(none)"; fi
}

out() {
  echo "## Project memory (saas-kit)"
  echo "Where the work stands, from docs/PROGRESS.md and docs/TODO.md."
  echo

  if [ -f "$progress" ]; then
    echo "### Current state"
    section "$progress" "Current state" | strip
    echo
    echo "### Recent sessions"
    recent_log "$progress"
    echo
  fi

  if [ -f "$todo" ]; then
    echo "### TODO — Now"
    section "$todo" "Now" | strip
    echo
    echo "### TODO — Next"
    section "$todo" "Next" | strip
    echo
  fi

  # Work committed after the last commit that touched PROGRESS.md was never logged
  # (e.g. a session ended before handoff). Only checked when PROGRESS.md is in git,
  # and skipped while PROGRESS.md has uncommitted edits: then the log was updated
  # but not committed yet, and the commits are most likely already in it.
  if [ -f "$progress" ] && git -C "$root" rev-parse --git-dir >/dev/null 2>&1 \
     && git -C "$root" diff --quiet HEAD -- docs/PROGRESS.md 2>/dev/null; then
    last=$(git -C "$root" log -1 --format=%H -- docs/PROGRESS.md 2>/dev/null)
    if [ -n "$last" ]; then
      unlogged=$(git -C "$root" rev-list --count "$last..HEAD" 2>/dev/null || echo 0)
      if [ "${unlogged:-0}" -gt 0 ]; then
        echo "### Warning: unlogged work"
        echo "$unlogged commit(s) since PROGRESS.md was last updated:"
        git -C "$root" log --format='- %h %ad %s' --date=short "$last..HEAD" | head -10
        echo "Before new work, add the missing log entry from these commits."
      fi
    fi
  fi
}

full=$(out)
lines=$(printf '%s\n' "$full" | wc -l | tr -d ' ')
chars=$(printf '%s\n' "$full" | wc -c | tr -d ' ')
printf '%s\n' "$full" | head -n "$max_lines" | head -c "$max_chars"
if [ "$lines" -gt "$max_lines" ] || [ "$chars" -gt "$max_chars" ]; then
  echo
  echo "(… cut short; read docs/PROGRESS.md and docs/TODO.md for the rest)"
fi
exit 0
