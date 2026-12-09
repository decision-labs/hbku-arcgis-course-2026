#!/usr/bin/env bash
# Copy open-access reading PDFs into site/public for the course Pages site.
# Source of truth stays in repo-root readings/; do not commit the public copies.
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
dest="$root/site/public/readings"
mkdir -p \
  "$dest/01-owens-2010" \
  "$dest/02-roslan-2025" \
  "$dest/04-banick-kawasoe-2019" \
  "$dest/05-oecd-compact-city-2012" \
  "$dest/06-ngolanye-2024"
cp -f "$root/readings/01-owens-2010/owens-et-al-2010.pdf" "$dest/01-owens-2010/"
cp -f "$root/readings/02-roslan-2025/roslan-et-al-2025.pdf" "$dest/02-roslan-2025/"
cp -f "$root/readings/04-banick-kawasoe-2019/banick-kawasoe-2019-world-bank.pdf" "$dest/04-banick-kawasoe-2019/"
cp -f "$root/readings/05-oecd-compact-city-2012/oecd-compact-city-policies-2012.pdf" "$dest/05-oecd-compact-city-2012/"
cp -f "$root/readings/06-ngolanye-2024/ngolanye-et-al-2024.pdf" "$dest/06-ngolanye-2024/"
echo "Copied OA reading PDFs into site/public/readings/"
