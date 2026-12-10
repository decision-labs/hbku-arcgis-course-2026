# Day 4 script (scene-setting Deckset)

Rehearse from this page with `slides/day-04.md` open in Deckset.

- **Deckset** and **online deck** (`site/src/data/day4-slides.ts`) share this order: set the scene (question → pieces → workflow → what’s the point), then lean concept beats and lab cues.
- For ANN, Kernel Density, Ripley’s K, and LQ: **US user story → ranges → Doha image** (no formula dump before the figure).
- Opening is a readable scene-setting cut. Lab cue slides are pause points for hands-on time.
- Lines that start with `^` in the Deckset file match the **You say** blocks below. Map clicks stay on the Exercise page.

---

## Slide 1. How close are Doha neighbourhoods to schools?

**On the slide:** Title. One line on nearest-school distance and an access map. School map on the right.

**You say:** Today the unit shifts from all of Qatar to Doha Municipality. The question is how residential areas sit relative to the nearest mapped school. Keep click-paths on the Exercise page. Teach the measure before each lab block. Do not demo every click here. Students build zone access. The precomputed access shapefile is a check after you build. Kernel Density needs Spatial Analyst. Flag machines that lack it.

**Visual:** `public-private-schools-doha.jpg` on the right.

---

## Slide 2. Start here

**On the slide:** Course site, short link, Hassan. QR on the right.

**You say:** Use this as the quick reset before the day starts. Keep the site open for slides, exercise, and data.

**Visual:** QR (`day-01/course-site-qr.png`).

---

## Slide 3. Today's policy question

**On the slide:** Which Doha zones have longer straight-line distance to the nearest mapped school? <Join_Count> is the sample behind each zone mean.

**You say:** Keep the day about interpreting distances and sample size behind each zone mean. Students will rebuild zone access, then decide which zones belong on the map.

**Visual:** Question and sample-size caution. No map.

---

## Slide 4. What we have

**On the slide:** 141 schools (65 public / 76 private), 57 zones on QND95, 35,221 residential points, straight-line Near, 400 m as a case threshold. School map on the right.

**You say:** School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality. Residential land use is from the Ministry of Municipality. A point stands in for a residential polygon after Feature To Point.

**Visual:** `public-private-schools-doha.jpg`.

---

## Slide 5. Today's workflow

**On the slide:** Mermaid flow: ANN → Kernel Density → Ripley’s K → LQ → Near → zone mean / access map. One line: pattern tools first, then relative supply, then distance from homes and a zone access map.

**You say:** This is the lab chain students build toward today. ANN, Kernel Density, and Ripley’s K speak to school pattern. LQ speaks to schools per person versus the Doha-wide average used here. Near and zone mean <NEAR_DIST> speak to access from residential points. Hold the <Res_Share> keep-rule talk for Lab F and the closing question — do not preview exclude here.

**Visual:** Mermaid flowchart (Deckset). Online slides use a matching `pre` ASCII pipeline.

---

## Slide 6. What's the point of each stage

**On the slide:** Three-row table — Pattern / Supply / Access — with tools and why each stage comes before the next. Access row is Near → zone mean only (no <Res_Share> yet).

**You say:** Pattern asks where supply sits relative to itself. LQ asks whether that supply is high or low relative to people in the zone. Near asks how far residential locations sit from the nearest school. A high-LQ zone can still sit far from residential pockets. Near measures that later.

**Visual:** Table. This is the “so what” of the workflow before tools deepen.

---

## Slide 7. Lab A — your turn

**On the slide:** Add the pack layers. Confirm 65 / 76 / 141 schools, 57 zones, 42 petrol.

**You say:** Start pack opens with a blank project. Outputs go in the project geodatabase. <RULEID> in the pack is integer: residential after clip is <RULEID> IN (1, 2). Precomputed doha-zones-school-access is for QA after you build. Walk the room on Add Data paths. Do not start from a finished .aprx.

**Visual:** Lab cue.

---

## Slide 8. Before ANN · 911 overload

**On the slide:** A city dispatch lead needs to know whether 911 calls pile up in a few neighbourhoods with above-average load. One summary number before a hotspot map.

**You say:** US user story for ANN. Classroom story only; no invented US counts. Bridge: same question for Doha schools — closer together than random would produce? One number summarises the whole point set. Where clusters sit needs a map.

**Visual:** Plain-language US user story. No formula.

---

## Slide 9. ANN ratio · what the ranges mean

**On the slide:** Under 1 clustered. Near 1 random-like. Over 1 dispersed.

**You say:** Say the three bands once. No formula. Observed vs expected mean distance is the heart of the test. Click-path stays on the Exercise page.

**Visual:** Range legend only.

---

## Slide 10. Doha public schools · ANN

**On the slide:** Public run about 0.71 → clustered. Compare public and private. ANN chart on the left.

**You say:** Point at the Clustered box and the left tail of the curve. z-score far left and p-value near zero mean the clustering is unlikely under random placement. Students record Observed, Expected, and Ratio for public and private.

**Visual:** `doha-public-schools-ann.png`.

---

## Slide 11. Before Kernel Density · crime hotspots

**On the slide:** A police planner needs a map of where above-average reported crime piles up. Hot vs cool cells. The surface shows concentration within the search radius.

**You say:** US user story for Kernel Density. Classroom story only; no invented US counts. Ties to Day 1’s “nearby places resemble each other” idea without a formula. Bridge: Doha schools at 1,000 m — where do schools pile up?

**Visual:** Plain-language US user story.

---

## Slide 12. Kernel Density · what the surface means

**On the slide:** Hotter = more nearby within the radius. Cooler = fewer. Schools search radius 1,000 m.

**You say:** Students read the colour surface. Hotter means more points nearby within the search radius. Needs Spatial Analyst. If a machine lacks it, skip and continue.

**Visual:** Range / surface meaning only.

---

## Slide 13. Doha schools · where they pile up

**On the slide:** ANN gave one summary; KD shows where schools pile up. Distance from homes is the Near step later. School map on the right.

**You say:** Run public, private, and combined so students can see different hotspots. No shipped KD raster in the pack — students build it when Spatial Analyst is available.

**Visual:** `public-private-schools-doha.jpg` (point pattern to densify).

---

## Slide 14. Before Ripley’s K · outbreak scale

**On the slide:** A health department needs to know whether above-average outbreak intensity holds only within a few blocks or city-wide. A curve over many distances answers that scale question.

**You say:** US user story for Ripley’s K. Classroom story only; no invented case counts. New question is scale: short-range hotspots vs city-wide pattern. Bridge: do Doha schools stay clustered across many distances?

**Visual:** Plain-language US user story.

---

## Slide 15. Ripley’s K · what the ranges mean

**On the slide:** Above envelope → clustered. Near expected → random-like. Below → dispersed at that distance.

**You say:** Students skim the chart. They do not recite the formula. Policy use: report at which distances the pattern is clustered vs random.

**Visual:** Range legend only.

---

## Slide 16. Doha public schools · Ripley’s K

**On the slide:** Curve over distance. Dissolved study-area boundary. Ripley chart on the left.

**You say:** Use the dissolved doha-study-area as the study-area feature class. If the figure also shows a heatmap, point at the K chart for this beat.

**Visual:** `doha-public-schools-ripley-k.png`.

---

## Slide 17. Lab B and C — your turn

**On the slide:** ANN, Kernel Density, Ripley’s K, then Spatial Join + LQ fields.

**You say:** LQ denominators use 76, 65, and 141 over 977,009 — published pack totals only. If Spatial Analyst is missing, skip Kernel Density and continue.

**Visual:** Lab cue.

---

## Slide 18. Before LQ · disease rates by county

**On the slide:** A county health analyst needs to know which counties show above-average disease incidence relative to population share. Count maps can mislead. The claim is relative rate.

**You say:** US user story for LQ. No invented county figures. Bridge: schools per person in a Doha zone vs the city average used here.

**Visual:** Plain-language US user story.

---

## Slide 19. Location Quotient · what the ranges mean

**On the slide:** LQ > 1 / = 1 / < 1. Raw counts mislead when populations differ.

**You say:** Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population. Say the three bands once. Formula stays on the Exercise page.

**Visual:** Range legend only.

---

## Slide 20. Same idea for Doha schools

**On the slide:** Schools per person vs Doha-wide average. LQ measures relative supply. Near measures distance from homes next. School map on the right.

**You say:** No invented zone LQ choropleth on the slide. Students symbolize <All_LQ> from their join. LQ measures relative supply: schools per person versus the Doha-wide average. A high-LQ zone can still sit far from residential pockets. Near measures that next.

**Visual:** `public-private-schools-doha.jpg` (supply points for Lab C LQ maps).

---

## Slide 21. Near writes <NEAR_DIST>

**On the slide:** Feature To Point, then Near to 141 schools. Straight-line (crow-flies) metres on QND95.

**You say:** 400 m is an analytical threshold for this case. <NEAR_DIST> on the points is the access measure you average by zone next.

**Visual:** Concept only. No published means.

---

## Slide 22. Mean <NEAR_DIST> by zone

**On the slide:** Darker → farther on average. <Join_Count> is sample size. Access map on the left.

**You say:** This is the access map students rebuild in Lab D. Flag Zone 57 (<Join_Count> 1) vs Zone 50 (<Join_Count> 3,320) before the <Res_Share> filter. Legend title on the export: "Mean distance to nearest school (m)". Read <ZONE_NO> in the table before you name a dark polygon.

**Visual:** `mean-nearest-school-distance-doha.jpg`.

---

## Slide 23. Lab D and E — your turn

**On the slide:** Feature To Point → Near → zone mean. Optional school→residential and petrol Near checks.

**You say:** This is the rebuild students own. Compare to doha-zones-school-access if time allows. Optional petrol Near: students select <NEAR_DIST> <= 75 and read the count from their table.

**Visual:** Lab cue.

---

## Slide 24. Read the numbers from your table

**On the slide:** Compute mean / min / median / max from your table. Select <NEAR_DIST> <= 400 for the within/beyond share. Do not invent a city mean on the slide.

**You say:** 400 m is a discussion threshold for this lab. Students quote what their attribute table and selection count show.

**Visual:** Instruction only.

---

## Slide 25. Two averages · <Join_Count> · Zone 58

**On the slide:** Point mean vs mean of zone means. Spot-check Zones 50, 57, 58. Zone 58 is null — no residential points to measure.

**You say:** Those two averages answer different questions. Keep them separate. Colouring zones uses mean per zone, so each zone enters once. A mean from 1 point is a weak comparison with a mean from thousands. Zero metres would mean a point at a school. That is a different result.

**Visual:** Interpretation traps combined.

---

## Slide 26. What this measure is

**On the slide:** Straight-line (crow-flies) distance to the nearest of 141 schools; residential land-use stand-ins; a proximity screen for the zone access map.

**You say:** Say what <NEAR_DIST> records before the keep-rule slide: crow-flies metres on QND95 from each residential point to the nearest school.

**Visual:** Three positive claims about the measure.

---

## Slide 27. <Res_Share> > 0.30

**On the slide:** Keep rule. Residential land-use area more than 30% of selected land-use class areas. Tiny housing pocket must not keep a non-residential zone.

**You say:** <Res_Share> equals <RULEID> 1–2 area over the sum of selected land-use class areas in the zone. The denominator is the sum of those selected class areas. Empty space outside land-use polygons stays out. <Join_Count> > 0 is too weak: one residential point still keeps the zone. Pack check: 33 of 57 zones keep at <Res_Share> > 0.30. Zone 57 drops; Zone 50 stays. Only <RULEID> 1 and 2 are residential here.

**Visual:** Keep-rule concept.

---

## Slide 28. Lab F — your turn

**On the slide:** Symbolize mean <NEAR_DIST>. Definition Query <Res_Share> > 0.30. Three bullets: pattern, limit, share filter / thin samples.

**You say:** Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map. Deliverable is one map and three bullets.

**Visual:** Lab cue.

---

## Slide 29. Schools · mean distance

**On the slide:** Both maps side by side. Which map is which?

**You say:** Ask which dark zones have large vs tiny <Join_Count> — they answer from the table.

**Visual:** Both JPEGs: schools, then mean distance.

---

## Slide 30. We filtered after measuring

**On the slide:** Mermaid (or ASCII) flow: Near → zone mean → <Res_Share> exclude. One line: Near and zone means first; then keep zones with <Res_Share> > 0.30.

**You say:** This is the path the lab just took. Put it on screen without calling it best practice yet. Leave silence for the next two questions.

**Visual:** Short late-filter flowchart. Deliberate reveal — not the opening pipeline.

---

## Slide 31. What's wrong with this?

**On the slide:** Look at the order: measure, then exclude.

**You say:** Let the room answer before you fill in. Thin non-residential samples already entered the Near table and the zone means. Filtering the map at the end cleans the picture after the averages were already shaped by those points. The keep rule still matters. The timing is the problem.

**Visual:** Instructor question. Minimal text.

---

## Slide 32. What can we learn from this mistake?

**On the slide:** Where should the <Res_Share> keep rule have sat in the chain?

**You say:** The learning point: filter non-residential zones earlier — before Near and the zone means — so thin samples never enter the access measure. Lab F showed the exclude-at-the-end path on purpose. Closing question makes that order a teaching reveal, not a workflow to copy next time.

**Visual:** Closing question. Leave room for answers.
