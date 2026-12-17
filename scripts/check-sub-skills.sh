#!/bin/sh
# Says which sub-skills are present and at their pin, and prints the command for any that is missing.
exec node "$(dirname "$0")/../skills/kanso/scripts/kanso.mjs" doctor "$@"
