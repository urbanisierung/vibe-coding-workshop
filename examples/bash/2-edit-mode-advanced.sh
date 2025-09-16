#!/usr/bin/env bash
# Edit Mode Advanced (Bash)
# Instruction Target:
# "Replace repeated grep|awk pipelines with a single awk program; reduce subshell use; keep output identical (byte-for-byte)."
# Current state: multiple pipelines performing incremental filtering.

log_file="sample.log"

# Simulated inefficient processing (to refactor):
# Extract ERROR lines, then count distinct error codes.

if [[ -f "$log_file" ]]; then
  errors=$(grep "ERROR" "$log_file" | awk '{print $3}')
  echo "$errors" | sort | uniq -c | sort -nr
else
  echo "missing log file: $log_file" >&2
fi
