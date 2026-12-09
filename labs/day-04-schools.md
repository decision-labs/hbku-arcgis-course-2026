# Doha schools: clustering, LQ, and zone access

Canonical student steps live on the course site: **Day 4 → Exercise**.

This lab follows the original rebuild chain (`edu-day-4-steps.docx`), adapted for the offline Day 4 start pack:

1. New blank Map project (QND95).
2. Add schools, zones, study area, 2019 population, residential land use, petrol from `Day-04\Data`.
3. Average Nearest Neighbor (public and private).
4. Kernel Density 1,000 m (needs Spatial Analyst).
5. Ripley’s K with `doha-study-area`.
6. Spatial Join + LQ fields (denominators 76/65/141 over **977,009**).
7. Feature To Point → Near → Spatial Join **Mean** `NEAR_DIST` by zone.
8. Extra Near: schools→residential (400 m); schools→petrol (75 m — count from your selection).
9. Symbolize mean `NEAR_DIST`; keep zones with `Res_Share > 0.30` (residential RULEID 1–2 area / sum of selected land-use class areas in the zone — not zone polygon area). Rebuild with Intersect + two Summary Statistics runs (Residential → `Res_Area`, Other → `Other_Area`, then join and null-safe `Res_Share`; Basic/Standard — no Pivot Table), or join `zone-residential-share.csv` as check/shortcut; three policy bullets. Optional check against `doha-zones-school-access.shp`. Skip Tabulate Intersection (Advanced only).

**RULEID:** pack uses integers. Residential after clip = `RULEID IN (1, 2)`. Class default = shipped `Doha_Residential_Landuse`. Empty area outside land-use polygons is excluded from the Res_Share denominator.

Instructor rebuild notes: `slides/day-04-schools-rebuild.md`.
