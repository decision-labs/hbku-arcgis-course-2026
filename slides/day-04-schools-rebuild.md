# Day 4 schools accessibility: instructor rebuild recipe

Students follow the **full analysis chain** on the Day 4 Exercise page (ANN, Kernel Density, Ripley’s K, LQ, Feature To Point → Near → Spatial Join). This document records source vs derived layers, the RULEID trap, and QA figures.

Concepts: `slides/day-04-concepts.md`. Student steps: course site `day-4/exercise` (and `labs/day-04-schools.md` mirror).

---

## Source project and geodatabase

Open the schools case project in the course archive (archive folder labeled Day-03):

`Day-03 2/Spatial Distribution and Accessibility of Educational Facilities/`

Geodatabase (same folder):

`Spatial Distribution and Accessibility of Educational Facilities.gdb`

Use **QND95 (EPSG:2932)** for distance work. Planar metres match course copy.

---

## Source vs derived layers

| Layer | Role | Features (verified) | In Day 4 start pack? |
|-------|------|---------------------|----------------------|
| `Doha_Landuse` | Source | 221,007 polygons | Yes (`Data/landuse/day04-landuse.gdb`) |
| `Doha_Municipality` | Source (study boundary) | 1 | Yes (`doha-municipality.shp`) |
| `Doha_Zones` | Source | 57 | Yes (`doha-zones.shp`) |
| `Doha_Study_Area` | Derived (dissolve zones) | 1 | Yes (`doha-study-area.shp`) |
| `Doha_Zones_Population_2019` | Source (LQ) | 57; non-null pop sum **977,009** | Yes (`population/doha-zones-population-2019.shp`) |
| `Doha_Public_Schools` | Source | 65 (`SUBCATEGORY` 65) | Yes |
| `Doha_Private_Schools` | Source | 76 (`SUBCATEGORY` 35) | Yes |
| Combined schools | Source | 141 | Yes (`doha-schools.shp`) |
| `Doha_Petrol_Stations` | Source | 42 | Yes (`petrol/doha-petrol-stations.shp`) |
| `Doha_Residential_Landuse` | Derived | 35,221 | Yes |
| `Doha_Residential_Points` | Derived (+ Near fields in archive) | 35,221 | Yes (inspection; students rebuild points) |
| `Doha_Zones_School_Access` | Derived (zone summary) | 57 | Yes as **check** shapefile |

---

## Student classroom path (rebuild)

1. New blank Map project; QND95.
2. Add pack layers (schools, zones, study area, population, residential land use, petrol).
3. **ANN** on public and private schools.
4. **Kernel Density** 1,000 m (needs **Spatial Analyst**) for private, public, all.
5. **Ripley’s K** with user study area = `doha-study-area`.
6. **LQ:** Spatial Join schools → population zones; Calculate Field with denominators 76/977009, 65/977009, 141/977009.
7. **Access:** Feature To Point (Inside) on `Doha_Residential_Landuse` → Near to 141 schools (Planar) → Spatial Join to zones with **Mean** `NEAR_DIST`.
8. Extra Near: schools→residential (400 m); schools→petrol (75 m; published result **0 of 141**).
9. Symbolize mean `NEAR_DIST`; Definition Query `Res_Share > 0.30` (residential `RULEID` 1–2 area / sum of selected land-use class areas in the zone — not zone polygon area; empty LU gaps excluded). Rebuild (classify → Intersect / Pairwise Intersect → Select Residential → Summary Statistics by ZONE_NO → `Res_Area`; Select Other → Summary → `Other_Area`; join both; null-safe `Res_Share`) or join shipped `zone-residential-share.csv` as check/shortcut. Basic/Standard only — skip Pivot Table (licence-locked) and Tabulate Intersection (Advanced only). Pack check: 33 keep / 24 drop. Three policy bullets. Optionally compare to `doha-zones-school-access.shp`.

### RULEID trap

The original lab steps (`edu-day-4-steps.docx`) select:

`RULEID IN ('Single-Family Residential', 'Multi-Family Residential')`

In the shipped GDB, `RULEID` is an **integer** domain field. After municipal clip, use:

```sql
RULEID IN (1, 2)
```

Class default: use shipped `Doha_Residential_Landuse` (already clip + filter). Optional rebuild: Pairwise Clip `Doha_Landuse` with municipality, then the integer select, then Export.

**Important:** Run the filter **after** the municipal clip. `RULEID IN (1, 2)` on full `Doha_Landuse` without clipping does **not** reproduce the case.

---

## QA checks

| Check | Expected |
|-------|----------|
| Residential polygons after clip + filter | **35,221** |
| Residential points | **35,221** |
| School points in Near | **141** (65 + 76) |
| Zone features | **57** |
| Mean `NEAR_DIST` (all points) | **545.30 m** |
| Points within 400 m | **16,913** (48.02%) |
| Petrol within 75 m of schools | **0 of 141** |
| Non-null 2019 Population sum | **977,009** |

| Zone | Mean `NEAR_DIST` | `Join_Count` |
|------|------------------|--------------|
| **50** | ~1,522.53 m | **3,320** |
| **57** | ~10,941.88 m | **1** |
| **58** | **null** | **0** |

---

## License caveats

| Tool | Need |
|------|------|
| Average Nearest Neighbor | Spatial Statistics (standard Pro tooling) |
| Ripley’s K | Spatial Statistics |
| Kernel Density | **Spatial Analyst** |
| Near / Feature To Point / Spatial Join | Core Analysis / Data Management |

Do not silently drop ANN or Ripley’s K. If Kernel Density is blocked, skip that block and continue.

---

## Solution pack extras

`gdrive/day-04/solution/.../reference-outputs/` holds finished LQ zones, Ripley CSV tables, and petrol Near from the schools case GDB for instructor checks. KD rasters are not shipped (large; rebuild with Spatial Analyst).

---

## Source credits

- Schools, petrol, zone boundaries: **Qatar GISnet, GIS Center, Ministry of Municipality**
- Residential land use: **Ministry of Municipality**
- Zone population 2019: from the schools case GDB (`Doha_Zones_Population_2019`)

---

*Related: `edu-day-4-steps.docx`, `site/src/pages/day-4/exercise.astro`, `gdrive/day-04/start/package/Day-04/START-HERE.txt`.*
