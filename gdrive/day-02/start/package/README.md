# Day 2 - start package

Full participant folder for the economic-sector workflow. Unzip anywhere you like; keep the root
folder named **Day-02**.

Site link key: `day02StartPackage`

## Layout

```
Day-02/
  START-HERE.txt
  Data/
    zones/zone-2020.shp (+ .dbf .shx .prj .cpg)
    economic/Population_by_Major_Economic_Sectors_by_Zone_2020/
      Population_by_Major_Economic_Sectors_by_Zone_2020.shp (+ sidecars) — primary in class
    tables/jobs-by-zone-2020.csv   (same counts; optional standalone table)
    blocks/census-blocks-2020.shp (+ sidecars) — same as Day 1; Tot_Pop + Lab D
    points/points.shp (+ sidecars) — OSM POI; Lab E
```

## How to start

1. Read `Day-02/START-HERE.txt`.
2. Open ArcGIS Pro and create a **new blank** map project.
3. Add the zones shapefile and the economic-sector shapefile (Add Data on the `.shp`; no CSV import needed).
   Optional: `tables/jobs-by-zone-2020.csv` has the same counts if you want to practice adding a standalone table.
4. **Calculate** the seven `*_Pct` fields on the economic layer (they are not precomputed).
5. Join Field on `ZONE_NO`, map `Prvt_Pct`, build charts.
6. For the scatter: add `blocks/census-blocks-2020.shp`, Summary Statistics → Join Field to make `Tot_Pop`, then plot vs `Total_Econ`.
7. Optional: Lab D (Qatari household share by zone) and Lab E (POI counts by zone) on the exercise page.

## Intentionally excluded

- Any finished `.aprx`
- Any prejoined zone layer
- Any precomputed `*_Pct` fields on the economic layer

## Notes

- Zone geometry is **QND95 (EPSG:2932)**.
- Economic layer uses `GovEst` and `NonProfit` field names (not the truncated `Governme_1` / `Non_Profit` from the raw Atlas export).
- Zones do **not** include `Tot_Pop` or household shares. Build those from `blocks/census-blocks-2020` (aggregate by `ZONENO2020`, Join Field onto zones).
- Expectation: **91** zone features and **91** economic features.
