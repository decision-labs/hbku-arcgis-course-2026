#!/usr/bin/env bash
# Regenerate 7-day presigned GET URLs for Day 4 course zips in S3 and patch site/src/data/drive-links.json.
# Requires: aws CLI, default profile (or set AWS_PROFILE), jq
set -euo pipefail

BUCKET="${HBKU_DAY04_BUCKET:-hbku-arcgis-course-2026-day01-202612}"
EXPIRES="${HBKU_PRESIGN_EXPIRES:-604800}" # max 7 days for IAM user credentials (SigV4)
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LINKS="$ROOT/site/src/data/drive-links.json"

presign() {
  aws s3 presign "s3://$BUCKET/$1" --expires-in "$EXPIRES"
}

day04StartDatasets=$(presign day-04/start/day-04-start-datasets.zip)
day04StartPackage=$(presign day-04/start/day-04-start-package.zip)
day04SolutionDatasets=$(presign day-04/solution/day-04-solution-datasets.zip)
day04SolutionPackage=$(presign day-04/solution/day-04-solution-package.zip)

jq \
  --arg day04StartDatasets "$day04StartDatasets" \
  --arg day04StartPackage "$day04StartPackage" \
  --arg day04SolutionDatasets "$day04SolutionDatasets" \
  --arg day04SolutionPackage "$day04SolutionPackage" \
  '.day04StartDatasets = $day04StartDatasets
   | .day04StartPackage = $day04StartPackage
   | .day04SolutionDatasets = $day04SolutionDatasets
   | .day04SolutionPackage = $day04SolutionPackage' \
  "$LINKS" > "${LINKS}.tmp" && mv "${LINKS}.tmp" "$LINKS"

echo "Updated $LINKS (expires in ${EXPIRES}s / ~$((EXPIRES / 86400)) days)."
echo "Bucket: s3://$BUCKET/day-04/{start,solution}/"
