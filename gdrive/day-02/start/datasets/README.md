# Day 2 - start datasets

Participant-safe files for the Day 2 join-and-map lab.

Site link key: `day02StartDatasets`

## Contents

| Path | Format | Rows / features | CRS | Role |
|------|--------|-----------------|-----|------|
| `zones/zone-2020.geojson` | GeoJSON | 91 polygons | EPSG:2932 (QND95 / Qatar National Grid, metres) | Clean zone geometry for the join |
| `tables/jobs-by-zone-2020.csv` | CSV | 91 rows | none (table) | Jobs table for the `ZONE_NO` join |

## Key fields

**Zone layer:** `ZONE_NO`, `MUNICIPAL_CODE`, `MUNICIPALITY_NAME_EN`, `Area_SqKM`

**Jobs table:** `ZONE_NO`, `Total_Econ`, `Private`, `Prvt_Pct`, `Govt_Pct`, `GovEst_Pct`,
`Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`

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
