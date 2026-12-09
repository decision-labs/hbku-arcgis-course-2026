# Day 3 — start datasets

Health facilities and census blocks for the 5 km buffer exercise (no workshop folder wrapper).

Site link key: `day03StartDatasets`

## Contents

| Path | Format | Features | CRS | Role |
|------|--------|----------|-----|------|
| `facilities/healthcare-facilities.shp` | Shapefile | 42 | QND95 | Combined PHCC + HMC points |
| `facilities/phcc.shp` | Shapefile | 27 | QND95 | PHCC only |
| `facilities/hmc.shp` | Shapefile | 15 | QND95 | HMC only |
| `facilities/healthcare-facilities.gpkg` | GeoPackage | 42 | QND95 | Optional |
| `blocks/census-blocks-2020.shp` | Shapefile | 6,704 | QND95 | Census 2020 blocks / population |
| `zones/zone-2020.shp` | Shapefile | 91 | QND95 | Optional zone context |
| `isochrones/healthcare-drive-isochrones.shp` | Shapefile | 5 rings × facilities + union | QND95 | **Optional stretch** — multi-ring drive isochrones (5 / 10 / 15 / 30 / 60 min) from all mapped PHCC + HMC (`.gpkg` optional backup) |

## Provenance

- PHCC: https://services.gisqatar.org.qa/server/rest/services/Vector/PHCC/MapServer/1
- HMC: https://services.gisqatar.org.qa/server/rest/services/Vector/PHCC/MapServer/0
- Blocks: PSA / Qatar Atlas FeatureServer (see Day 1 capture-meta)
- Zones: Qatar Atlas Zone.zip / Day 2 pack

## Optional stretch

- `isochrones/` holds OpenRouteService multi-ring driving polygons from `healthcare-facilities.shp` (42 points; ranges 5 / 10 / 15 / 30 / 60 minutes → `[300, 600, 900, 1800, 3600]` seconds).
- Not part of the required PDF. Compare with the 5 km Euclidean buffer; do not replace it.
- Regenerate: `scripts/fetch-hmc-isochrones-ors.py` with `ORS_API_KEY`.
- Older local copies may still include `healthcare-15min-drive-isochrones.shp` (15-minute ring only).

## Mapping note

- Reshma's downloaded archive labeled the healthcare case **Day-04**.
- The course site publishes healthcare as **Day 3** and schools as **Day 4**.
