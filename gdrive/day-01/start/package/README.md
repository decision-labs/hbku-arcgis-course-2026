# Day 1: start package

Full exercise folder for participants. Unzip anywhere you like; keep the root folder named **Day-01**.

Instructors may optionally pre-copy the same tree onto lab PCs. Students browse to wherever they unzipped it in ArcGIS Pro.

Site link key: `day01StartPackage`

## Layout

```
Day-01/
  START-HERE.txt
  Data/
    zones/census-zones-2020.gpkg   (layer: zones; .geojson also present)
    blocks/census-blocks-2020.gpkg (layer: blocks; .geojson also present)
    points/points.gpkg             (layer: points; .geojson also present)
    roads/roads.gpkg               (layer: roads; Roads.shp also present)
    dem/output_hh.tif
    dem/rasters_COP30.tar.gz
```

## How to start

1. Read `Day-01/START-HERE.txt`.
2. Open ArcGIS Pro → create a **new blank** map project (no start `.aprx` ships here).
3. Add Data → `Data\blocks\census-blocks-2020.gpkg` (layer `blocks`) and `Data\zones\census-zones-2020.gpkg` (layer `zones`).
4. Follow the Day 1 Exercise page / `labs/day-01-first-map.md`.

Prefer **GeoPackage** in ArcGIS Pro. Matching GeoJSON files remain as optional/alternate copies. The DEM stays GeoTIFF (not in a GPKG).

## Intentionally excluded

- Any finished `.aprx` or layout (including `Qatar_Spatial_Data_Integration.aprx`)
- `CensusZone_POI_Count` / POI density map image
- Pre-solved spatial-integration outputs

Those live under `gdrive/day-01/solution/`.

## CRS / fields

Same inventory as [../datasets/README.md](../datasets/README.md). Zones and blocks: EPSG:2932. Colour fields: `Population` (blocks), `Density_2020` (zones). Join: `ZONENO2020` ↔ `ZONE_NO`.
