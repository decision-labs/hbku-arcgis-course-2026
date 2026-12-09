# Day 4 schools accessibility: instructor rebuild recipe

This document is for **instructors and backup prep only**. Students use the **Day 4 start pack**, which ships precomputed zone means (`NEAR_DIST`, `Join_Count`). They do not rebuild the 35,221 residential points in class.

Concepts and policy framing: `slides/day-04-concepts.md`. Student steps: `labs/day-04-schools.md`.

---

## Source project and geodatabase

Open the Reshma Day 3 schools project in the course archive:

`Day-03 2/Spatial Distribution and Accessibility of Educational Facilities/`

Geodatabase (same folder):

`Spatial Distribution and Accessibility of Educational Facilities.gdb`

Project file:

`Spatial Distribution and Accessibility of Educational Facilities.aprx`

Use **QND95 (EPSG:2932)** for distance work. Planar metres match course copy.

Zones can also be rebuilt from Case study-02 `Zone2020.shp` with `MUNICIPAL_` = 1 (57 features). The GDB already contains `Doha_Zones`.

---

## Source vs derived layers

| Layer | Role | Features (verified) | In Day 4 start pack? |
|-------|------|---------------------|----------------------|
| `Doha_Landuse` | Source | 221,007 polygons | Yes (`Data/landuse/day04-landuse.gdb`) |
| `Doha_Municipality` | Source (study boundary) | 1 | Yes (`doha-municipality.shp`) |
| `Doha_Zones` | Source | 57 (`MUNICIPAL_CODE` = 1) | Yes (`doha-zones.shp`) |
| `Doha_Public_Schools` | Source | 65 (`SUBCATEGORY` 65) | Yes |
| `Doha_Private_Schools` | Source | 76 (`SUBCATEGORY` 35) | Yes |
| `Doha_Schools` | Source (all education POIs) | 289 | Only 141 used in the case |
| `Doha_Residential_Landuse` | Derived | 35,221 | Yes (`day04-landuse.gdb`) |
| `Doha_Residential_Points` | Derived (+ Near fields) | 35,221 | Yes (`day04-landuse.gdb`) |
| `Doha_Zones_School_Access` | Derived (zone summary) | 57 | Yes (pre-baked) |
| `road networks` (shapefile in .aprx) | Context | n/a | No; **not used** in this distance chain |

There is no `General_Landuse` layer in the project. The parent polygon layer is `Doha_Landuse`.

The **Day 4 start zip now includes** land-use polygons and residential points in `day04-landuse.gdb`. Timed class work still uses the precomputed zone means; use the GDB for optional full-chain rebuild.

---

## Rebuild chain (overview)

1. Clip land use to Doha Municipality.
2. Select polygons with `RULEID IN (1, 2)`.
3. **Feature To Point** (inside) on the selection.
4. **Near** to the **141** public plus private school points.
5. Join points to **57** Doha zones. Summarize **mean** `NEAR_DIST` and **Join_Count**.

---

## Step-by-step in ArcGIS Pro

### 0. Add data

From the GDB, add:

- `Doha_Municipality`
- `Doha_Landuse`
- `Doha_Zones`
- `Doha_Public_Schools`
- `Doha_Private_Schools`

Confirm the map coordinate system is QND95.

### 1. Clip land use to municipality

**Analysis → Pairwise Clip** (or **Clip**)

- Input Features: `Doha_Landuse`
- Clip Features: `Doha_Municipality`
- Output: e.g. `Landuse_Doha` (memory or GDB)

Expect on the order of **51,000** clipped polygons before the residential filter.

### 2. Select residential land use

**Map → Select By Attributes** on `Landuse_Doha`

Expression:

```sql
RULEID IN (1, 2)
```

**Data → Export Features** to e.g. `Doha_Residential_Landuse_rebuild`.

Expect **35,221** polygons. This count matches stored `Doha_Residential_Landuse`.

**Important:** Run the filter **after** the municipal clip. `RULEID IN (1, 2)` on full `Doha_Landuse` without clipping does **not** reproduce the case.

### 3. Residential proxy points

**Data Management → Feature To Point**

- Input Features: exported residential polygons
- **Inside** checked
- Output: e.g. `Doha_Residential_Points_rebuild`

Expect **35,221** points. Each point should fall inside its source polygon.

### 4. School points for distance (141)

Nearest distance in the case uses **public plus private only**, not all 289 education POIs.

- **65** public schools (`Doha_Public_Schools`)
- **76** private schools (`Doha_Private_Schools`)

**Merge** the two layers into one feature class, or run Near against both in one step using the combined 141 points.

### 5. Near (straight-line metres)

**Analysis Tools → Proximity → Near**

- Input Features: residential points (step 3)
- Near Features: **141** merged school points
- With projected QND95, use **planar** distance (geodesic off)

Output adds **`NEAR_FID`** and **`NEAR_DIST`** on the point layer. Distances are in **metres**.

Gp history on the stored project shows Near on **35,221** features.

### 6. Zone summary

Join residential points (with `NEAR_DIST`) to `Doha_Zones`.

**Option A: Spatial Join**

- Target Features: `Doha_Zones`
- Join Features: residential points
- Match: each point **within** a zone
- Summarize: **mean** of `NEAR_DIST`, **count** of joined points

Map the count field to **`Join_Count`** if the tool names it differently.

**Option B:** Spatial Join one-to-many, then **Summary Statistics** by `ZONE_NO` (mean `NEAR_DIST`, count).

Output: **57** zone polygons with mean nearest-school distance and point count. Name e.g. `Doha_Zones_School_Access_rebuild`.

Stored `Doha_Zones_School_Access` may carry extra joined fields (e.g. Population). The lab map needs **`ZONE_NO`**, **`NEAR_DIST`**, and **`Join_Count`** only.

---

## QA checks

After the chain, confirm:

| Check | Expected |
|-------|----------|
| Residential polygons after clip + filter | **35,221** |
| Residential points | **35,221** |
| School points in Near | **141** (65 + 76) |
| Zone features | **57** |
| Mean `NEAR_DIST` (all points) | **545.30 m** |
| Points within 400 m | **16,913** (48.02%) |

Spot-check zones in the attribute table:

| Zone | Mean `NEAR_DIST` | `Join_Count` |
|------|------------------|--------------|
| **50** | ~1,522.53 m | **3,320** |
| **57** | ~10,941.88 m | **1** |
| **58** | **null** (empty) | **0** |

Null on zone 58 means no residential points fell in that zone. It is not zero metres.

---

## Shortcut paths

| Start from | You can skip |
|------------|--------------|
| `Doha_Residential_Landuse` in the GDB | Steps 1 and 2 (clip and select) |
| `Doha_Residential_Points` (already has `NEAR_DIST`) | Steps 1 through 5; run zone summary only |
| Day 4 start shapefiles + `doha-zones-school-access.shp` | Entire rebuild; **map and interpret only** |

---

## Gaps and limits

1. **`RULEID` 1 and 2.** The expression reproduces the stored residential set after municipal clip. The repo does not document what those representation rule IDs mean in plain-language land-use labels. A catalog table `Landuse_2017_Rep_Rules` exists in the GDB but is not a readable attribute dictionary in this pack.

2. **Classroom delivery still assumes precomputed zone access.** The start zip now ships `day04-landuse.gdb` for optional rebuild; the timed lab does not ask students to rebuild the 35,221 points.

3. **Roads not in the distance rule.** The `road networks` layer appears in the .aprx for context. Distance is straight-line on QND95, not network or walking distance. Keep roads off for the schools lab unless you deliberately extend the case.

4. **289 vs 141 schools.** `Doha_Schools` includes broader education POIs. The case Near rule uses public and private split layers only.

5. **Spatial Join UI detail.** Reshma’s exact one-step dialog is not logged. Mean distance plus join count is what matters; either Spatial Join with summarize or join plus Summary Statistics is fine.

---

## Student classroom path (no rebuild)

1. Open the Day 4 project or add `doha-public-schools.shp`, `doha-private-schools.shp`, `doha-zones-school-access.shp`.
2. Symbolize **`NEAR_DIST`** on the zone layer.
3. Read zones 50, 57, and 58 in the table.
4. Export one layout and three policy bullets.

If layers break, use the JPEG fallbacks in the schools project folder. Do not run Near or rebuild points with students.

---

## Source credits

Use on layouts and in debriefs, consistent with course copy:

- Schools and zone boundaries: **Qatar GISnet, GIS Center, Ministry of Municipality**
- Residential land use: **Ministry of Municipality**

---

*Related: `slides/day-04.md`, `slides/day-04-narrative.md`, `gdrive/day-04/start/package/Day-04/START-HERE.txt`.*