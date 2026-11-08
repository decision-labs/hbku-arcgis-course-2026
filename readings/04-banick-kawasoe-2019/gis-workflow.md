# GIS workflow: Banick & Kawasoe 2019

**Citation:** Banick R, Kawasoe Y. Measuring inequality of access: modeling physical remoteness in Nepal. World Bank Policy Research Working Paper / Poverty & Equity GP Working Paper 214. 2019. https://doi.org/10.1596/1813-9450-8966

**Access:** OA PDF in this folder. See `ACCESS.md`.

## Research question

How remote are places in Nepal from key services when travel time accounts for terrain, roads, land cover, and season, and how does that accessibility vary by province, municipality, and geography?

## GIS flow

```mermaid
flowchart TB
  dem[DEM / slope]
  roads[Road network + condition]
  landcover[Land cover]
  facilities[Service facility points]
  survey[HRVS reported times]
  admin[Admin boundaries]

  dem --> friction[Build 30 m friction / cost surface]
  roads --> friction
  landcover --> friction
  friction --> costDist[Cost Distance to each facility set]
  facilities --> costDist
  costDist --> seasonal[Dry and monsoon variants]
  survey --> validate[Validate model times]
  seasonal --> validate
  seasonal --> summarize[Travel-time bands by admin unit]
  admin --> summarize
  summarize --> maps[Accessibility maps and charts]
```

## Data layers

| Layer | Role |
|-------|------|
| DEM (~30 m) | Slope, surface distance, switchbacks |
| Road network (SRN, DRCN, urban roads, OSM paths; RAI / Kathmandu Living Labs improvements) | On-road speeds by class and condition |
| Land cover | Off-road walking speed modifiers |
| Facility points (health, education, markets, government, banks, etc.) | Destinations for cost-distance |
| Administrative boundaries (national → municipal) | Aggregate accessibility indicators |
| Household Risk Coping and Vulnerability Survey (HRVS) | Validation of reported times / speeds |
| Monsoon / road condition ratings | Seasonal travel-time variant |

Software: ArcGIS Desktop Spatial Analyst (ModelBuilder); also QGIS, PostGIS, GRASS for aggregates. Network Analyst tried and set aside.

## Steps (GIS)

1. **Build friction / cost surface (30 m).** For each cell, estimate time to cross it.
2. **Slope-aware distance.** Convert horizontal cell size to surface length; for slopes ≥ 30°, model switchback path length.
3. **On-road speeds.** Attach slope and road class/condition; assign vehicle speeds from standards and survey (Tables 4-5). Prefer roads in routing because they are faster than walking.
4. **Off-road walking.** Combine land-cover base speeds with Tobler’s hiking function on slope.
5. **Cost Distance / Cost Time.** From each facility set, compute minimum cumulative travel time to every cell (dry season and monsoon variants).
6. **Validate.** Compare model times to HRVS reported times for selected destinations (e.g. banks).
7. **Summarize.** Population and area within travel-time bands by national, provincial, municipal, and geographic strata; map inequality of access.
8. **Publish.** Release rasters / indicators as public goods for further policy work (as described in the paper).

## Outputs

- National travel-time rasters to multiple service types (dry and monsoon).
- Charts and maps of accessibility by province and municipality (Figures 8-27 referenced in text).
- Descriptive finding that accessibility worsens from the Terai plains into hills and mountains; monsoon lengthens times, especially on poor earthen roads.

## Policy claim

Straight-line distance understates remoteness in Nepal. A validated travel-time model gives a fairer picture of who can reach schools, clinics, and markets, and supports targeting of roads and services where physical access is worst.

## Teaching day fit

**Days 4-5 (stretch / instructor demo).**

- Day 4 concept: cost distance as “buffer with friction.”
- Full Nepal model is too heavy for a first ArcGIS Pro week; show one slide of the flowchart and one local buffer lab instead.
- Advanced optional: toy cost-distance on a small Qatar DEM if Spatial Analyst is licensed.

## Caveats

- Road condition data age quickly; monsoon modifiers are approximate.
- Physical access only; money, caste, gender, and service quality are out of scope (authors say so).
- Model prefers roads but walking off-road still matters; incomplete paths remain a bias source.
- Needs Spatial Analyst-level tooling; not a Day 2 join exercise.
