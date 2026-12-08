# Day 2 - start package

Full participant folder for the join workflow. Unzip anywhere you like; keep the root
folder named **Day-02**.

Site link key: `day02StartPackage`

## Layout

```
Day-02/
  START-HERE.txt
  Data/
    zones/zone-2020.shp (+ sidecars; also .gpkg / .geojson)
    tables/jobs-by-zone-2020.csv
```

## How to start

1. Read `Day-02/START-HERE.txt`.
2. Open ArcGIS Pro and create a **new blank** map project.
3. Add `Data\\zones\\zone-2020.shp` (preferred for ArcGIS Pro).
4. Add `Data\\tables\\jobs-by-zone-2020.csv`.
5. Join on `ZONE_NO`, then map `Prvt_Pct`.

## Intentionally excluded

- Any finished `.aprx`
- Any prejoined zone layer
- Any `D:` drive path assumptions
- The solved `POP_DENS` / density field from the archive zone layer

## Notes

- Zone geometry is **QND95 (EPSG:2932)** and matches the class map projection.
- The jobs file is a standalone CSV exported from the archive's economic layer so the join is real,
  but the geometry from that Web Mercator source is not shipped in the participant pack.
- Join expectation: **91 zones** on the map and **91 rows** in the jobs table.
