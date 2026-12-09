# Optional stretch — PHCC + HMC multi-ring drive isochrones

Drive-time polygons from OpenRouteService for classroom comparison with the required 5 km Euclidean buffer.
**Not required** for the Day 3 PDF or findings.

## Files (prefer these)

| File | Role |
|------|------|
| `healthcare-drive-isochrones.shp` | Per-facility multi-ring `driving-car` polygons (5 rings × facilities, QND95) — **Add Data in ArcGIS Pro** |
| `healthcare-drive-isochrones-union.shp` | Dissolved outer-ring (60 min) reachability surface |
| `healthcare-drive-isochrones.gpkg` | Optional GeoPackage copy (same geometry) |
| `healthcare-drive-isochrones-union.gpkg` | Optional GeoPackage copy (union) |

## Time intervals

| Minutes | ORS `range` (seconds) |
|--------:|----------------------:|
| 5 | 300 |
| 10 | 600 |
| 15 | 900 |
| 30 | 1800 |
| 60 | 3600 |

Symbology tip: unique values or graduated colors on the `minutes` field.

## Legacy names

Older pack builds used `healthcare-15min-drive-isochrones*.shp` (single 15-minute ring) and/or
`hmc-15min-drive-isochrones*.shp` (15 HMC points only). Prefer the `healthcare-drive-isochrones*` files
once regenerated.

## Regenerate

```bash
export ORS_API_KEY=your_openrouteservice_key
python scripts/fetch-hmc-isochrones-ors.py --also-package
```

Never commit the key.

Uses OpenRouteService via `api.heigit.org/openrouteservice/v2/isochrones`
(`driving-car`, range `[300, 600, 900, 1800, 3600]` seconds).
