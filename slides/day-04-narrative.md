# Day 4 script (scene-setting Deckset)

Rehearse from this page with `slides/day-04.md` open in Deckset.

- **Deckset** and **online deck** (`site/src/data/day4-slides.ts`) share this order: set the scene (question → pieces → workflow → what’s the point), then lean concept beats and lab cues.
- Opening is readable, not PechaKucha. Lab cue slides are pause points for hands-on time.
- Lines that start with `^` in the Deckset file match the **You say** blocks below. Map clicks stay on the Exercise page.

---

## Slide 1. How close are Doha neighbourhoods to schools?

**On the slide:** Title. One line on nearest-school distance and an access map. School map on the right.

**You say:** Today the unit shifts from all of Qatar to Doha Municipality. The question is how residential areas sit relative to the nearest mapped school. Keep click-paths on the Exercise page. Teach the measure before each lab block. Do not demo every click here. Students build zone access. The precomputed access shapefile is a check, not the only path. Kernel Density needs Spatial Analyst. Flag machines that lack it.

**Visual:** `public-private-schools-doha.jpg` on the right.

---

## Slide 2. Start here

**On the slide:** Course site, short link, Hassan. QR on the right.

**You say:** Use this as the quick reset before the day starts. Keep the site open for slides, exercise, and data.

**Visual:** QR (`day-01/course-site-qr.png`).

---

## Slide 3. Today's policy question

**On the slide:** Which Doha zones have longer straight-line distance to the nearest mapped school? Join_Count is the sample behind each zone mean.

**You say:** Keep the day about interpretation, not only the NEAR_DIST field name. Students will rebuild zone access, then decide which zones belong on the map.

**Visual:** Question and sample-size caution. No map.

---

## Slide 4. What we have

**On the slide:** 141 schools (65 public / 76 private), 57 zones on QND95, 35,221 residential points, straight-line Near, 400 m as a case threshold. School map on the right.

**You say:** School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality. Residential land use is from the Ministry of Municipality. A point stands in for a residential polygon after Feature To Point. Road distance and walking distance are separate measures.

**Visual:** `public-private-schools-doha.jpg`.

---

## Slide 5. Today's workflow

**On the slide:** Mermaid flow: ANN → Kernel Density → Ripley’s K → LQ → Near → Res_Share exclude. One line: pattern tools first, then relative supply, then distance from homes, then a keep rule.

**You say:** This is the lab chain. Do not invent a shorter path. ANN, Kernel Density, and Ripley’s K speak to school pattern. LQ speaks to schools per person versus the Doha-wide average used here. Near and zone mean NEAR_DIST speak to access from residential points. Res_Share decides which zones belong on the access map.

**Visual:** Mermaid flowchart (Deckset). Online slides use a matching `pre` ASCII pipeline.

---

## Slide 6. What's the point of each stage

**On the slide:** Three-row table — Pattern / Supply / Access — with tools and why each stage comes before the next.

**You say:** Pattern asks where supply sits relative to itself. LQ asks whether that supply is high or low relative to people in the zone. Near asks how far residential locations sit from the nearest school. A high-LQ zone can still sit far from residential pockets — Near answers that later. Res_Share is a keep rule, not a classic spatial statistic.

**Visual:** Table. This is the “so what” of the workflow before tools deepen.

---

## Slide 7. Lab A — your turn

**On the slide:** Add the pack layers. Confirm 65 / 76 / 141 schools, 57 zones, 42 petrol.

**You say:** Start pack opens with a blank project. Outputs go in the project geodatabase. RULEID in the pack is integer: residential after clip is RULEID IN (1, 2). Precomputed doha-zones-school-access is for QA after you build. Walk the room on Add Data paths. Do not start from a finished .aprx.

**Visual:** Lab cue.

---

## Slide 8. Average Nearest Neighbor

**On the slide:** Asks whether schools are closer than random. Bunched options vs gaps. Compare public and private separately.

**You say:** One number summarises the whole point set. It does not show where the clusters sit. Observed mean distance vs expected mean distance is the heart of the test. Click-path stays on the Exercise page.

**Visual:** Concept only.

---

## Slide 9. Ratio under 1 → clustered

**On the slide:** Public run about 0.71. Ratio rules. ANN chart on the left.

**You say:** Point at the Clustered box and the left tail of the curve. z-score far left and p-value near zero mean the clustering is unlikely under random placement. Students record Observed, Expected, and Ratio for public and private.

**Visual:** `doha-public-schools-ann.png`.

---

## Slide 10. Kernel Density

**On the slide:** 1,000 m search radius. Hotter = more schools nearby. Does not measure how far homes are.

**You say:** Needs Spatial Analyst. If a machine lacks it, skip and continue. Run public, private, and combined so students can see different hotspots. Stress: density of schools is not the same as access from residential land. ANN gave one summary. Kernel Density shows where.

**Visual:** Concept only.

---

## Slide 11. Ripley’s K

**On the slide:** Clustering across many distances. Observed K above the envelope. Ripley chart on the left.

**You say:** Use the dissolved doha-study-area as the study-area feature class. ANN is one summary. Ripley’s K is a curve over distance. Students skim the chart; they do not need to recite the formula.

**Visual:** `doha-public-schools-ripley-k.png`.

---

## Slide 12. Lab B and C — your turn

**On the slide:** ANN, Kernel Density, Ripley’s K, then Spatial Join + LQ fields.

**You say:** LQ denominators use 76, 65, and 141 over 977,009 — published pack totals only. If Spatial Analyst is missing, skip Kernel Density and continue.

**Visual:** Lab cue.

---

## Slide 13. Location Quotient

**On the slide:** Schools per person vs the Doha-wide average. LQ > 1 / LQ < 1. Raw counts mislead when populations differ.

**You say:** Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population. LQ is relative supply, not travel distance. A high-LQ zone can still sit far from residential pockets — Near answers that next.

**Visual:** Concept only. No invented zone LQ figures.

---

## Slide 14. Near writes NEAR_DIST

**On the slide:** Feature To Point, then Near to 141 schools. Metres on QND95. Road distance separate.

**You say:** 400 m is an analytical threshold in this case, not a national standard. NEAR_DIST on the points is the access measure you average by zone next.

**Visual:** Concept only. No published means.

---

## Slide 15. Mean NEAR_DIST by zone

**On the slide:** Darker → farther on average. Join_Count is sample size. Access map on the left.

**You say:** This is the access map students rebuild in Lab D. Flag Zone 57 (Join_Count 1) vs Zone 50 (Join_Count 3,320) before the Res_Share filter. Legend title on the export: "Mean distance to nearest school (m)". Read ZONE_NO in the table before you name a dark polygon.

**Visual:** `mean-nearest-school-distance-doha.jpg`.

---

## Slide 16. Lab D and E — your turn

**On the slide:** Feature To Point → Near → zone mean. Optional school→residential and petrol Near checks.

**You say:** This is the rebuild students own. Compare to doha-zones-school-access if time allows. Optional petrol Near: students select NEAR_DIST <= 75 and read the count from their table.

**Visual:** Lab cue.

---

## Slide 17. Read the numbers from your table

**On the slide:** Compute mean / min / median / max from your table. Select NEAR_DIST <= 400 for the within/beyond share. Do not invent a city mean on the slide.

**You say:** 400 m is a discussion threshold, not a national standard. Students quote what their attribute table and selection count show.

**Visual:** Instruction only.

---

## Slide 18. Two averages · Join_Count · Zone 58

**On the slide:** Point mean vs mean of zone means. Spot-check Zones 50, 57, 58. Zone 58 is null, not zero.

**You say:** Those two averages answer different questions. Do not swap them. Colouring zones uses mean per zone, not the national point mean. A mean from 1 point is a weak comparison with a mean from thousands. Zero metres would mean a point at a school. That is a different result.

**Visual:** Interpretation traps combined.

---

## Slide 19. What this measure is not

**On the slide:** Not roads, seats, or households.

**You say:** The distance in this case is the straight line to the nearest of 141 schools. Say the limits out loud before the keep-rule slide.

**Visual:** Three limits.

---

## Slide 20. Res_Share > 0.30

**On the slide:** Keep rule. Residential land-use area more than 30% of selected land-use class areas. Tiny housing pocket must not keep a non-residential zone.

**You say:** Res_Share equals RULEID 1–2 area over the sum of selected land-use class areas in the zone. The denominator is those class areas only — not the whole zone polygon. Empty space outside land-use polygons is out. Join_Count > 0 is too weak: one residential point still keeps the zone. Pack check: 33 of 57 zones keep at Res_Share > 0.30. Zone 57 drops; Zone 50 stays. Do not invent industrial or commercial RULEID labels — only 1 and 2 are residential here.

**Visual:** Keep-rule concept.

---

## Slide 21. Lab F — your turn

**On the slide:** Symbolize mean NEAR_DIST. Definition Query Res_Share > 0.30. Three bullets: pattern, limit, share filter / thin samples.

**You say:** Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map. Deliverable is one map and three bullets.

**Visual:** Lab cue.

---

## Slide 22. Schools · mean distance

**On the slide:** Both maps side by side. Which map is which?

**You say:** Ask which dark zones have large vs tiny Join_Count — they answer from the table.

**Visual:** Both JPEGs: schools, then mean distance.
