# Day 2 - start datasets

Participant-safe files for the Day 2 join-and-map lab.

Site link key: `day02StartDatasets`

## Contents

| Path | Format | Rows / features | CRS | Role |
|------|--------|-----------------|-----|------|
| `zones/zone-2020.shp` (+ sidecars) | Shapefile | 91 polygons | EPSG:2932 (QND95 / Qatar National Grid, metres) | Clean zone geometry for the join |
| `economic/Population_by_Major_Economic_Sectors_by_Zone_2020/Population_by_Major_Economic_Sectors_by_Zone_2020.shp` (+ sidecars) | Shapefile | 91 polygons | source CRS (join attributes onto QND95 zones) | Economic-sector counts by zone (primary in class) |
| `tables/jobs-by-zone-2020.csv` | CSV | 91 rows | n/a (standalone table) | Same sector counts; add as a table in Pro if you want that route |

## Key fields

**Zone layer:** `ZONE_NO`, `MUNICIPAL_CODE`, `MUNICIPALITY_NAME_EN`, `Area_SqKM`
(no prebuilt `Tot_Pop` — build zone totals from Day 1 census blocks for the scatter)

**Economic layer:** `ZONE_NO`, `Total_Econ`, `Private`, `Government`, `GovEst`, `Mixed`,
`Diplomatic`, `NonProfit`, `Household`
(counts only — no `Prvt_Pct` / other `*_Pct` until you **Calculate Field**)

## Provenance

- Title: **Population by Major Economic Sectors by Zone 2020**
- Official table: https://services.gisqatar.org.qa/server/rest/services/Vector/Census_District/MapServer/24
  (`QSA.Pop_Sector_2020_DL`; district key `DIST_NO`)

## Why this split

- The participant zone layer is a clean shapefile export in **QND95** with no solved `POP_DENS` field.
- The **shapefile** is the primary classroom file: Add Data, then join attributes onto QND95 zones and calculate shares.
- **`jobs-by-zone-2020.csv`** carries the same sector counts for anyone who wants to practice adding a standalone table.
- `ZONE_NO` is numeric on both sides and matches **91 to 91**.

## Field-name fixes from shapefile export

- `MUNICIPAL_` -> `MUNICIPAL_CODE`
- `Municipali` -> `MUNICIPALITY_NAME_EN`
- `Muni_Name` -> `MUNICIPALITY_NAME_EN`
- `Governme_1` -> `GovEst`
- `Non_Profit` -> `NonProfit`
