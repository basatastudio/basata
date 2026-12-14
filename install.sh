#!/bin/sh
# Basata it, installed in one step.
#
#   Claude Code:   curl -fsSL https://raw.githubusercontent.com/basatastudio/basata/main/install.sh | sh
#   Cursor:        curl -fsSL https://raw.githubusercontent.com/basatastudio/basata/main/install.sh | sh -s cursor
#   One project:   curl -fsSL https://raw.githubusercontent.com/basatastudio/basata/main/install.sh | sh -s project
#
# The Claude app: download https://basata.studio/basata-it.skill and add it in Settings, Capabilities, Skills.
set -e
SRC="${BASATA_SRC:-https://raw.githubusercontent.com/basatastudio/basata/main/skill/basata-it/SKILL.md}"
get() { curl -fsSL "$SRC"; }

case "${1:-claude}" in
  claude)
    d="$HOME/.claude/skills/basata-it"; mkdir -p "$d"; get > "$d/SKILL.md"
    echo "Basata it is ready in Claude Code. Say: Basata it" ;;
  project)
    d=".claude/skills/basata-it"; mkdir -p "$d"; get > "$d/SKILL.md"
    echo "Basata it is ready in this project. Say: Basata it" ;;
  cursor)
    mkdir -p .cursor/rules
    {
      printf '%s\n' '---' 'description: Strategise, design and review brands the Basata way (Decide, Design, Remove, Refine). Use when someone says "Basata it".' 'alwaysApply: false' '---'
      get | awk 'NR==1 && /^---$/ {f=1; next} f && /^---$/ {f=0; next} !f'
    } > .cursor/rules/basata-it.mdc
    echo "Basata it is ready in Cursor for this project. Say: Basata it" ;;
  *)
    echo "Use: sh -s claude | project | cursor" >&2; exit 1 ;;
esac
