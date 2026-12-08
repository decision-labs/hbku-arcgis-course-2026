#!/usr/bin/env bash
# Regenerate 7-day presigned GET URLs for Day 3 course zips in S3 and patch site/src/data/drive-links.json.
# Requires: aws CLI, default profile (or set AWS_PROFILE), jq
set -euo pipefail

BUCKET="${HBKU_DAY03_BUCKET:-hbku-arcgis-course-2026-day01-202612}"
EXPIRES="${HBKU_PRESIGN_EXPIRES:-604800}" # max 7 days for IAM user credentials (SigV4)
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LINKS="$ROOT/site/src/data/drive-links.json"

presign() {
  aws s3 presign "s3://$BUCKET/$1" --expires-in "$EXPIRES"
}

day03StartDatasets=$(presign day-03/start/day-03-start-datasets.zip)
day03StartPackage=$(presign day-03/start/day-03-start-package.zip)
day03SolutionDatasets=$(presign day-03/solution/day-03-solution-datasets.zip)
day03SolutionPackage=$(presign day-03/solution/day-03-solution-package.zip)

jq \
  --arg day03StartDatasets "$day03StartDatasets" \
  --arg day03StartPackage "$day03StartPackage" \
  --arg day03SolutionDatasets "$day03SolutionDatasets" \
  --arg day03SolutionPackage "$day03SolutionPackage" \
  '.day03StartDatasets = $day03StartDatasets
   | .day03StartPackage = $day03StartPackage
   | .day03SolutionDatasets = $day03SolutionDatasets
   | .day03SolutionPackage = $day03SolutionPackage' \
  "$LINKS" > "${LINKS}.tmp" && mv "${LINKS}.tmp" "$LINKS"

echo "Updated $LINKS (expires in ${EXPIRES}s / ~$((EXPIRES / 86400)) days)."
echo "Bucket: s3://$BUCKET/day-03/{start,solution}/"
