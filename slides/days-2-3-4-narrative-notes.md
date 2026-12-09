# Days 2–4 narrative notes

One read-aloud / skim doc for teaching. Concepts and light speaker flow. No toolbox steps.

Source lines: Day 2 — Qatar Census 2020 / Qatar Atlas. Day 3 — Qatar Census 2020, National Planning Council. Day 4 — Qatar GISnet, GIS Center, Ministry of Municipality; residential land use, Ministry of Municipality.

---

## Day 2 — Join sector data to zones

### The question

Attach **economically active people by sector** (Census 2020) to **91 zone polygons**, then map one indicator that fits a clear claim.

The policy angle is sector **composition** across space, not only where the largest labour pools sit.

**Hypothesis:** private-sector employment **dominates** in some zones. Dominance is a **share** question. The headline map uses the private sector's share in percent (`Prvt_Pct`), not the raw count alone.

**You say:** Today's deliverable is one clean map of `Prvt_Pct` and three plain sentences. Final map is the share map because the claim is dominance.

### The spatial idea

Economic data start as **table rows** (one per zone) and **columns** (counts by sector). Zone boundaries are **polygons** with identity field `ZONE_NO`.

An **attribute join** copies sector columns onto the matching polygon so you can colour the map. Match `ZONE_NO` on both sides. Same year, same zone system (2020). After the join you should still have **91** polygons.

**Do not** join on municipality names. Names spell and merge differently. The zone number is the stable key.

A **spatial join** matches by location (which zone contains a point). Day 2 uses attribute join only. You name spatial join now so Day 4 feels familiar.

### Size versus composition

| Idea | Field | Map reads as |
|------|-------|----------------|
| **Size** | `Total_Econ` | Where the largest pools of economically active people are (count) |
| **Composition** | `Prvt_Pct` | Private sector's share of that pool in each zone (percent) |

A zone can be small in `Total_Econ` but high in `Prvt_Pct`, or the reverse. Map `Total_Econ` first for orientation (Doha and nearby zones often stand out on size). The hypothesis map is **`Prvt_Pct`**. Always read the legend: count versus percent.

`Prvt_Pct` is private divided by `Total_Econ`, times 100. Sector counts describe **economically active** people, not everyone living in the zone. Tiny `Total_Econ` makes percents volatile.

**Spot-checks from the table** (do not invent from the map alone):

- Zone **57**: `Prvt_Pct` about **99.3%**
- Zone **21**: government-establishment share about **71%**
- Zone **61**: household share **100%** on the case slide

### Limits (say out loud)

One map field supports one main sentence. The join is only as good as `ZONE_NO` and 2020 geography. Optional scatter of zone population versus `Total_Econ` is **association only**, not causal proof about labour policy.

### Three findings

1. After linking 2020 sector counts to **91** zones on `ZONE_NO`, **the private sector's share** varies sharply (e.g. about **99.3%** in zone 57), while **Total_Econ** shows a different pattern of labour-pool **size**. Size and composition maps must be read separately.

2. The hypothesis that **private employment dominates in some zones** is testable on a **composition** map, not total counts alone. Modest `Total_Econ` zones can still show high `Prvt_Pct`.

3. Zone population versus economically active totals, if plotted, describe association only. They do not by themselves justify causal claims about sector structure.

---

## Day 3 — Healthcare access and buffers

### The question

Where do people live relative to **42 mapped** public healthcare sites ( **27** PHCC health centres, **15** HMC)? That list may not include every clinic in Qatar.

Two parts for policy:

- Which census **blocks** sit outside a simple distance rule from those facilities?
- Of national block-based population, how much is **inside** the rule and how much **outside**?

**You say:** Red points are HMC, blue are PHCC. They cluster around Doha. The percentages on the next slides use a straight-line five-kilometre rule. Say that every time you quote **79%** or **21%**.

### The spatial idea

Facilities are **points**. People live across **areas**. Census blocks are small polygons with Census 2020 population. Access totals come from **block-level** population, summed nationally.

**Five-kilometre buffers** around each facility are circles of **5,000 metres**, **straight line** on the map (Euclidean). Not driving distance. Not travel time. Not beds or capacity. Easy to state: "within five kilometres of a mapped facility as the crow flies."

Overlapping buffers merge. Inside **at least one** circle counts as inside. Outside every circle counts as outside.

**Area-weighting:** if a block is cut by a buffer edge, population splits in proportion to area inside versus outside. Without that, blocks on the line would flip entirely in or out and totals would jump. People follow where they live within the block, not the block centre alone.

### Key numbers

Total population in this block-based estimate: **2,846,118** (Census 2020).

| Group | People | Share |
|-------|--------|-------|
| Within 5 km (mapped facilities) | **2,254,665** | **79.2%** |
| Outside 5 km | **591,453** | **20.8%** |

Roughly four in five in this tally live inside the combined buffers. Roughly one in five outside. Outside blocks often sit toward peninsula edges, away from the dense facility cluster.

**Facility clustering (points only):** nearest-neighbour **ratio 0.86** (below 1.0 suggests clustering). **z = −1.74**, **p = 0.082**. At the usual 5% bar, **not statistically significant**. The map may look clustered near Doha. The formal test does not clear the line. This is about **where facilities sit**, not whether people are underserved.

**Density versus distance:** **R² ≈ 0.05** (0.0525 in materials) for population density versus straight-line distance to nearest mapped facility. **Weak.** Do not claim proximity "drives" settlement from this alone.

### Optional stretch

**Isochrones** are areas reachable within a set **drive time** on the road network. They can sketch lived travel better than a circle. Optional **multi-ring** drive polygons (5 / 10 / 15 / 30 / 60 minutes) may be offered for comparison. They still omit capacity and queues. Use as a **follow-up check**, not a replacement for stating that headline shares use straight-line 5 km.

### Limits (say out loud)

Facility layer is incomplete. Straight-line 5 km is planning shorthand, not lived access. Buffers do not measure quality or which site fits which need. Honest layouts name source, legend, and that distance is straight-line.

### Three findings

1. Under straight-line five kilometres around **42** mapped PHCC and HMC sites, about **79%** of block-based Census 2020 population is inside combined buffers and about **21%** outside (**591,453** people outside).

2. Facility locations show **suggestive** clustering (ratio **0.86**) but **p = 0.082** does not meet the usual 5% significance bar. Do not over-interpret visual concentration as a formal statistical result.

3. **Population density** and distance to nearest mapped facility are **only weakly associated** (**R² ≈ 0.05**). This case does not support a strong claim that people settle mainly by proximity to these mapped sites.

---

## Day 4 — Nearest-school distance in Doha

### The question

Do **residential locations in some Doha zones sit farther** from the nearest mapped school than in others, using straight-line distance?

**Hypothesis:** some zones show **systematically higher** mean distance to the nearest of the mapped schools.

**Null idea (H0):** mean distance is effectively **similar** across zones once schools are scattered as they are.

This case is **descriptive**. Maps and tables show patterns. They do **not** formally test H0 versus H1. Students still state what the hypothesis claims and what zone means support or weaken.

**You say:** Study area is **Doha Municipality**, **57** zones. **141** schools (**65** public, **76** private). **35,221** residential points approximate land-use polygons. They are **not** households. Distance is straight line on **QND95**, in **metres**.

### The spatial idea

For each residential point, measure straight-line distance to the **closest** of **141** school points. Nearest-neighbour distance in space.

On **points:** one distance each (among **35,221**).

On **zones:** **mean** distance across points in the zone (`NEAR_DIST`), plus count of points (`Join_Count`).

Colouring zones uses **mean per zone**, not the national point mean. **545.30 m** is mean of all points. **858.36 m** is mean of **57** zone means (each zone weights once). Do not swap those headers.

**Null is not zero.** Zone **58** has **no** residential points, so `NEAR_DIST` is **empty**. Zero metres would mean a point on top of a school.

Nearest distance uses **all 141** schools together. Red/blue school map is **supply context**. Distance map is **residential proximity** under one nearest-school rule.

### Key numbers

**Point-level** (35,221 residential points):

| Statistic | Value |
|-----------|-------|
| Mean | **545.30 m** |
| Median | **412.66 m** |
| Minimum | 1.47 m |
| Maximum | 10,941.88 m |

Within **400 m** (case threshold, not claimed as national standard): **16,913** points (**48.02%**). Beyond 400 m: **18,308** (**51.98%**). Slightly more than half beyond 400 m under this rule.

**Zone-level means** (57 zones): minimum **234.93 m**, maximum **10,941.88 m**, median of zone means **428.88 m**, mean of zone means **858.36 m**. Darkest map class runs about **4,243.16 m** to **10,941.88 m**.

**Read the table before naming zones on the map.**

| Zone | Mean distance | Points |
|------|---------------|--------|
| **50** | 1,522.53 m | **3,320** |
| **28** | 1,355.22 m | 58 |
| **61** | 1,292.51 m | 48 |
| **49** | 4,243.15 m | 4 |
| **57** | 10,941.88 m | **1** |

Zone **50** combines high mean with large sample. Credible "farther zone" example.

Zone **57**'s extreme mean rests on **one** point. Warning label, not a peer to zone 50. Means from tiny samples stretch when one point sits far from every school.

### Limits (say out loud)

**141** mapped schools may not list every institution families use. Straight-line metres ignore roads, crossings, traffic, school quality. Residential points are land-use proxies, not children or seats. Zone means hide spread **within** the zone. Road distance, walking routes, capacity, households are **out of scope** for headline numbers.

### Three findings

1. For **35,221** residential proxy points in Doha, straight-line nearest-school distance averages **545.30 m** (median **412.66 m**). Only **48.02%** within **400 m**; **51.98%** beyond. Proximity is **not** universal even with **141** mapped schools.

2. **Mean distance by zone** ranges **234.93 m** to **10,941.88 m**, supporting uneven proximity across zones. **`Join_Count` must guide interpretation** (zone **57** max on **one** point versus **3,320** in zone **50**).

3. Evidence is **descriptive spatial inequality in mean access**, not a tested rejection of a formal null. Policy language should separate **pattern** from **proof** and from unmeasured walkability or capacity.

---

*Distilled from `day-02-concepts.md`, `day-03-concepts.md`, `day-04-concepts.md`, and day narrative slides. Toolbox steps: course workbook and site.*