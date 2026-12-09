# Day 2 - solution package

Instructor / after-class reference package.

Site link key: `day02SolutionPackage`

## Layout

```
Day-02/
  Data/
    zones/zone-2020.shp (+ .gpkg / .geojson)
    economic/Population_by_Major_Economic_Sectors_by_Zone_2020/…shp  (same paths as start pack)
    tables/jobs-by-zone-2020.csv
    02_Economic_Data/...   (legacy paths for archive .aprx)
    03-Zone/Zone/...
  Exercise-02/
    README.txt
    zone-2020-with-jobs.geojson
  Exercise 01 – Population Analysis/
    Population Analysis/Population Analysis.gdb/
  Exercise 02 – Economic Activity Analysis and Relationship/
    Exercise 02 – Economic Activity Analysis/
      Exercise 02 – Economic Activity Analysis.aprx
      *.jpg
      Exercise 02 – Economic Activity Analysis.gdb/
```

## Notes

- The clean Day 2 participant-style data lives under `Data/zones` and `Data/tables`.
- The original Exercise 2 `.aprx` is preserved under its archive-style folder so its **relative paths still work**.
- A joined QND95 GeoJSON reference layer also ships in `Exercise-02/zone-2020-with-jobs.geojson`.
- Do not hand this to participants as the starting state for the lab.
