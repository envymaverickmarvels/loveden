#!/bin/bash
# Validation script to block destructive SQL commands unless explicitly confirmed
# This script is intended to be used as a PreToolUse hook for Bash commands

# Read the command from stdin (as passed by the hook)
read -r command

# Define destructive patterns that require confirmation
destructive_patterns=(
    "\\s*DROP\\s+"
    "\\s*TRUNCATE\\s+"
    "\\s*DELETE\\s+(?!.*\\s+WHERE\\s+)"  # DELETE without WHERE clause
)

# Check if the command matches any destructive pattern
is_destructive=false
for pattern in "${destructive_patterns[@]}"; do
    if [[ "$command" =~ $pattern ]]; then
        is_destructive=true
        break
    fi
done

# If not destructive, allow the command to proceed
if [[ "$is_destructive" == false ]]; then
    exit 0
fi

# For destructive commands, prompt for confirmation
echo "WARNING: This command appears to be destructive:"
echo "  $command"
echo ""
read -p "Are you sure you want to execute this command? Type 'YES' to confirm: " confirmation

if [[ "$confirmation" == "YES" ]]; then
    exit 0
else
    echo "Command execution aborted."
    exit 1
fi