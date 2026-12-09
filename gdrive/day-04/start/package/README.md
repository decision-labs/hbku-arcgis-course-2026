# Day 4 — start package

Participant folder for the Doha schools / mean nearest-school distance lab.
Unzip anywhere; keep the root folder named **Day-04**.

Site link key: `day04StartPackage`

## Layout

```
Day-04/
  START-HERE.txt
  Data/
    schools/doha-public-schools.shp (+ sidecars)
    schools/doha-private-schools.shp (+ sidecars)
    schools/doha-schools.shp (+ optional .gpkg)
    zones/doha-zones.shp
    zones/doha-municipality.shp
    zones/doha-zones-school-access.shp (+ optional .gpkg)
    landuse/day04-landuse.gdb
      Doha_Landuse
      Doha_Residential_Landuse
      Doha_Residential_Points
```

## Source vs derived (land use)

| Layer | Role | Features |
|-------|------|----------|
| `Doha_Landuse` | Source | 221,007 polygons |
| `Doha_Residential_Landuse` | Derived (clip to municipality, then `RULEID IN (1, 2)`) | 35,221 |
| `Doha_Residential_Points` | Derived (Feature To Point; includes `NEAR_DIST`) | 35,221 |

Credit: Ministry of Municipality / GIS Center. Class maps still use the precomputed zone layer; the land-use GDB is for optional rebuild / inspection.

## Notes

- Study area is Doha Municipality (57 zones), QND95 (EPSG:2932).
- `NEAR_DIST` on `doha-zones-school-access` is mean straight-line distance in metres.
- Do not rebuild the 35,221 residential points in the timed lab.
- Reshma's archive labeled this case Day-03; the course site uses Day 4 for schools.
