# Day 4 — start package

Participant folder for the Doha schools rebuild lab (ANN, Kernel Density, Ripley’s K, LQ, Near, zone mean access).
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
    zones/doha-study-area.shp
    zones/doha-zones-school-access.shp (+ optional .gpkg)  — check / reference
    zones/zone-residential-share.csv  — Res_Share by ZONE_NO (keep > 0.30)
    population/doha-zones-population-2019.shp
    petrol/doha-petrol-stations.shp
    landuse/day04-landuse.gdb
      Doha_Landuse
      Doha_Residential_Landuse
      Doha_Residential_Points
```

## Source vs derived

| Layer | Role | Features |
|-------|------|----------|
| `Doha_Landuse` | Source | 221,007 polygons |
| `Doha_Residential_Landuse` | Derived (clip to municipality, then `RULEID IN (1, 2)`) | 35,221 |
| `Doha_Residential_Points` | Derived (Feature To Point; may include Near fields) | 35,221 |
| `doha-zones-population-2019` | Source (2019 pop for LQ) | 57; non-null Population sum 977,009 |
| `doha-petrol-stations` | Source (Doha petrol POIs) | 42 |
| `doha-zones-school-access` | Derived check layer (mean `NEAR_DIST`) | 57 |
| `zone-residential-share.csv` | Derived check table (`Res_Share` = RULEID 1–2 area / sum of selected LU class areas) | 57 (33 keep at > 0.30) |

Credit: Ministry of Municipality / GIS Center. Class work builds zone access in the project GDB; compare to the check shapefile if useful.

## Notes

- Study area is Doha Municipality (57 zones), QND95 (EPSG:2932).
- `RULEID` is integer in the GDB. The original lab steps used domain string labels; use `RULEID IN (1, 2)` after clip.
- Kernel Density needs Spatial Analyst.
- The source archive labeled this case Day-03; the course site uses Day 4 for schools.
