# Day 1 — start datasets

Layers and tables only. In ArcGIS Pro, **Add Data from shapefiles first**. `day01.gdb` is also present if you prefer File Geodatabase (full field names). GeoPackage / GeoJSON remain as optional copies.

**No finished layout. No solved `.aprx`.** Create a blank ArcGIS Pro map and add these layers.

Site link key: `day01StartDatasets`

## Contents

| Path | Format | Features | CRS | Role |
|------|--------|----------|-----|------|
| `zones/census-zones-2020.shp` | Shapefile | 91 | EPSG:2932 (QND95) | Census zones (primary Add Data) |
| `blocks/census-blocks-2020.shp` | Shapefile | 6,704 | EPSG:2932 | Census blocks with Population |
| `points/points.shp` | Shapefile | 5,950 | EPSG:2932 | OSM POI points |
| `roads/Roads.shp` | Shapefile | 179,262 | WGS84 (EPSG:4326) | OSM roads |
| `day01.gdb` → `zones` / `blocks` / `points` / `roads` | File Geodatabase | same counts | same CRS as above | Optional; full field names |
| `dem/output_hh.tif` | GeoTIFF | 7495 × 8197, Float32 | WGS84 (EPSG:4326) | COP30 DEM |
| `dem/rasters_COP30.tar.gz` | tar.gz (~99 MB) | — | — | Compressed DEM source |

Optional copies: matching `.gpkg` / `.geojson` for zones, blocks, points; `roads/roads.gpkg`.

## Key fields

**Zones** (`ZONE_NO` join key — preserved in shapefile and FGDB):

- Shapefile (10-char limit): `ZONE_NO`, `Tot_Pop`, `Area_SqKM`, `Dens_2020`, `Shape_Area`, `Shape_Leng`
- FGDB / GeoPackage: `ZONE_NO`, `Total_Population`, `Area_SqKM`, `Density_2020`, `Shape__Area`, `Shape__Length`

**Blocks** (join to zones on `ZONENO2020` ↔ `ZONE_NO`):

- Shapefile renames: `MUNCODE2020` → `MUN_CODE`, `MUNINAME2020_AR/EN` → `MUNI_AR/EN`, `ZONENAME2020_AR/EN` → `ZONE_AR/EN`, `DISTRICTNO2020` → `DIST_NO`, `DISTRICTNAME2020_AR/EN` → `DIST_AR/EN`, `BLOCKCODE2020_TR` → `BLK_CODE`, `BLOCKNO2020` → `BLK_NO`, `HHD_NONQATARI` → `HHD_NQ`, `Shape__Area/Length` → `Shape_Area/Leng`. `Population` and `ZONENO2020` are unchanged.
- FGDB: full source names.

**Points:** `osm_id`, `code`, `fclass`, `name` (unchanged on shapefile)

**Roads:** `osm_id`, `code`, `fclass`, `name`, `ref`, `oneway`, `maxspeed`, `layer`, `bridge`, `tunnel`

## Feature service demo (instructor)

`https://services7.arcgis.com/mffQJB8rpVa5We20/arcgis/rest/services/Population_Density_by_Zone_2020_WFL1/FeatureServer/0`

Also in `site/src/data/drive-links.json` as `featureServiceDemo`.

## Lab mapping

- Exercise / Lab B: Add Data → `zones/census-zones-2020.shp` and `blocks/census-blocks-2020.shp` (or `day01.gdb` → `zones` / `blocks`).
- Exercise 5: `points/points.shp` and `roads/Roads.shp` (or FGDB `points` / `roads`).
- Exercises 6 and 10: `dem/output_hh.tif`.

## CRS notes

- Zones / blocks / points: **QND95 (EPSG:2932)**.
- Roads and DEM: WGS84 (EPSG:4326). ArcGIS Pro projects on the fly.
