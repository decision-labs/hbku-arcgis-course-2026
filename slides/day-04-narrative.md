# Day 4 script

The Deckset file is `slides/day-04.md`. Lines that start with `^` in that file are the speaker notes. This page is the same talk, in the same order as the online deck (`site/src/data/day4-slides.ts`). Map clicks are on the Exercise page.

---

## Slide 1. How close are Doha neighbourhoods to schools

**On the slide:** Day 4: nearest-school distance, zone averages, and one readable access map. HBKU College of Public Policy · Decision Labs. School map on the right.

**You say:** Today the unit shifts from all of Qatar to Doha Municipality. The question is how residential areas sit relative to the nearest mapped school.

**Visual:** `public-private-schools-doha.jpg` on the right.

---

## Slide 2. Start here

**On the slide:** Course site URL. Short link. Hassan is available during the course. QR for the course site.

**You say:** Use this as the quick reset before the day starts. Keep the course site open for slides, exercise, and data.

**Visual:** QR on the right (`day-01/course-site-qr.png`).

---

## Slide 3. Today’s flow

**On the slide:** 1. Concepts: ANN, Kernel Density, Ripley’s K, LQ, Near, Res_Share. 2. Lab A–C: add layers; clustering tools; zone LQ. 3. Lab D–E: residential Near and zone mean access. 4. Lab F: symbolize access, Res_Share > 0.30, three bullets.

**You say:** Keep the click-paths on the Exercise page. Teach the measure before each lab block. Do not demo every click in the slides. Students build zone access. The precomputed access shapefile is a check, not the only path. Kernel Density needs Spatial Analyst. Flag machines that lack it.

**Visual:** Title plus the four-part flow.

---

## Slide 4. Today’s policy question

**On the slide:** Which Doha zones have longer straight-line distance to the nearest mapped school? A high mean NEAR_DIST on few residential points is a thinner sample than the same mean on many. Does Join_Count change how we read the map?

**You say:** Keep the day about interpretation, not only the NEAR_DIST field name. Join_Count is the sample size behind each zone mean.

**Visual:** Three short lines. No map.

---

## Slide 5. 65 public schools and 76 private schools

**On the slide:** 141 schools in Doha Municipality. Red is public. Blue is private. School map on the right.

**You say:** The red points are Doha_Public_Schools. The blue points are Doha_Private_Schools. The outlines are Doha zones. School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality. The legend on this export reads Public Schools, Private Schools, and Doha_Zones.

**Visual:** `public-private-schools-doha.jpg` on the right.

---

## Slide 6. 57 zones

**On the slide:** Doha Municipality. Qatar National Grid (QND95). Distance is in metres.

**You say:** The study area is Doha Municipality, 57 zones. QND95 is the coordinate system on this project. A distance measured on it is in metres. The zone layer in the project is Doha_Zones. The coloured distance layer is Doha_Zones_School_Access.

**Visual:** The place, the grid name, and the unit. No map on this slide.

---

## Slide 7. 35,221 residential points

**On the slide:** Each point comes from a residential land-use polygon, through Feature To Point. The points approximate residential locations. They are not households.

**You say:** The layer is Doha_Residential_Points. Residential land use is from the Ministry of Municipality. A point stands in for a polygon. It is not a household.

**Visual:** The count, then Feature To Point. No map of the 35,221 points.

---

## Slide 8. Straight line, in metres

**On the slide:** The Near tool measured planar distance on QND95. 400 m is an analytical threshold in this case.

**You say:** The distance is a straight line from each residential point to the nearest of the 141 schools. Road distance and walking distance are separate measures. The case deck does not present 400 m as a national standard.

**Visual:** The method, the grid, and 400 m. No tool screenshot.

---

## Slide 9. Today's layers

**On the slide:** Schools: public, private, and combined 141. Zones, municipality, study area; population 2019 by zone. Land use GDB: residential polygons (and source land use). Petrol stations (42). Check layer: `doha-zones-school-access` (compare after you build).

**You say:** The start pack opens with a blank project. Outputs go in the project geodatabase. RULEID in the pack is integer: residential after clip is RULEID IN (1, 2). Precomputed zone access remains for QA, not as the only student path.

**Visual:** Layer checklist. No map required.

---

## Slide 10. Three jobs today

**On the slide:** School pattern: do schools bunch or scatter? Relative supply: which zones have more schools per person than the city average? Access: how far are residential locations from the nearest school?

**You say:** ANN, Kernel Density, and Ripley’s K speak to pattern. LQ speaks to relative supply against population. Near and zone mean NEAR_DIST speak to access from homes. Res_Share decides which zones belong on the access map.

**Visual:** Three jobs. No map.

---

## Slide 11. Lab A — your turn

**On the slide:** Open the Day 4 Exercise page. Add schools, zones, population, residential land use, and petrol from the pack. Confirm counts: 65 / 76 / 141 schools; 57 zones; 42 petrol.

**You say:** Walk the room on Add Data paths. Do not start from a finished .aprx.

**Visual:** Lab cue slide. Send them to the Exercise page.

---

## Slide 12. Average Nearest Neighbor

**On the slide:** Asks: are schools closer to each other than random placement would produce? For Doha schools: bunched options in some places, gaps elsewhere. Compare public and private separately — they need not match.

**You say:** One number summarises the whole point set. It does not show where the clusters sit. Observed mean distance vs expected mean distance is the heart of the test. Click-path stays on the Exercise page.

**Visual:** Concept only. No tool screenshot yet.

---

## Slide 13. ANN: what to look for

**On the slide:** Nearest Neighbor Ratio under 1 → closer together than random → clustered. Ratio near 1 → hard to tell from random. Ratio over 1 → more spaced out. Public schools in the class run: ratio about 0.71; pattern labelled Clustered. ANN chart on the left.

**You say:** Point at the Clustered box and the left tail of the curve. z-score far left and p-value near zero mean the clustering is unlikely under random placement. Students record Observed, Expected, and Ratio for public and private.

**Visual:** `doha-public-schools-ann.png`. Caption idea: Observed ~508 m, Expected ~718 m, ratio ~0.71.

---

## Slide 14. Kernel Density

**On the slide:** A surface of school concentration inside a search radius (here 1,000 m). Hotter cells: more schools nearby. Cooler cells: fewer. Shows where schools pile up. It does not measure how far homes are.

**You say:** Needs Spatial Analyst. If a machine lacks it, skip and continue. Run public, private, and combined so students can see different hotspots. Stress: density of schools is not the same as access from residential land.

**Visual:** Concept only. Students build the surface in lab.

---

## Slide 15. Ripley’s K

**On the slide:** Asks whether clustering (or dispersion) holds across many distances, not one nearest-neighbour scale. Look for: Observed K above the confidence envelope → clustered at that distance. Policy use: report at which distances the pattern is clustered vs random — more informative than a single yes/no. Ripley chart on the left.

**You say:** Use the dissolved doha-study-area as the study-area feature class. ANN is one summary. Ripley’s K is a curve over distance. Students skim the chart; they do not need to recite the formula.

**Visual:** `doha-public-schools-ripley-k.png`.

---

## Slide 16. Location Quotient

**On the slide:** Compares schools per person in a zone to the Doha-wide average used here. LQ > 1: relatively more schools per people than that average. LQ < 1: relatively fewer. Raw counts mislead when populations differ.

**You say:** Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population. LQ is relative supply, not travel distance. A high-LQ zone can still sit far from residential pockets — Near answers that later.

**Visual:** Concept only. No invented zone LQ figures.

---

## Slide 17. Lab B and C — your turn

**On the slide:** ANN on public and private schools. Kernel Density at 1,000 m (Spatial Analyst). Ripley’s K with the study-area boundary. Spatial Join school counts to 2019 population zones; calculate LQ fields.

**You say:** LQ denominators use 76, 65, and 141 over 977,009 — published pack totals only. If Spatial Analyst is missing, skip Kernel Density and continue.

**Visual:** Lab cue. Send them to the Exercise page.

---

## Slide 18. Near and NEAR_DIST

**On the slide:** Near writes the straight-line distance from each residential point to the nearest school. Units are metres on QND95. Road distance and walking time are separate. 400 m is an analytical threshold in this case, not a national standard.

**You say:** Feature To Point first: one point per residential polygon, not a household. NEAR_DIST on the points is the access measure you average by zone next.

**Visual:** Concept only. No published means on the slide.

---

## Slide 19. Mean NEAR_DIST by zone

**On the slide:** Average the point distances inside each zone. Darker zones sit farther, on average, from the nearest mapped school. Join_Count is the sample size. A high mean on 1 point is thinner evidence than the same mean on thousands. Access map on the left.

**You say:** This is the access map students rebuild in Lab D. Flag Zone 57 (Join_Count 1) vs Zone 50 (Join_Count 3,320) before the Res_Share filter. Students read exact means from their own table.

**Visual:** `mean-nearest-school-distance-doha.jpg`.

---

## Slide 20. Lab D and E — your turn

**On the slide:** Feature To Point on residential land use. Near to 141 schools; Spatial Join mean NEAR_DIST by zone. Optional Near checks: schools to residential (400 m); schools to petrol (75 m).

**You say:** This is the rebuild students own. Compare to doha-zones-school-access if time allows. Optional petrol Near: students select NEAR_DIST <= 75 and read the count from their table.

**Visual:** Lab cue. Send them to the Exercise page.

---

## Slide 21. Read the numbers from your table

**On the slide:** After Near, open the residential points table. Mean, min, median, and max of `NEAR_DIST` are yours to compute. Select `NEAR_DIST <= 400` and report the share within vs beyond. 400 m is a discussion threshold, not a national standard.

**You say:** Do not put published case means or 400 m shares on the slide. Students quote what their attribute table and selection count show.

**Visual:** Instruction only. No headline statistics.

---

## Slide 22. Mean distance by zone

**On the slide:** `Doha_Zones_School_Access`, field `NEAR_DIST`. Darker zones sit farther, on average, from the nearest mapped school. Map on the left.

**You say:** The legend title on the export is "Mean distance to nearest school (m)". Read ZONE_NO in the table before you name a dark polygon. The small type at the bottom of the JPEG is the basemap credit. The data source is separate.

**Visual:** `mean-nearest-school-distance-doha.jpg`.

---

## Slide 23. Two different averages

**On the slide:** Point mean: average `NEAR_DIST` across all residential points. Mean of zone means: each zone enters once, whatever its Join_Count. Those answer different questions. Do not swap them.

**You say:** Colouring zones uses mean per zone, not the national point mean. Ask students to find min and max zone means in their own access table.

**Visual:** Two average definitions. No published figures on the slide.

---

## Slide 24. Join_Count changes the story

**On the slide:** Spot-check Zone 50, 57, and 58 in your access table. Read `NEAR_DIST` and `Join_Count` before you interpret a dark polygon. A mean from 1 point is a weak comparison with a mean from thousands.

**You say:** Students find the values in their Spatial Join output. Zone 57 is typically a thin sample; Zone 58 has no residential points (null, not zero). Quote a zone only after you have seen ZONE_NO and NEAR_DIST in the table.

**Visual:** Zone numbers as prompts. No pasted means.

---

## Slide 25. Zone 58

**On the slide:** No residential points. `NEAR_DIST` is null, not zero.

**You say:** Null is empty. There is no residential point in Zone 58 to measure. Zero metres would mean a point at a school. That is a different result.

**Visual:** The zone number, then null. No map required.

---

## Slide 26. Other measures

**On the slide:** Road distance and walking distance. School capacity and seats. Households.

**You say:** The distance in this case is the straight line to the nearest of 141 schools. School capacity and seats are not in the table. The 35,221 points approximate residential land use. They are not households.

**Visual:** Three lines. No map.

---

## Slide 27. Res_Share > 0.30

**On the slide:** Not a classic spatial statistic. A keep rule for the access map. Keep a zone only when residential land-use area is more than 30% of the selected land-use class areas in that zone. A tiny housing pocket must not keep an otherwise non-residential zone on the map.

**You say:** Res_Share equals RULEID 1–2 area over the sum of selected land-use class areas in the zone. The denominator is those class areas only — not the whole zone polygon. Empty space outside land-use polygons is out. Join_Count > 0 is too weak: one residential point still keeps the zone. Pack check: 33 of 57 zones keep at Res_Share > 0.30. Zone 57 drops; Zone 50 stays. Do not invent industrial or commercial RULEID labels — only 1 and 2 are residential here.

**Visual:** Keep-rule concept. No map required.

---

## Slide 28. Lab F — your turn

**On the slide:** Symbolize mean `NEAR_DIST` on the zone-access layer you built. Definition Query: `Res_Share > 0.30`. Write three bullets: pattern, limit, and why the share filter (and thin samples) matter.

**You say:** Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map.

**Visual:** Lab cue. Deliverable is one map and three bullets.

---

## Slide 29. Schools and mean distance

**On the slide:** Both maps side by side. Which map shows the schools, and which shows mean nearest-school distance? Left: schools. Right: mean nearest-school distance by zone.

**You say:** In this pair, the left map is the schools. Red is public, 65. Blue is private, 76. The right map is mean nearest-school distance by zone. Ask which dark zones have large vs tiny Join_Count — they answer from the table.

**Visual:** Both JPEGs on one line: schools, then mean distance.
