# Day 4 — start datasets

Same layers as the start package, without the `Day-04/` workshop folder layout.

Counts: 65 public, 76 private, 141 combined, 57 zones.
CRS: QND95 (EPSG:2932).

## Source vs derived (land use)

`landuse/day04-landuse.gdb`:

| Layer | Role | Features |
|-------|------|----------|
| `Doha_Landuse` | Source | 221,007 polygons |
| `Doha_Residential_Landuse` | Derived | 35,221 |
| `Doha_Residential_Points` | Derived (+ Near fields) | 35,221 |

Credit: Ministry of Municipality / GIS Center. See `landuse/capture-meta.json`.

Mapping note: Reshma's downloaded archive labeled the schools case **Day-03**; the course site publishes it as **Day 4**.
