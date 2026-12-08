# Roads (shapefile)

**Source:** `day-01/Exercise-5/Roads.*` (Geofabrik / OSM; see Exercise-5 `README.txt`).

**CRS:** WGS84 (EPSG:4326). Zones/blocks/points in this pack are QND95 (EPSG:2932); ArcGIS Pro projects roads on the fly.

**Format:** Shapefile kept for Phase 1 (~69 MB sidecars). Field names are already short (`osm_id`, `fclass`, `name`, …), so truncation is not the issue here. Homebrew `ogr2ogr` on the instructor Mac was broken (`libx265`); convert later if you want a single GeoJSON:

```text
ogr2ogr -f GeoJSON -t_srs EPSG:2932 Roads_QND95.geojson Roads.shp
```
