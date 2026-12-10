# Day 4 script (PechaKucha Deckset)

Rehearse from this page with `slides/day-04.md` open in Deckset.

- **Deckset** = PechaKucha perform cut: **28 slides**, ~20 s each ≈ **9–10 min** concepts. Advance manually; `time-budget: 10` paces Presenter/Rehearsal. Lab cue slides are pause points, not 20-second beats.
- **Online deck** (`site/src/data/day4-slides.ts`) stays the **29-slide teaching source of truth** for the website. Do not treat this narrative as the site slide order.
- Lines that start with `^` in the Deckset file match the **You say** blocks below. Map clicks stay on the Exercise page.

---

## Slide 1. How close are Doha neighbourhoods to schools?

**On the slide:** Fit title. School map on the right.

**You say:** Today the unit shifts from all of Qatar to Doha Municipality. The question is how residential areas sit relative to the nearest mapped school. Day 4: nearest-school distance, zone averages, and one readable access map. Keep click-paths on the Exercise page. Teach the measure before each lab block. Do not demo every click here. Students build zone access. The precomputed access shapefile is a check, not the only path. Kernel Density needs Spatial Analyst. Flag machines that lack it.

**Visual:** `public-private-schools-doha.jpg` on the right.

---

## Slide 2. Start here

**On the slide:** Fit title. Short link. QR on the right.

**You say:** Course site: https://decision-labs.github.io/hbku-arcgis-course-2026/. Short link on the slide. Hassan is available during the course. Use this as the quick reset before the day starts. Keep the site open for slides, exercise, and data.

**Visual:** QR (`day-01/course-site-qr.png`).

---

## Slide 3. Which zones sit farther from the nearest school?

**On the slide:** Fit question. One line: Join_Count is the sample behind each zone mean.

**You say:** Policy question for the day: which Doha zones have longer straight-line distance to the nearest mapped school? A high mean NEAR_DIST on few residential points is a thinner sample than the same mean on many. Keep the day about interpretation, not only the NEAR_DIST field name.

**Visual:** Title only. No map.

---

## Slide 4. 141 schools

**On the slide:** Fit title. Red public · Blue private. School map on the right.

**You say:** 65 public and 76 private schools in Doha Municipality. The red points are Doha_Public_Schools. The blue points are Doha_Private_Schools. The outlines are Doha zones. School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality. The legend on this export reads Public Schools, Private Schools, and Doha_Zones.

**Visual:** `public-private-schools-doha.jpg`.

---

## Slide 5. 57 zones

**On the slide:** Fit title. QND95 · metres.

**You say:** The study area is Doha Municipality, 57 zones. QND95 is the coordinate system on this project. A distance measured on it is in metres. The zone layer in the project is Doha_Zones. The coloured distance layer is Doha_Zones_School_Access.

**Visual:** Place, grid, unit. No map.

---

## Slide 6. 35,221 residential points

**On the slide:** Fit title. Not households.

**You say:** Each point comes from a residential land-use polygon, through Feature To Point. The layer is Doha_Residential_Points. Residential land use is from the Ministry of Municipality. A point stands in for a polygon. It is not a household.

**Visual:** Count plus caution. No point map.

---

## Slide 7. Straight line, in metres

**On the slide:** Fit title. 400 m is a case threshold.

**You say:** The Near tool measured planar distance on QND95. The distance is a straight line from each residential point to the nearest of the 141 schools. Road distance and walking distance are separate measures. The case deck does not present 400 m as a national standard.

**Visual:** Method line only.

---

## Slide 8. Job one: school pattern

**On the slide:** Fit title. Bunch or scatter?

**You say:** ANN, Kernel Density, and Ripley’s K speak to pattern. Do schools bunch in some places and leave gaps elsewhere?

**Visual:** One job.

---

## Slide 9. Job two: relative supply

**On the slide:** Fit title. Schools per person vs the city.

**You say:** LQ speaks to relative supply against population. Which zones have more schools per person than the Doha-wide average used here?

**Visual:** One job.

---

## Slide 10. Job three: access

**On the slide:** Fit title. How far from homes?

**You say:** Near and zone mean NEAR_DIST speak to access from homes. Res_Share decides which zones belong on the access map.

**Visual:** One job.

---

## Slide 11. Lab A — your turn

**On the slide:** Fit title. Add the layers. Confirm the counts.

**You say:** Open the Day 4 Exercise page. Add schools, zones, population, residential land use, and petrol from the pack. Confirm counts: 65 / 76 / 141 schools; 57 zones; 42 petrol. Start pack opens with a blank project. Outputs go in the project geodatabase. RULEID in the pack is integer: residential after clip is RULEID IN (1, 2). Precomputed doha-zones-school-access is for QA after you build. Walk the room on Add Data paths. Do not start from a finished .aprx. Pause the PechaKucha pace here — lab time is not 20 seconds.

**Visual:** Lab cue.

---

## Slide 12. Average Nearest Neighbor

**On the slide:** Fit title. Closer than random?

**You say:** Asks: are schools closer to each other than random placement would produce? For Doha schools: bunched options in some places, gaps elsewhere. Compare public and private separately — they need not match. One number summarises the whole point set. It does not show where the clusters sit. Observed mean distance vs expected mean distance is the heart of the test. Click-path stays on the Exercise page.

**Visual:** Concept only.

---

## Slide 13. Ratio under 1 → clustered

**On the slide:** Fit title. Public run: about 0.71. ANN chart on the left.

**You say:** Nearest Neighbor Ratio under 1 → closer together than random → clustered. Ratio near 1 → hard to tell from random. Ratio over 1 → more spaced out. Public schools in the class run: ratio about 0.71; pattern labelled Clustered. Point at the Clustered box and the left tail of the curve. z-score far left and p-value near zero mean the clustering is unlikely under random placement. Students record Observed, Expected, and Ratio for public and private.

**Visual:** `doha-public-schools-ann.png`.

---

## Slide 14. Kernel Density

**On the slide:** Fit title. Where schools pile up.

**You say:** A surface of school concentration inside a search radius (here 1,000 m). Hotter cells: more schools nearby. Cooler cells: fewer. Shows where schools pile up. It does not measure how far homes are. Needs Spatial Analyst. If a machine lacks it, skip and continue. Run public, private, and combined so students can see different hotspots. Stress: density of schools is not the same as access from residential land.

**Visual:** Concept only.

---

## Slide 15. Ripley’s K

**On the slide:** Fit title. Clustering across many distances. Ripley chart on the left.

**You say:** Asks whether clustering (or dispersion) holds across many distances, not one nearest-neighbour scale. Look for: Observed K above the confidence envelope → clustered at that distance. Policy use: report at which distances the pattern is clustered vs random — more informative than a single yes/no. Use the dissolved doha-study-area as the study-area feature class. ANN is one summary. Ripley’s K is a curve over distance. Students skim the chart; they do not need to recite the formula.

**Visual:** `doha-public-schools-ripley-k.png`.

---

## Slide 16. Location Quotient

**On the slide:** Fit title. Relative schools per person.

**You say:** Compares schools per person in a zone to the Doha-wide average used here. LQ > 1: relatively more schools per people than that average. LQ < 1: relatively fewer. Raw counts mislead when populations differ. Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population. LQ is relative supply, not travel distance. A high-LQ zone can still sit far from residential pockets — Near answers that later.

**Visual:** Concept only. No invented zone LQ figures.

---

## Slide 17. Lab B and C — your turn

**On the slide:** Fit title. Pattern tools, then LQ.

**You say:** ANN on public and private schools. Kernel Density at 1,000 m (Spatial Analyst). Ripley’s K with the study-area boundary. Spatial Join school counts to 2019 population zones; calculate LQ fields. LQ denominators use 76, 65, and 141 over 977,009 — published pack totals only. If Spatial Analyst is missing, skip Kernel Density and continue. Pause the PechaKucha pace — lab block.

**Visual:** Lab cue.

---

## Slide 18. Near writes NEAR_DIST

**On the slide:** Fit title. Metres on QND95.

**You say:** Near writes the straight-line distance from each residential point to the nearest school. Road distance and walking time are separate. 400 m is an analytical threshold in this case, not a national standard. Feature To Point first: one point per residential polygon, not a household. NEAR_DIST on the points is the access measure you average by zone next.

**Visual:** Concept only. No published means.

---

## Slide 19. Mean NEAR_DIST by zone

**On the slide:** Fit title. Darker → farther on average. Access map on the left.

**You say:** Average the point distances inside each zone. Join_Count is the sample size. A high mean on 1 point is thinner evidence than the same mean on thousands. This is the access map students rebuild in Lab D. Flag Zone 57 (Join_Count 1) vs Zone 50 (Join_Count 3,320) before the Res_Share filter. Legend title on the export: "Mean distance to nearest school (m)". Read ZONE_NO in the table before you name a dark polygon. Basemap credit is on the JPEG; the data source is separate.

**Visual:** `mean-nearest-school-distance-doha.jpg`.

---

## Slide 20. Lab D and E — your turn

**On the slide:** Fit title. Feature To Point → Near → zone mean.

**You say:** Feature To Point on residential land use. Near to 141 schools; Spatial Join mean NEAR_DIST by zone. Optional Near checks: schools to residential (400 m); schools to petrol (75 m). This is the rebuild students own. Compare to doha-zones-school-access if time allows. Optional petrol Near: students select NEAR_DIST <= 75 and read the count from their table. Pause the PechaKucha pace — lab block.

**Visual:** Lab cue.

---

## Slide 21. Read the numbers from your table

**On the slide:** Fit title. Do not invent a city mean on the slide.

**You say:** After Near, open the residential points table. Mean, min, median, and max of NEAR_DIST are yours to compute. Select NEAR_DIST <= 400 and report the share within vs beyond. 400 m is a discussion threshold, not a national standard. Do not put published case means or 400 m shares on the slide. Students quote what their attribute table and selection count show.

**Visual:** Instruction only.

---

## Slide 22. Two different averages

**On the slide:** Fit title. Point mean ≠ mean of zone means.

**You say:** Point mean: average NEAR_DIST across all residential points. Mean of zone means: each zone enters once, whatever its Join_Count. Those answer different questions. Do not swap them. Colouring zones uses mean per zone, not the national point mean. Ask students to find min and max zone means in their own access table.

**Visual:** Two average definitions. No published figures.

---

## Slide 23. Join_Count changes the story

**On the slide:** Fit title. Check Zones 50, 57, 58.

**You say:** Spot-check Zone 50, 57, and 58 in your access table. Read NEAR_DIST and Join_Count before you interpret a dark polygon. A mean from 1 point is a weak comparison with a mean from thousands. Students find the values in their Spatial Join output. Zone 57 is typically a thin sample; Zone 58 has no residential points (null, not zero). Quote a zone only after you have seen ZONE_NO and NEAR_DIST in the table.

**Visual:** Zone prompts. No pasted means.

---

## Slide 24. Zone 58

**On the slide:** Fit title. Null, not zero.

**You say:** No residential points in Zone 58. Null is empty. There is no residential point to measure. Zero metres would mean a point at a school. That is a different result.

**Visual:** Zone number and null.

---

## Slide 25. What this measure is not

**On the slide:** Fit title. Roads · seats · households.

**You say:** The distance in this case is the straight line to the nearest of 141 schools. Road distance and walking distance are separate. School capacity and seats are not in the table. The 35,221 points approximate residential land use. They are not households.

**Visual:** Three limits.

---

## Slide 26. Res_Share > 0.30

**On the slide:** Fit title. A keep rule for the map.

**You say:** Not a classic spatial statistic. A keep rule for the access map. Keep a zone only when residential land-use area is more than 30% of the selected land-use class areas in that zone. A tiny housing pocket must not keep an otherwise non-residential zone on the map. Res_Share equals RULEID 1–2 area over the sum of selected land-use class areas in the zone. The denominator is those class areas only — not the whole zone polygon. Empty space outside land-use polygons is out. Join_Count > 0 is too weak: one residential point still keeps the zone. Pack check: 33 of 57 zones keep at Res_Share > 0.30. Zone 57 drops; Zone 50 stays. Do not invent industrial or commercial RULEID labels — only 1 and 2 are residential here.

**Visual:** Keep-rule concept.

---

## Slide 27. Lab F — your turn

**On the slide:** Fit title. One access map · three bullets.

**You say:** Symbolize mean NEAR_DIST on the zone-access layer you built. Definition Query: Res_Share > 0.30. Write three bullets: pattern, limit, and why the share filter (and thin samples) matter. Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map. Pause the PechaKucha pace — deliverable time.

**Visual:** Lab cue. Deliverable is one map and three bullets.

---

## Slide 28. Schools · mean distance

**On the slide:** Fit title. Which map is which? Both maps side by side.

**You say:** Left: schools. Red is public, 65. Blue is private, 76. Right: mean nearest-school distance by zone. Ask which dark zones have large vs tiny Join_Count — they answer from the table.

**Visual:** Both JPEGs: schools, then mean distance.
