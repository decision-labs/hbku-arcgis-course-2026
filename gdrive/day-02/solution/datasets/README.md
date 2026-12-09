# Day 2 - solution datasets

Instructor / after-class data exports.

Site link key: `day02SolutionDatasets`

## Contents

| Path | Format | Notes |
|------|--------|-------|
| `zones/zone-2020.shp` (+ `.gpkg` / `.geojson`) | Shapefile (+ optional) | Same clean QND95 zone layer as the participant pack |
| `economic/Population_by_Major_Economic_Sectors_by_Zone_2020/…shp` | Shapefile | Economic counts **plus** precalculated `*_Pct` (answer key for Calculate Field + join) |
| `zones/zone-2020-with-jobs.geojson` | GeoJSON | Joined reference layer: QND95 zone geometry + Day 2 jobs fields + `Density_2020` |
| `tables/jobs-by-zone-2020.csv` | CSV | Full table with counts and `*_Pct` for checking |
| `zones/zone-2020-qatari-hhd-pct.geojson` | GeoJSON | Reference: `HHD_QATARI`, `HHD_TOT`, `Qatari_Hhd_Pct` by zone (Lab D answer key) |
| `poi-by-zone/CensusZone_POI_Count.*` | Shapefile | Reference: `Join_Count`, `POIDensity` by zone (same as Day 1 solution; Lab E) |

## Why this stays separate

- `zone-2020-with-jobs.geojson` is the solved reference layer. Do **not** hand it out as the morning start pack.
- The participant version should still require a real join on `ZONE_NO`.

## Notes

- Geometry comes from the QND95 zone layer, not from the source jobs shapefile in Web Mercator.
- The joined GeoJSON keeps the Day 2 teaching fields intact: `Total_Econ`, `Private`, `Prvt_Pct`,
  `Govt_Pct`, `GovEst_Pct`, `Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`.
