# Day 4 concepts

Read this before class. It explains the ideas behind mean nearest-school distance in Doha Municipality. Software steps live in the workbook and on the course site.

---

## The question

Today we ask whether **residential locations in some Doha zones sit farther from the nearest mapped school than in others**, using straight-line distance on the map.

**Hypothesis (plain language):** residential areas in **some** Doha zones are **farther** from the nearest mapped school than in others.

**Null idea (H0):** mean nearest-school distance is effectively **similar** across zones, once you account for how schools are scattered. There is no clear geographic pattern of “far” versus “near” zones.

**Alternative idea (H1):** at least some zones show **systematically higher** mean distance to the nearest of the mapped schools.

This case is **descriptive**. The maps and tables show patterns. They do not run a formal statistical test of H0 versus H1. Students should still state what the hypothesis claims and what the zone means support or weaken.

---

## What is on the map

The study area is **Doha Municipality**: **57** zones.

Schools are points from **Qatar GISnet** (GIS Center, Ministry of Municipality):

- **65** public schools
- **76** private schools
- **141** combined (public plus private)

Residential locations appear as **35,221 points**. Each point represents a **residential land-use polygon** converted to a representative point. The points **approximate** where residential development sits. They are **not** households, school enrolment, or demand counts.

Distances use the **Qatar National Grid (QND95)**. In this grid, planar distance is measured in **metres**.

Source: Qatar GISnet, GIS Center, Ministry of Municipality. Residential land use: Ministry of Municipality.

---

## Nearest-school distance

For each residential point, measure **straight-line** distance to the **closest** of the 141 school points. That is **nearest-neighbour distance** in space, not walking distance, driving distance, or travel time.

The case stores:

- On **points**: one distance per residential point (among 35,221).
- On **zones**: **mean** distance across all residential points falling in that zone (`NEAR_DIST`), plus **Join_Count** (how many points contributed).

**Null distance is not zero.** Zone **58** has **no** residential points, so `NEAR_DIST` is **empty (null)**. Zero metres would mean a point sits on top of a school. That is a different statement.

---

## Point-level summary

Across **35,221** residential points, nearest-school distance (straight line, metres):

| Statistic | Value |
|-----------|-------|
| Mean | **545.30 m** |
| Minimum | 1.47 m |
| Median | 412.66 m |
| Maximum | 10,941.88 m |

The median (**412.66 m**) sits just above the case’s **400 m** analytical threshold.

**Within 400 m** of the nearest school: **16,913** points (**48.02%**).

**Beyond 400 m**: **18,308** points (**51.98%**).

Slightly **more than half** of the residential points lie beyond 400 m under this rule. The 400 m line is a **case threshold** for discussion. The deck does not present it as a national planning standard.

Road distance, walking routes, seats, and capacity are **out of scope** for the headline numbers.

---

## Zone-level means: a different average

Colouring zones uses **mean** distance per zone, not the national point mean above.

Across the **57** zones:

| Statistic | Value |
|-----------|-------|
| Minimum zone mean | **234.93 m** |
| Maximum zone mean | **10,941.88 m** |
| Median of zone means | **428.88 m** |
| Mean of zone means | **858.36 m** |

**545.30 m** is the mean of **all points**. **858.36 m** is the mean of **57 zone means** (each zone weights once). Those two headers answer different questions. Do not swap them.

The thematic map classes zone means from about **234.93 m** up to **10,941.88 m** in five bands. The darkest band spans **4,243.16 m** to **10,941.88 m**.

---

## Uneven access and weak comparisons

The hypothesis is about **variation across zones**. The zone map shows that some polygons draw darker (higher mean distance) while others stay lighter.

**Read the table before naming a zone on the map.** Zone numbers are not always printed on the export.

Illustrative zones from the case (mean `NEAR_DIST`, point count):

| Zone | Mean distance | Residential points |
|------|---------------|----------------------|
| **50** | 1,522.53 m | **3,320** |
| **28** | 1,355.22 m | 58 |
| **61** | 1,292.51 m | 48 |
| **49** | 4,243.15 m | 4 |
| **57** | 10,941.88 m | **1** |

Zone **50** combines a **high mean** with a **large** point sample. It is the credible example of a farther zone in policy discussion.

Zone **57**’s extreme mean comes from **one** residential point. It is a **warning label**, not a fair peer to zone 50. Means from tiny samples stretch when one point sits far from every school.

That pattern **supports H1 visually** (distance is not uniform) but demands **careful wording**: uneven access is real on the map, yet not every dark polygon carries equal evidential weight.

---

## Public versus private schools on the map

Nearest distance uses **all 141** schools together. The case does not ask which sector is closer on average. The red/blue school map gives **context** (where supply sits). The distance map gives **residential proximity** under a single nearest-school rule.

A zone can sit near many schools on one side and still show a high mean if its residential points cluster away from them. **Supply on the map** and **mean residential distance** are related but not identical.

---

## Limits to say out loud

- **141 mapped schools** may not list every institution families use.
- Straight-line metres ignore roads, crossings, traffic, and school quality.
- Residential points are land-use proxies, not children or seats needed.
- Zone means hide spread **within** the zone; two zones with the same mean can differ internally.
- Do not cite census population totals for this case unless you add a separate data source.

Honest maps state the distance definition on the page.

---

## Three findings an academic could say

1. For **35,221** residential proxy points in Doha, straight-line nearest-school distance averages **545.30 m** (median **412.66 m**), with only **48.02%** of points within the case’s **400 m** threshold and **51.98%** beyond it, so map-based proximity is **not** universal even in a municipality with **141** mapped schools.

2. **Mean distance by zone** ranges from **234.93 m** to **10,941.88 m**, supporting the claim that some zones are farther from the nearest mapped school than others, but **Join_Count** must guide interpretation (zone **57**’s maximum mean rests on **one** point versus **3,320** in zone **50**).

3. Under a straight-line, supply-agnostic nearest-school rule on QND95, the evidence is **descriptive spatial inequality in mean access**, not a tested rejection of a formal null; policy statements should separate **pattern** from **proof** and from **unmeasured** walkability or capacity.

---

*Slides: `slides/day-04.md`. Slide-by-slide script: `slides/day-04-narrative.md`. Source line for layouts: Qatar GISnet, GIS Center, Ministry of Municipality; residential land use, Ministry of Municipality.*