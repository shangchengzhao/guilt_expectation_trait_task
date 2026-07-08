#!/bin/bash
# Deploy guilt_expectation_trait_task to yeslab-survey
# Usage: ./deploy.sh [ssh-user@host]
#
# Example:
#   ./deploy.sh shangchengzhao@yeslab-survey.psych.ucsb.edu

set -euo pipefail

REMOTE="${1:-yeslab-survey.psych.ucsb.edu}"
REMOTE_DIR="/home/www/apps/yeslab-survey.psych.ucsb.edu/public_html/guilt_expectation_trait_task"
LOCAL_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Deploying from: $LOCAL_DIR"
echo "Deploying to:   $REMOTE:$REMOTE_DIR"

rsync -avz --progress \
  --exclude '.git' \
  --exclude 'data/*.csv' \
  --exclude 'data/*.log' \
  --exclude 'data/*.log.gz' \
  --exclude 'data/*.psydat' \
  --exclude 'archive_script' \
  "$LOCAL_DIR/" "$REMOTE:$REMOTE_DIR/"

ssh "$REMOTE" "chmod 755 $REMOTE_DIR/data/ && chmod 644 $REMOTE_DIR/*.html $REMOTE_DIR/*.php $REMOTE_DIR/*.js 2>/dev/null || true"

echo ""
echo "Deployed. Verify:"
echo "  https://yeslab-survey.psych.ucsb.edu/guilt_expectation_trait_task/test_server_config.php"
echo "  https://yeslab-survey.psych.ucsb.edu/guilt_expectation_trait_task/index.html?ResponseID=TEST&PROLIFIC_PID=TEST123"
