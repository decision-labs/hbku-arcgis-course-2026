# Day 2: start datasets

Participant-safe files for the join-and-map lab.

Site link key: `day02StartDatasets`

## Intended contents

- `zones/zone-2020.geojson`
- `tables/jobs-by-zone-2020.csv`

## Rules for the start pack

- The zone layer should not ship with a solved `POP_DENS` field if density is part of the exercise.
- Prefer GeoJSON plus CSV over shapefile so field names stay readable.
- Keep `ZONE_NO` numeric and consistent in both files.
- Keep the jobs columns aligned with the slide deck: `Total_Econ`, `Private`, `Prvt_Pct`, `Govt_Pct`,
  `GovEst_Pct`, `Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`.
