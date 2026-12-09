# Day 4 — start datasets

Same layers as the start package, without the `Day-04/` workshop folder layout.

Counts: 65 public, 76 private, 141 combined, 57 zones, 42 petrol.
CRS: QND95 (EPSG:2932).

## Folders

- `schools/` — public, private, combined
- `zones/` — zones, municipality, study area, school-access check layer, `zone-residential-share.csv`
- `population/` — `doha-zones-population-2019` (non-null Population sum 977,009)
- `petrol/` — `doha-petrol-stations`
- `landuse/day04-landuse.gdb` — source land use + derived residential

## Source vs derived (land use)

| Layer | Role | Features |
|-------|------|----------|
| `Doha_Landuse` | Source | 221,007 |
| `Doha_Residential_Landuse` | Derived (`RULEID IN (1, 2)` after clip) | 35,221 |
| `Doha_Residential_Points` | Derived | 35,221 |

Credit: Ministry of Municipality / GIS Center. See `landuse/capture-meta.json`.

Mapping note: The source archive labeled the schools case **Day-03**; the course site publishes it as **Day 4**.
