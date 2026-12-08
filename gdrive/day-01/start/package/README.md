# Day 1: start package

Full exercise folder for participants. Unzip anywhere you like; keep the root folder named **Day-01**.

Instructors may optionally pre-copy the same tree onto lab PCs. Students browse to wherever they unzipped it in ArcGIS Pro.

Site link key: `day01StartPackage`

## Layout

```
Day-01/
  START-HERE.txt
  Data/
    zones/census-zones-2020.shp   (+ sidecars; primary)
    blocks/census-blocks-2020.shp
    points/points.shp
    roads/Roads.shp
    day01.gdb                     (zones, blocks, points, roads — optional FGDB)
    dem/output_hh.tif
    dem/rasters_COP30.tar.gz
```

Optional: matching `.gpkg` / `.geojson` under zones, blocks, points; `roads/roads.gpkg`.

## How to start

1. Read `Day-01/START-HERE.txt`.
2. Open ArcGIS Pro → create a **new blank** map project (no start `.aprx` ships here).
3. Add Data → `Data\zones\census-zones-2020.shp` and `Data\blocks\census-blocks-2020.shp`.
   Optional: `Data\day01.gdb` → `zones` / `blocks` (full field names).
4. Follow the Day 1 Exercise page / `labs/day-01-first-map.md`.

**Primary format: shapefile.** `day01.gdb` is also in the pack if you prefer File Geodatabase. GeoPackage / GeoJSON remain optional. The DEM stays GeoTIFF.

## Intentionally excluded

- Any finished `.aprx` or layout (including `Qatar_Spatial_Data_Integration.aprx`)
- `CensusZone_POI_Count` / POI density map image
- Pre-solved spatial-integration outputs

Those live under `gdrive/day-01/solution/`.

## CRS / fields

Same inventory as [../datasets/README.md](../datasets/README.md). Zones and blocks: EPSG:2932.
Colour fields: `Population` (blocks); `Dens_2020` on shapefile zones (`Density_2020` in FGDB/GPKG).
Join: `ZONENO2020` ↔ `ZONE_NO`.
