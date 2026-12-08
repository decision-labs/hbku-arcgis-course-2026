#!/usr/bin/env bash
# Regenerate 7-day presigned GET URLs for Day 1 course zips in S3 and patch site/src/data/drive-links.json.
# Requires: aws CLI, default profile (or set AWS_PROFILE), jq
set -euo pipefail

BUCKET="${HBKU_DAY01_BUCKET:-hbku-arcgis-course-2026-day01-202612}"
EXPIRES="${HBKU_PRESIGN_EXPIRES:-604800}" # max 7 days for IAM user credentials (SigV4)
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LINKS="$ROOT/site/src/data/drive-links.json"

presign() {
  aws s3 presign "s3://$BUCKET/$1" --expires-in "$EXPIRES"
}

day01StartDatasets=$(presign day-01/start/day-01-start-datasets.zip)
# Recommended workshop download: vectors only (no DEM / no raster)
day01StartPackage=$(presign day-01/start/day-01-start-package-no-raster.zip)
# Optional: full start package including COP30 DEM
day01StartPackageFull=$(presign day-01/start/day-01-start-package.zip)
day01SolutionDatasets=$(presign day-01/solution/day-01-solution-datasets.zip)
day01SolutionPackage=$(presign day-01/solution/day-01-solution-package.zip)

jq \
  --arg day01StartDatasets "$day01StartDatasets" \
  --arg day01StartPackage "$day01StartPackage" \
  --arg day01StartPackageFull "$day01StartPackageFull" \
  --arg day01SolutionDatasets "$day01SolutionDatasets" \
  --arg day01SolutionPackage "$day01SolutionPackage" \
  '.day01StartDatasets = $day01StartDatasets
   | .day01StartPackage = $day01StartPackage
   | .day01StartPackageFull = $day01StartPackageFull
   | .day01SolutionDatasets = $day01SolutionDatasets
   | .day01SolutionPackage = $day01SolutionPackage' \
  "$LINKS" > "${LINKS}.tmp" && mv "${LINKS}.tmp" "$LINKS"

echo "Updated $LINKS (expires in ${EXPIRES}s / ~$((EXPIRES / 86400)) days)."
echo "Bucket: s3://$BUCKET/day-01/{start,solution}/"
echo "  day01StartPackage     → day-01-start-package-no-raster.zip (recommended)"
echo "  day01StartPackageFull → day-01-start-package.zip (includes DEM)"
