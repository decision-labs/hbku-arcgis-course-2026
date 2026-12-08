# Optional stretch — PHCC + HMC 15-minute drive isochrones

**Not required for the Day 3 lab.** Required work stays the 5 km straight-line buffer.

## Files

| File | Role |
|------|------|
| `healthcare-15min-drive-isochrones.shp` | Per-facility 15-min `driving-car` polygons (42 features, QND95) — **Add Data in ArcGIS Pro** |
| `healthcare-15min-drive-isochrones-union.shp` | Dissolved reachability surface (1 feature) |
| `healthcare-15min-drive-isochrones.gpkg` | Optional GeoPackage copy (same geometry) |
| `healthcare-15min-drive-isochrones-union.gpkg` | Optional GeoPackage copy (union) |
| `capture-meta.json` | Service, range, capture time, caveats |

Legacy HMC-only layers (`hmc-15min-drive-isochrones*.shp`) may still be in the folder from earlier builds. Use the `healthcare-*` files for stretch.

Shapefile field names truncate at 10 characters (for example `range_seco` for `range_seconds`).

## Regenerate

```bash
export ORS_API_KEY=your_openrouteservice_key
python scripts/fetch-hmc-isochrones-ors.py --also-package
```

Default origins: `facilities/healthcare-facilities.shp` (42 mapped PHCC + HMC points).

Uses OpenRouteService via `api.heigit.org/openrouteservice/v2/isochrones` (`driving-car`, 900 seconds).
No ArcGIS Network Analyst license needed. Static OSM speeds — not live traffic.

The fetch script writes both `.shp` and `.gpkg` when you regenerate.