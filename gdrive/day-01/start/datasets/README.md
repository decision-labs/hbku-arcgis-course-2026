# Day 1 — start datasets

Layers and tables only. Prefer **GeoPackage (.gpkg)** in ArcGIS Pro (native Add Data). Matching GeoJSON / shapefile copies remain as optional/alternate formats. Full field names are kept in GPKG and GeoJSON (shapefiles truncate names).

**No finished layout. No solved `.aprx`.** Create a blank ArcGIS Pro map and add these layers.

Site link key: `day01StartDatasets`

## Contents

| Path | Format | Features | CRS | Role |
|------|--------|----------|-----|------|
| `zones/census-zones-2020.gpkg` (layer `zones`) | GeoPackage | 91 | EPSG:2932 (QND95 / Qatar National Grid, metres) | Census zones for thematic map |
| `blocks/census-blocks-2020.gpkg` (layer `blocks`) | GeoPackage | 6,704 | EPSG:2932 | Census blocks with Population |
| `points/points.gpkg` (layer `points`) | GeoPackage | 5,950 | EPSG:2932 | OSM POI points (Exercise 5 / 10 inputs) |
| `roads/roads.gpkg` (layer `roads`) | GeoPackage | 179,262 | WGS84 (EPSG:4326) | OSM roads (Exercise 5). ArcGIS Pro projects on the fly onto QND95 maps |
| `dem/output_hh.tif` | GeoTIFF | 7495 × 8197, Float32 | WGS84 (EPSG:4326) | COP30 DEM for Exercises 6 and 10 (raster — not in a GPKG) |
| `dem/rasters_COP30.tar.gz` | tar.gz (~99 MB) | — | — | Compressed source of the DEM. Prefer uploading this to Drive if the extracted TIF is awkward |

Optional/alternate: matching `.geojson` for zones, blocks, points; `roads/Roads.*` shapefile set.

Source of DEM: `rasters_COP30.tar.gz` at the repo root (also copied here). Product: Copernicus DEM GLO-30 style tile (`output_hh.tif`).

## Key fields

**Zones** (`ZONE_NO` join key): `ZONE_NO`, `Total_Population`, `Area_SqKM`, `Density_2020`, `OBJECTID`, `Shape__Area`, `Shape__Length`

**Blocks** (join to zones on `ZONENO2020` ↔ `ZONE_NO`): `Population`, `ZONENO2020`, `AREA_SQKM`, `BLOCKCODE2020_TR`, `BLOCKNO2020`, municipality / district / zone name fields, household fields (`HHD_*`), `TOTAL_BLDG`, …

**Points:** `osm_id`, `code`, `fclass`, `name`

**Roads:** `osm_id`, `code`, `fclass`, `name`, `ref`, `oneway`, `maxspeed`, `layer`, `bridge`, `tunnel`

## Feature service demo (instructor)

Add a layer from a feature service in ArcGIS Pro (Day 1 teaching point). URL already captured with the zone download:

`https://services7.arcgis.com/mffQJB8rpVa5We20/arcgis/rest/services/Population_Density_by_Zone_2020_WFL1/FeatureServer/0`

Also in `site/src/data/drive-links.json` as `featureServiceDemo`.

## Not included (start)

- Finished thematic layouts or a completed `.aprx`
- `CensusZone_POI_Count` (spatial-join result) — that is **solution**
- Day-02 jobs / economic layers

## Lab mapping

- Participant site Exercise page / `labs/day-01-first-map.md`: `zones/` and `blocks/` GeoPackage → colour `Population` or `Density_2020` → new layout → export.
- Exercise 5: `points/points.gpkg`, `roads/roads.gpkg`.
- Exercises 6 and 10: `dem/output_hh.tif`.

## CRS notes

- Zones / blocks / points in this pack are **QND95 (EPSG:2932)**.
- Atlas capture originals under `data/qatar-atlas/` are often WGS84; this pack was reprojected for class maps in metres.
- Roads remain WGS84 (Geofabrik OSM). DEM is WGS84. ArcGIS Pro will project them on the fly; for overlays that need exact metre measures on roads, reproject in ArcGIS Pro if needed.
- Use GeoPackage (or GeoJSON) zones and blocks in this pack (full field names). Do not substitute old shapefiles with truncated column names.
