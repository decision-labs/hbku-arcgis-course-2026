<!--
  Day 4 Deckset — scene-setting cut (not PechaKucha).
  Opening: policy question → pieces → workflow → what's the point per stage.
  Then lean concept beats that support the lab. Click-paths stay on the Exercise page.
  ANN / Kernel Density / Ripley’s K / LQ: US vignette → ranges → Doha image.
  Online source of truth: site/src/data/day4-slides.ts (aligned with this order).
  Rehearse from slides/day-04-narrative.md.
-->
theme: Fira, 1
footer: HBKU College of Public Policy · Day 4
slidenumbers: true
autoscale: true
slide-transition: fade(0.25)

![right fit](day-04/public-private-schools-doha.jpg)

## How close are Doha neighbourhoods to schools?

Nearest-school distance, zone averages, and one readable access map.

HBKU College of Public Policy · Decision Labs

^ Today the unit shifts from all of Qatar to Doha Municipality.
^ The question is how residential areas sit relative to the nearest mapped school.
^ Keep click-paths on the Exercise page. Teach the measure before each lab block. Do not demo every click here.
^ Students build zone access. The precomputed access shapefile is a check, not the only path.
^ Kernel Density needs Spatial Analyst. Flag machines that lack it.

---

![right fit](day-01/course-site-qr.png)

## Start here

1. Course site: https://decision-labs.github.io/hbku-arcgis-course-2026/
2. Short link: https://tinyurl.com/25txvfvc
3. Hassan is available during the course.

^ Use this as the quick reset before the day starts. Keep the site open for slides, exercise, and data.

---

## Today's policy question

Which Doha zones have longer straight-line distance to the nearest mapped school?

A high mean NEAR_DIST on few residential points is a thinner sample than the same mean on many.

Join_Count is the sample behind each zone mean.

^ Keep the day about interpretation, not only the NEAR_DIST field name.
^ Students will rebuild zone access, then decide which zones belong on the map.

---

![right fit](day-04/public-private-schools-doha.jpg)

## What we have

- **141 schools** — 65 public (red), 76 private (blue)
- **57 zones** — Doha Municipality, QND95, metres
- **35,221 residential points** — land-use proxies, not households
- Straight-line Near distance; **400 m** is a case threshold, not a national standard

^ School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality.
^ Residential land use is from the Ministry of Municipality.
^ A point stands in for a residential polygon after Feature To Point.
^ Road distance and walking distance are separate measures.

---

[.autoscale: true]
[.graph: #e8f0fe, #f7f8fa, #1a1a1a, dark-mode(false)]

## Today's workflow

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#e8f0fe", "primaryTextColor": "#1a1a1a", "primaryBorderColor": "#1c3d40", "lineColor": "#555555", "secondaryColor": "#f7f8fa", "tertiaryColor": "#ffffff", "background": "#ffffff"}}}%%
flowchart LR
  ANN[ANN] --> KD[Kernel Density]
  KD --> RK[Ripley's K]
  RK --> LQ[LQ]
  LQ --> Near[Near]
  Near --> RS[Res_Share exclude]
```

Pattern tools first. Then relative supply. Then distance from homes. Then a keep rule for the map.

^ This is the lab chain. Do not invent a shorter path.
^ ANN, Kernel Density, and Ripley’s K speak to school pattern.
^ LQ speaks to schools per person versus the Doha-wide average used here.
^ Near and zone mean NEAR_DIST speak to access from residential points.
^ Res_Share decides which zones belong on the access map.

---

## What's the point of each stage

| Stage | Tools | Why before the next |
| --- | --- | --- |
| Pattern | ANN → KD → Ripley’s K | Are schools concentrated or sparse relative to chance? One number, then a map, then many distances. |
| Supply | Location Quotient | Schools per person vs the city average — counts alone mislead. |
| Access | Near → zone mean → Res_Share | How far from homes? Which zones earn a place on the map? |

^ Pattern asks where supply sits relative to itself.
^ LQ asks whether that supply is high or low relative to people in the zone.
^ Near asks how far residential locations sit from the nearest school.
^ A high-LQ zone can still sit far from residential pockets — Near answers that later.
^ Res_Share is a keep rule, not a classic spatial statistic.

---

## Lab A — your turn

Add the pack layers. Confirm the counts.

Open the Day 4 Exercise page. Confirm **65 / 76 / 141** schools, **57** zones, **42** petrol.

^ Start pack opens with a blank project. Outputs go in the project geodatabase.
^ RULEID in the pack is integer: residential after clip is RULEID IN (1, 2).
^ Precomputed doha-zones-school-access is for QA after you build.
^ Walk the room on Add Data paths. Do not start from a finished .aprx.

---

## Before ANN · 911 overload (US vignette)

Dispatch maps 911 call points and asks: is demand concentrated in a few neighbourhoods with above-average load?

If yes, some areas generate repeated overload while others stay quiet.

One summary number answers that before anyone draws a hotspot map.

^ Teaching vignette — ops framing for ANN. Not a Qatar result; no invented US counts.
^ Bridge: same question for Doha schools — closer together than random would produce?
^ One number summarises the whole point set. It does not show where the clusters sit.

---

## ANN ratio · what the ranges mean

- **Under 1** → closer than random → clustered
- **Near 1** → hard to tell from random
- **Over 1** → more spaced out than random → dispersed

^ Say the three bands once. No formula. Observed vs expected mean distance is the heart of the test.
^ Click-path stays on the Exercise page.

---

![left fit](day-04/doha-public-schools-ann.png)

## Doha public schools · ANN

Public run: about **0.71** → clustered.

Compare public and private — they need not match.

^ Point at the Clustered box and the left tail of the curve.
^ z-score far left and p-value near zero mean the clustering is unlikely under random placement.
^ Students record Observed, Expected, and Ratio for public and private.

---

## Before Kernel Density · crime hotspots (US vignette)

Police map reported incidents and ask where above-average crime piles up inside a search radius.

Hot cells guide where patrols look first. Cool cells mark quieter ground.

The surface shows concentration. It does **not** measure how far a home sits from a station.

^ Teaching vignette — hotspot map as the ops question. Not a published study claim; no invented US counts.
^ Ties to Day 1’s “nearby places resemble each other” idea without a formula.
^ Bridge: Doha schools at 1,000 m — where do schools pile up?

---

## Kernel Density · what the surface means

- **Hotter cells** → more points nearby within the search radius
- **Cooler cells** → fewer
- Search radius for today’s schools run: **1,000 m**

^ Not a single ratio like ANN. Students read the colour surface, not a threshold table.
^ Needs Spatial Analyst. If a machine lacks it, skip and continue.

---

![right fit](day-04/public-private-schools-doha.jpg)

## Doha schools · where they pile up

ANN gave one summary. Kernel Density shows where.

Density of schools is **not** access from residential land.

^ Run public, private, and combined so students can see different hotspots.
^ No shipped KD raster in the pack — students build it when Spatial Analyst is available.

---

## Before Ripley’s K · outbreak scale (US vignette)

Public health maps case points and asks: does above-average outbreak intensity hold only within a few blocks, or across the whole city?

One nearest-neighbour summary cannot say that.

A curve over many distances can — and that is the policy “so what.”

^ Teaching vignette — multi-distance outbreak question. Not a published study claim; no invented case counts.
^ New question is scale: short-range hotspots vs city-wide pattern.
^ Bridge: do Doha schools stay clustered across many distances?

---

## Ripley’s K · what the ranges mean

- **Above the envelope** → clustered at that distance
- **Near the expected line** → hard to tell from random
- **Below the envelope** → more spaced out at that distance

^ Students skim the chart. They do not recite the formula.
^ Policy use: report at which distances the pattern is clustered vs random.

---

![left fit](day-04/doha-public-schools-ripley-k.png)

## Doha public schools · Ripley’s K

ANN is one summary. Ripley’s K is a curve over distance.

Use the dissolved study-area boundary for the run.

^ Use the dissolved doha-study-area as the study-area feature class.
^ If the figure also shows a heatmap, point at the K chart for this beat.

---

## Lab B and C — your turn

1. ANN on public and private schools
2. Kernel Density at 1,000 m (Spatial Analyst)
3. Ripley’s K with the study-area boundary
4. Spatial Join school counts to 2019 population zones; calculate LQ fields

^ LQ denominators use 76, 65, and 141 over 977,009 — published pack totals only.
^ If Spatial Analyst is missing, skip Kernel Density and continue.

---

## Before LQ · disease rates by US county (vignette)

Public health asks which counties show above-average disease incidence relative to their population share.

A county can look “full of cases” on a count map and still sit near the national average once you account for how many people live there.

Above-average relative rate is the claim — not travel distance.

^ Teaching vignette — LQ as relative rate vs a reference average. No invented county LQ figures.
^ Bridge: schools per person in a Doha zone vs the city average used here.

---

## Location Quotient · what the ranges mean

- **LQ > 1** → relatively more than the reference average
- **LQ = 1** → about the same as that average
- **LQ < 1** → relatively fewer. Raw counts mislead when populations differ

^ Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population.
^ Say the three bands once. Formula stays on the Exercise page.

---

![right fit](day-04/public-private-schools-doha.jpg)

## Same idea for Doha schools

Schools per person in a zone vs the Doha-wide average used here.

A high-LQ zone can still sit far from residential pockets — Near answers that next.

^ No invented zone LQ choropleth on the slide. Students symbolize All_LQ from their join.
^ LQ is relative supply, not travel distance.

---

## Near writes NEAR_DIST

Feature To Point first: one point per residential polygon.

Near writes the straight-line distance from each residential point to the nearest of the **141** schools.

Units are metres on QND95. Road distance and walking time are separate.

^ 400 m is an analytical threshold in this case, not a national standard.
^ NEAR_DIST on the points is the access measure you average by zone next.

---

![left fit](day-04/mean-nearest-school-distance-doha.jpg)

## Mean NEAR_DIST by zone

Average the point distances inside each zone.

Darker zones sit farther, on average, from the nearest mapped school.

Join_Count is the sample size. A high mean on 1 point is thinner evidence than the same mean on thousands.

^ This is the access map students rebuild in Lab D.
^ Flag Zone 57 (Join_Count 1) vs Zone 50 (Join_Count 3,320) before the Res_Share filter.
^ Legend title on the export: "Mean distance to nearest school (m)".
^ Read ZONE_NO in the table before you name a dark polygon.

---

## Lab D and E — your turn

1. Feature To Point on residential land use
2. Near to 141 schools; Spatial Join mean NEAR_DIST by zone
3. Optional Near checks: schools to residential (400 m); schools to petrol (75 m)

^ This is the rebuild students own. Compare to doha-zones-school-access if time allows.
^ Optional petrol Near: students select NEAR_DIST <= 75 and read the count from their table.

---

## Read the numbers from your table

After Near, open the residential points table. Mean, min, median, and max of NEAR_DIST are yours to compute.

Select NEAR_DIST <= 400 and report the share within vs beyond.

Do not invent a city mean on the slide.

^ 400 m is a discussion threshold, not a national standard.
^ Students quote what their attribute table and selection count show.

---

## Two averages · Join_Count · Zone 58

**Point mean** averages every residential point. **Mean of zone means** lets each zone enter once.

Spot-check Zones **50**, **57**, and **58**. Read NEAR_DIST and Join_Count before you interpret a dark polygon.

Zone 58: null, not zero — no residential points to measure.

^ Those two averages answer different questions. Do not swap them.
^ Colouring zones uses mean per zone, not the national point mean.
^ A mean from 1 point is a weak comparison with a mean from thousands.
^ Zero metres would mean a point at a school. That is a different result.

---

## What this measure is not

- Road distance or walking distance
- School capacity or seats
- Households (35,221 points approximate residential land use)

^ The distance in this case is the straight line to the nearest of 141 schools.
^ Say the limits out loud before the keep-rule slide.

---

## Res_Share > 0.30

Not a classic spatial statistic. A keep rule for the access map.

Keep a zone only when residential land-use area is more than **30%** of the selected land-use class areas in that zone.

A tiny housing pocket must not keep an otherwise non-residential zone on the map.

^ Res_Share = RULEID 1–2 area / sum of selected land-use class areas in the zone.
^ Denominator is those class areas only — not the whole zone polygon. Empty space outside land-use polygons is out.
^ Join_Count > 0 is too weak: one residential point still keeps the zone.
^ Pack check: 33 of 57 zones keep at Res_Share > 0.30. Zone 57 drops; Zone 50 stays.
^ Do not invent industrial or commercial RULEID labels — only 1 and 2 are residential here.

---

## Lab F — your turn

1. Symbolize mean NEAR_DIST on the zone-access layer you built
2. Definition Query: Res_Share > 0.30
3. Write three bullets: pattern, limit, and why the share filter (and thin samples) matter

^ Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map.
^ Deliverable is one map and three bullets.

---

![inline fill](day-04/public-private-schools-doha.jpg)![inline fill](day-04/mean-nearest-school-distance-doha.jpg)

## Schools · mean distance

Which map is which?

Left: schools (red public, blue private). Right: mean nearest-school distance by zone.

^ Ask which dark zones have large vs tiny Join_Count — they answer from the table.
