#!/usr/bin/env bash
# Edit Mode Simple (Bash)
# Instruction Target: "Add set -euo pipefail and safe temp file creation using mktemp; clean up temp file on EXIT trap."
# Current state: missing safety flags and temp handling; naive temp file usage.

tmp_file="/tmp/example-temp-file" # to be replaced with mktemp logic

echo "writing" > "$tmp_file"
cat "$tmp_file"
rm -f "$tmp_file" # Manual cleanup; will be improved
