#!/data/data/com.termux/files/usr/bin/bash
# Pegasus-kai OAuth Sync Widget
# Syncs Claude Code tokens to Pegasus-kai on l36 server
# Place in ~/.shortcuts/ on phone for Termux:Widget

termux-toast "Syncing Pegasus-kai auth..."

# Run sync on l36 server
SERVER="${Pegasus-kai_SERVER:-${CLAWDBOT_SERVER:-l36}}"
RESULT=$(ssh "$SERVER" '/home/admin/Pegasus-kai/scripts/sync-claude-code-auth.sh' 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -eq 0 ]; then
    # Extract expiry time from output
    EXPIRY=$(echo "$RESULT" | grep "Token expires:" | cut -d: -f2-)

    termux-vibrate -d 100
    termux-toast "Pegasus-kai synced! Expires:${EXPIRY}"

    # Optional: restart Pegasus-kai service
    ssh "$SERVER" 'systemctl --user restart Pegasus-kai' 2>/dev/null
else
    termux-vibrate -d 300
    termux-toast "Sync failed: ${RESULT}"
fi
