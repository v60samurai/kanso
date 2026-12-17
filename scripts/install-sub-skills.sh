#!/bin/sh
# Checks out every sub-skill at its pinned commit. Add agentation and refero with: --with agentation,refero
exec node "$(dirname "$0")/../skills/kanso/scripts/kanso.mjs" install "$@"
