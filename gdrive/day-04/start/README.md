# Day 4 — start

Two download zips for the Doha schools rebuild lab (clustering, LQ, zone school access).

| Zip | Contents |
|-----|----------|
| `day-04-start-package.zip` | Workshop folder `Day-04/` with `START-HERE.txt` and `Data/` |
| `day-04-start-datasets.zip` | Same layers flat (`schools/`, `zones/`, `population/`, `petrol/`, `landuse/`) |

Site keys: `day04StartPackage`, `day04StartDatasets`.

Students build zone access (Feature To Point → Near → Spatial Join). Precomputed `doha-zones-school-access` is a check layer. Land use lives in `landuse/day04-landuse.gdb`. Population and petrol are offline shapefiles (no classroom REST download required).

Layout:

```
Day-04/
  START-HERE.txt
  Data/
    schools/
    zones/
    population/
    petrol/
    landuse/day04-landuse.gdb
```
