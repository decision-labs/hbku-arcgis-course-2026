# Course outline: ArcGIS Pro for public policy (draft)

**Client:** Hamad Bin Khalifa University, College of Public Policy  
**Instructor:** Shoaib Burq, Decision Labs  
**Course design / materials:** Reshma K N (with Shoaib review)  
**Length:** 5 days, about 6 contact hours per day  
**Target week:** week of 6 December 2026 (confirm exact dates and daily hours)  
**Software:** ArcGIS Pro [version TBD]  
**Status:** Internal draft for HBKU refinement. Not yet sent.

---

## Learning outcomes (whole week)

By the end of the week, participants can:

1. Open an ArcGIS Pro project, work in a defined coordinate system, and build a clear thematic map from Qatar zone geography.
2. Join census-style tables to spatial layers, choose counts vs rates deliberately, and document sources on the layout.
3. Use selection, buffers, and overlay to answer a bounded policy question.
4. Export a print-ready layout and state three policy implications in plain language.

**Out of scope unless HBKU asks:** Python automation, ModelBuilder workflows, Enterprise publishing, deep spatial statistics, Image Analyst pipelines.

---

## Prerequisites

- Laptop or lab workstation with ArcGIS Pro installed and licensed (HBKU provides).
- Comfort with folders, spreadsheets, and saving files. No prior GIS required.
- Optional: Excel or Stata experience helps on join and table days.

---

## Software and data (placeholders)

| Item | Value |
|------|--------|
| ArcGIS Pro version | TBD with HBKU lab |
| Required extensions | TBD (Spatial Analyst only if day 4 density / hot spot runs) |
| Primary CRS | Document per layer; Qatar census layers often QND95 |
| Core geography | One official zone set for the whole week (e.g. Census 2020 zones) |
| Data pack | File geodatabase + CSV backups; USB copy if campus blocks REST |

**Primary sources (verify on HBKU network):**

- Qatar Atlas (National Planning Council): Census 2020 themes  
- GIS Qatar hosted services: census blocks / population, municipalities, schools, metro, land use as needed  
- Al Mustakshif: area reports and chart exports for joins  

---

## Policy spine

**Working use case:** Spatial inequality and demographic change.

**Policy question:** Where did population, housing pressure, and labor-force composition change most across census zones, and what might that mean for social policy and service planning?

**Day 5 option:** Short access exercise (schools and metro) for groups that want a walkability / service-gap story.

---

## Daily rhythm (adjust with breaks)

| Block | Length | Role |
|-------|--------|------|
| Concepts | ~45 min | Slides: one idea cluster |
| Demo | ~15 min | Instructor shows the day’s workflow once |
| Lab | ~3.5 h | Guided steps; instructor + floor support |
| Troubleshooting | ~45 min | Shared fixes; common errors |
| Policy takeaway | ~30 min | What the map means for a memo or briefing |

Day 5 shortens lab time so groups can present.

---

## Day 1: Maps that answer a question

**Theme:** GIS basics through the policy question.

**Objectives**

- Explain vector vs raster and why zone polygons fit census analysis.
- Set project structure and CRS awareness (including QND95 vs WGS84).
- Produce a first thematic map of population by zone (counts or density).

**Rough timing**

| Time | Activity |
|------|----------|
| 0:00-0:45 | What is GIS; Pro project anatomy; metadata and CRS |
| 0:45-1:00 | Demo: open base layers, symbolize one field |
| 1:00-4:30 | Lab: frame the policy question; first zone map |
| 4:30-5:15 | Troubleshooting |
| 5:15-5:45 | Debrief: what a policy reader needs on day one |

**Milestone:** Framed question + one thematic map with title, legend, and source note.

---

## Day 2: Data wrangling for policy

**Theme:** Tables, joins, and clean fields.

**Objectives**

- Import CSV / Excel into a geodatabase-aware workflow.
- Perform 1:1 joins on zone keys; spot nulls and key mismatches.
- Map one joined indicator with correct labels and units.

**Rough timing**

| Time | Activity |
|------|----------|
| 0:00-0:45 | Geodatabase basics; field types; join types |
| 0:45-1:00 | Demo: join table to zones, inspect join count |
| 1:00-4:30 | Lab: attach Census 2020 table; fix keys; map one indicator |
| 4:30-5:15 | Troubleshooting (join failures, wrong key fields) |
| 5:15-5:45 | Debrief: why bad joins become bad policy claims |

**Milestone:** Zones joined to a census table; one clean indicator map.

---

## Day 3: Honest maps (counts vs rates)

**Theme:** Normalization, classification, and layouts.

**Objectives**

- Choose rates over counts when comparing zones of different size or population.
- Apply classification methods deliberately and read the legend as a claim.
- Build a layout with chart, source citation, and print-ready export.

**Rough timing**

| Time | Activity |
|------|----------|
| 0:00-0:45 | Normalization; classification; chart from table |
| 0:45-1:00 | Demo: rate map vs raw count side by side |
| 1:00-4:30 | Lab: map a rate (e.g. share aged 15+, labor participation, housing occupancy) |
| 4:30-5:15 | Troubleshooting |
| 5:15-5:45 | Debrief: what would you put in a one-page memo |

**Milestone:** Rate map with legend, source note, and layout export.

---

## Day 4: Spatial relationships

**Theme:** Selection, buffer, clip, overlay.

**Objectives**

- Select by attribute and by location to isolate a policy-relevant subset.
- Buffer and overlay layers to combine growth, housing, or land use.
- Optional (class level allowing): simple density or hot-spot surface.

**Rough timing**

| Time | Activity |
|------|----------|
| 0:00-0:45 | Spatial selection; buffer; overlay concepts |
| 0:45-1:00 | Demo: zones with high growth AND high occupancy (example) |
| 1:00-4:30 | Lab: substantive multi-layer question |
| 4:30-5:15 | Troubleshooting |
| 5:15-5:45 | Debrief: limits of the analysis (data year, scale, missing layers) |

**Milestone:** Map answering a multi-condition spatial question.

---

## Day 5: Deliverable for decision-makers

**Theme:** Communicate and close.

**Objectives**

- Produce a group layout (PDF) suitable for a short briefing.
- Write three policy bullets tied to the map.
- Optional advanced track: school / metro access buffers on population zones.
- Run a short reproducibility checklist (relative paths, layer names, citations).

**Rough timing**

| Time | Activity |
|------|----------|
| 0:00-0:30 | Briefing layouts; StoryMap optional; checklist |
| 0:30-0:45 | Demo: export and citation block |
| 0:45-3:30 | Capstone lab (groups) |
| 3:30-5:15 | Mini-presentations |
| 5:15-5:45 | Close: what to practice next; data ethics and citation |

**Milestone:** One layout + three policy bullets per group. Optional access layer for advanced groups.

---

## Policy / GIS readings

Optional papers that show the same tools answering real policy questions. Index, access status, and GIS workflow notes: [`readings/README.md`](readings/README.md).

| Day | Reading to pull into concepts / debrief |
|-----|----------------------------------------|
| 1 | OECD 2012 compact-city indicators (density, proximity, access) |
| 3 | Hashem 2015 Greater Doha parks (rates; paywalled abstract for now); Owens 2010 on zone vs buffer density |
| 4 | Roslan 2025 walkability buffers; Ngolanye 2024 segregation clusters (stretch); Banick & Kawasoe 2019 travel-time access (instructor demo) |
| 5 | Roslan or Hashem for optional facility / park access story |

Do not assign full PDFs unless you pick pages. Each folder has a one-page `gis-workflow.md`.

---

## Cross-cutting habits

- Save projects relative to the data pack.
- Name layers so a stranger can read the TOC.
- Cite every layout: “Source: Qatar Census 2020 via [Atlas / GIS Qatar / …].”
- Export at print resolution.

---

## Assessment (lightweight)

No exam. Daily milestone maps. Day 5 group presentation is the close of the week. Instructor feedback is formative.

---

## Open items before sending to HBKU

- Exact dates, daily start/end, room and license confirmation.
- Participant count and program mix.
- Confirmed ArcGIS Pro version and whether Spatial Analyst is available.
- Whether Arabic labels or mandated health / urban topics are required.
