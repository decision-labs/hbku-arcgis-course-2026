# Day 2: start package

Full participant folder for the join workflow. Unzip anywhere you like; keep the root
folder named **Day-02**.

Site link key: `day02StartPackage`

## Layout

```
Day-02/
  START-HERE.txt
  Data/
    zones/zone-2020.geojson
    tables/jobs-by-zone-2020.csv
```

## How to start

1. Read `Day-02/START-HERE.txt`.
2. Open ArcGIS Pro and create a **new blank** map project.
3. Add `Data\zones\zone-2020.geojson`.
4. Add `Data\tables\jobs-by-zone-2020.csv`.
5. Join on `ZONE_NO`, then map `Prvt_Pct`.

## Intentionally excluded

- Any finished `.aprx`
- Any prejoined zone layer
- Any `D:` drive path assumptions
- Any solved density field on the participant zone layer

## CRS / fields

Use QND95 where distance matters later in the week. Keep the Day 2 field names consistent with
class materials: `ZONE_NO`, `Total_Econ`, `Private`, `Prvt_Pct`, `Govt_Pct`, `GovEst_Pct`,
`Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`.
