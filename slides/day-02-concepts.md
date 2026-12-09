# Day 2 concepts

Read this before class. It explains the ideas behind joining economic-sector counts to zones and mapping size versus composition. Software steps live in the workbook and on the course site.

---

## The question

Today we attach **economically active people by sector** (Census 2020) to **Qatar zone polygons**, then map one indicator that fits a clear claim.

The policy angle is sector **composition** across space, not only where the largest labour pools sit.

**Hypothesis:** private-sector employment **dominates** in some zones. Dominance is a **share** question. The headline map uses the private sector's share in percent (`Prvt_Pct`), not the raw count alone.

Source: Qatar Census 2020 / Qatar Atlas.

---

## Tables, polygons, and why a join matters

The economic data start as **rows** (one per zone) and **columns** (counts by sector).

Zone boundaries are **polygons**. Each polygon has an identity field, `ZONE_NO`.

A successful join copies the sector columns onto the matching zone polygon so you can **colour the map** by any joined number. Until that link exists, the table and the map do not speak to each other.

This case uses **91 zones** for 2020. After the join you should still have **91 polygons**. Extra or missing zones usually mean a key mistake.

---

## Attribute join: match by key

An **attribute join** matches records that share the same **key** value.

Here: `ZONE_NO` on the economic table matches `ZONE_NO` on the zone layer. Same number on both sides. Same census year and same zone system (2020).

**Do not** match on municipality names in English or Arabic. Names spell differently, merge differently, and break silently. The zone number is the stable key.

Conceptually:

| Side A | Side B | Rule |
|--------|--------|------|
| Zone polygon | Economic row | Equal `ZONE_NO` |

One row per zone in the economic table matters. Duplicate keys create duplicate polygons or ambiguous values.

---

## Spatial join: match by location (preview)

A **spatial join** matches features by **where they sit on the map**, for example which zone **contains** a point. No shared ID is required.

Day 2 uses an attribute join only. Spatial join returns on Day 4 when distance is built from residential points and schools. Naming both ideas early avoids mixing them up later.

---

## Sector counts in plain language

Each zone carries counts of **economically active** people in major sectors, including among others:

- `Private`
- `Government` and government-establishment (`GovEst`)
- `Mixed`, diplomatic, non-profit, and household employment

`Total_Econ` is the **total economically active people in the zone** (the size of the labour pool on the map).

Individual sector fields such as `Private` are still **counts**. They answer “how many,” not “what share.”

---

## Size versus composition

| Idea | Field | Unit | Map reads as |
|------|-------|------|----------------|
| **Size** | `Total_Econ` | People (count) | Where the largest pools of economically active people are |
| **Composition** | `Prvt_Pct` | Percent | Private sector’s share of that pool in each zone |

A zone can be **small** in `Total_Econ` but **high** in `Prvt_Pct`, or the reverse. That is why dominance is stated on a **percent map**.

`Prvt_Pct` is private count divided by `Total_Econ`, times 100. If `Total_Econ` is zero, the share is undefined (leave it empty, do not force zero).

**Spot-checks from the case materials** (read the table, do not eyeball the map):

- Zone **57**: `Prvt_Pct` about **99.3%**
- Zone **21**: government-establishment share (`GovEst_Pct`) about **71%**
- Zone **61**: household share (`Hsehld_Pct`) **100%** on the case slide

---

## Read the count map, then the share map

**Total_Econ** darkens zones with more economically active people. Doha and nearby zones typically stand out on **size**. That map orients the viewer. It does not test the dominance hypothesis by itself.

**Prvt_Pct** darkens zones where private employment is a **larger slice** of the zone’s economically active total. That is the map aligned with today’s claim.

Always pair interpretation with **units**: count legend versus percent legend.

---

## Aggregating population for a second view (optional)

The start pack does not ship zone **total population** (`Tot_Pop`). For an optional chart, you **sum** Census block population into each zone using the block field `ZONENO2020` matched to `ZONE_NO`, then compare `Tot_Pop` to `Total_Econ` zone by zone.

A scatter with a linear trend line is a **first look** at whether larger populations align with larger economically active totals. It does **not** prove that population “causes” employment size or that either drives sector mix. Correlation on a map is not policy causation.

---

## Limits to say out loud

- Sector counts describe **economically active** people, not everyone living in the zone.
- Shares depend on `Total_Econ` as denominator; tiny denominators make percents volatile.
- The join is only as good as `ZONE_NO` and the 2020 zone geography.
- One map field supports one main sentence; use the count map and share map for different sentences.

Honest output names the field, the year, and the source line.

---

## Three findings an academic could say

1. After linking 2020 economic-sector counts to **91** census zones on `ZONE_NO`, **private-sector share** (`Prvt_Pct`) varies sharply by zone (for example about **99.3%** in zone 57), while **Total_Econ** highlights a different spatial pattern of **labour-pool size**, so size and composition maps must be read separately.

2. The day’s hypothesis that **private employment dominates in some zones** is testable on a **composition** map, not on total counts alone; zones with modest `Total_Econ` can still show high `Prvt_Pct`.

3. Optional zone-level plots of **total population versus economically active total** describe **association only**; they do not by themselves identify drivers of sector structure or justify causal claims about labour policy.

---

*Slides: `slides/day-02.md`. Slide-by-slide script: `slides/day-02-narrative.md`. Source line for layouts: Qatar Census 2020 / Qatar Atlas.*