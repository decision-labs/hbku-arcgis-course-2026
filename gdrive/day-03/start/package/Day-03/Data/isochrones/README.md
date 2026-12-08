# Optional stretch — HMC 15-minute drive isochrones

**Not required for the Day 3 lab.** Required work stays the 5 km straight-line buffer.

## Files (after regenerate)

| File | Role |
|------|------|
| `hmc-15min-drive-isochrones.gpkg` | Per-facility 15-min `driving-car` polygons (QND95) |
| `hmc-15min-drive-isochrones-union.gpkg` | Dissolved reachability surface |
| `capture-meta.json` | Service, range, capture time, caveats |

## Regenerate

```bash
export ORS_API_KEY=your_openrouteservice_key
python scripts/fetch-hmc-isochrones-ors.py --also-package
```

Uses OpenRouteService via `api.heigit.org/openrouteservice/v2/isochrones` (`driving-car`, 900 seconds).
No ArcGIS Network Analyst license needed. Static OSM speeds — not live traffic.
