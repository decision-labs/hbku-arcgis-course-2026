# Qatar Atlas source pack

Public administrative boundaries and a verified inventory for the HBKU ArcGIS week.

## Source

- Portal: https://gis.psa.gov.qa/QatarAtlas/
- Download tab URLs: `https://gis.psa.gov.qa/QatarAtlas/Downloads/{Municipality,Zone,District}.zip`
- Fetched: **16 Nov 2026** (HTTP 200, zip integrity check OK)

## In this folder

| Path | What |
|------|------|
| `boundaries/Municipality.zip` | Municipality shapefile (`Municpality2020.*`, 8 polygons) |
| `boundaries/Zone.zip` | Zone shapefile (`Zone2020.*`, 91 polygons) |
| `boundaries/District.zip` | District shapefile (`District2020.*`, 781 polygons) |
| `education-facilities/` | 762 education POIs (CSV + GeoJSON, WGS84) from the Atlas Educational Services FeatureServer; captured 26 Nov 2026 |
| `census-blocks-2020/` | 6,704 census block polygons (CSV + GeoJSON, WGS84) from public item `GIS_Census_Blocks_2020 ORG`; population / households / buildings; captured 26 Nov 2026 |
| `healthcare-facilities/capture-meta.json` | Provenance for PHCC (27) + HMC (15) points on GIS Qatar `Vector/PHCC` MapServer |
| `qatar-atlas-datasets-2026-11.md` | Full inventory of My Map themes, MapServer tables, and access caveats |

CRS inside the boundary zips: Qatar National Grid / QND 1995 (see `.prj`). Education facilities points are WGS84 lon/lat.

## What is not here

Thematic census layers (population, settlement, housing) are **viewable or queryable via the Atlas UI / MapServer API**. They are **not** offered as thematic shapefile zips on the Download tab. Build joins or a course GDB from the inventory note; do not expect a theme zip next to these boundaries.

Reuse and redistribution: check NPC / Atlas terms before publishing student maps outside the lab.
