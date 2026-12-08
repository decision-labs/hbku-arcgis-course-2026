# Day 2 - start datasets

Participant-safe files for the Day 2 join-and-map lab.

Site link key: `day02StartDatasets`

## Contents

| Path | Format | Rows / features | CRS | Role |
|------|--------|-----------------|-----|------|
| `zones/zone-2020.shp` (+ sidecars) | Shapefile | 91 polygons | EPSG:2932 (QND95 / Qatar National Grid, metres) | **Primary** zone geometry for ArcGIS Pro |
| `zones/zone-2020.gpkg` | GeoPackage | 91 | EPSG:2932 | Optional |
| `zones/zone-2020.geojson` | GeoJSON | 91 | EPSG:2932 | Optional |
| `tables/jobs-by-zone-2020.csv` | CSV | 91 rows | none (table) | Jobs table for the `ZONE_NO` join |

## Key fields

**Zone layer:** `ZONE_NO`, `Area_SqKM` (kept). Shapefile truncates `MUNICIPAL_CODE` → `MUNICIPAL_`, `MUNICIPALITY_NAME_EN` → `MUNICIPALI`. Use `ZONE_NO` for the join.

**Jobs table:** `ZONE_NO`, `Total_Econ`, `Private`, `Prvt_Pct`, `Govt_Pct`, `GovEst_Pct`,
`Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`

## Provenance

- Title: **Population by Major Economic Sectors by Zone 2020**
- Official table: https://services.gisqatar.org.qa/server/rest/services/Vector/Census_District/MapServer/24
  (`QSA.Pop_Sector_2020_DL`; district key `DIST_NO`)
- See `tables/capture-meta.json` for the classroom CSV vs live-service note.

## Why this split

- The participant zone layer is a clean GeoJSON export in **QND95** with no solved `POP_DENS` field.
- The jobs source in the archive ships as a polygon shapefile in **Web Mercator**. For class, we keep its
  attributes as a standalone CSV and join them onto the QND95 zone layer in ArcGIS Pro.
- `ZONE_NO` is numeric on both sides and matches **91 to 91**.

## Field-name fixes from shapefile export

- `MUNICIPAL_` -> `MUNICIPAL_CODE`
- `Municipali` -> `MUNICIPALITY_NAME_EN`
- `Muni_Name` -> `MUNICIPALITY_NAME_EN`
- `Governme_1` -> `GovEst`
- `Non_Profit` -> `NonProfit`
