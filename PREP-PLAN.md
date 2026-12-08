# Workshop prep: three short days

**Course:** ArcGIS Pro for public policy, HBKU College of Public Policy  
**Instructor:** Shoaib / Decision Labs  
**Source pack:** `_hbku-public-policy-arcgis-intro-course-20261206T163742Z-1-001.zip` (downloaded 6 Dec 2026)  
**ArcGIS:** Windows VM, not this laptop. Screenshots happen there.

Contact time is **11.5 hours**, not the five-day outline in `COURSE-OUTLINE.md`.

| Day | Clock | Hours | Students leave with |
|-----|--------|------:|---------------------|
| Tue | 11:00–14:30 | 3.5 | GIS and ArcGIS Pro fundamentals, plus one population map |
| Wed | 10:00–14:00 | 4 | One rate map (jobs), source line on the layout |
| Thu | 10:00–14:00 | 4 | One proximity claim and three policy bullets |

**Question for the room:** Where do people and jobs concentrate in Qatar, and who sits outside a simple 5 km healthcare buffer?

## Shape of the work

One case carries the week. The other two packs are the answer key and a Thursday overlay, not extra courses.

```mermaid
flowchart LR
  subgraph pack ["What Reshma shipped"]
    D2["Day-02<br/>population and jobs"]
    D3["Day-03<br/>schools in Doha"]
    D4["Day-04<br/>healthcare 5 km"]
    OLD["Day-02_Old"]
  end

  subgraph week ["What you teach"]
    TUE["Tue 3.5h<br/>intro, then one population map"]
    WED["Wed 4h<br/>counts vs shares"]
    THU["Thu 4h<br/>who is outside 5 km"]
  end

  D2 --> TUE
  D2 --> WED
  D4 --> THU
  D3 -.->|"10 min honesty note<br/>only if Thursday is calm"| THU
  OLD -.->|"leave it"| x["do not unpack"]
```

```mermaid
flowchart TB
  Q["Policy question"] --> INTRO["Tue morning<br/>GIS principles and Pro"]
  INTRO --> TUE["Tue lab<br/>one population map"]
  TUE --> WED["Wed<br/>share map, private-sector percent"]
  WED --> THU["Thu<br/>5 km buffer and three bullets"]
  THU --> OUT["One layout<br/>three sentences"]
```

Tuesday is two halves. The first half is the course they cannot skip: what a GIS dataset is, and how Pro is organised. The second half is one map, so the ideas land on Qatar data. Wednesday and Thursday assume that intro is done. They get a short recap, not a second lecture.

Slides carry the principles. Workbooks carry the clicks. You write the workbooks. Screenshots for them come off the VM while you rehearse the steps.

```mermaid
flowchart LR
  A["Tonight<br/>lock intro outline<br/>~2h laptop"] --> B["VM block 1<br/>open the three projects<br/>~4h"]
  B --> C{"Healthcare<br/>project draws?"}
  C -->|yes| D["Thursday workbook<br/>is a lab"]
  C -->|no| E["Thursday workbook<br/>is the JPEGs"]
  D --> F["VM block 2<br/>rehearse intro plus Tuesday clicks<br/>grab screenshots"]
  E --> F
  F --> G["You write three workbooks<br/>from those clicks"]
  G --> H["USB: data plus workbooks<br/>confirm lab PCs"]
```

## What is in the zip

Four nested archives. No Day 1, no Day 5, no lab steps, no speaker notes.

| Archive | Dated | What it is | Use |
|---------|-------|------------|-----|
| `Day-02.zip` | 6 Dec, 09:54 | Case 1. 13-slide results deck, `.aprx`, census blocks, zones, sector polygons, finished maps | **Tuesday and Wednesday** |
| `Day-02_Old.zip` | 28 Nov | Same case, older deck, no `Zone2020` folder | Ignore |
| `Day-03.zip` | 2 Dec | Schools in Doha. 15-slide deck, `.aprx`, loose tables, full road network | Do not lab. Optional 10-minute note |
| `Day-04.zip` | 30 Nov | Healthcare buffers. 9-slide deck, `.aprx`, map exports. Analysis is inside `Healthcare.gdb` | **Thursday, if it opens** |

The decks are research briefings: hypothesis, R², Ripley's K, average nearest neighbor. Findings are already on the slides. Show a slide at the end of a block so students can check a number. Do not teach from the deck in order, or Wednesday has nothing left to find.

Nothing in the zip is a step list. The workbooks are yours to write. Scope for each one is under **Workbooks** below. Do not turn them into a second textbook. Principles stay on the slides and in what you say.

## Data to trust in the room

Use `Day-02.zip` for Tuesday and Wednesday. Keep this folder structure or the project goes red:

`Day-02/Case Study 1 …/Qatar_Population_Employment_Analysis_2020/*.aprx`  
points at `../Data/01_Census_Data`, `../Data/02_Economic_Data/…`, and `../Data/03_Zone_Data`.

| Layer | Rows | CRS | Fields that matter |
|-------|-----:|-----|--------------------|
| Census Blocks 2020 | 6,704 | QND95, metres | `Population`, `POP_DENS`, household fields. This is the count layer |
| Zone2020 | 91 | QND95 | `ZONE_NO`, municipality, `AREA_SQKM`, `POP_DENS`. No population total |
| Economic sectors by zone | 91 | Web Mercator | `Total_Econ`, `Private`, `Prvt_Pct`, `Govt_Pct`, `Hsehld_Pct`, and the other share fields |

Join key, if you need one: `ZONE_NO` on both zone layers, both numeric, 91 to 91. Do not join on `MUNICIPAL_` in the sector file. That field is one character wide.

**Say this on Wednesday.** Blocks and zones are Qatar National Grid. The sector polygons were saved in Web Mercator. Pro will draw them on top of each other. Do not recalculate area or density on the sector layer. Map the percent fields already in the table.

**Thursday is fragile.** `Healthcare.aprx` looks for census blocks and zones at `../../Day-03/Case study-02/data/…`. Day-02, Day-03, and Day-04 have to sit as sibling folders. School points, residential points, and the 42 health facilities live in the geodatabases, not in the loose shapefiles. If a geodatabase fails, the JPEGs and the numbers on the slides are the backup. Those layers cannot be rebuilt from the loose files.

Leave these alone: the road network, the giant schools-by-municipality CSV, and the 2016/2019 population-by-zone CSV (names, not 2020 zone numbers).

### Numbers already on the slides

Safe to say, because they are in the decks:

- Population vs economic activity: R² = 0.9453. Top zones line up (57, 56, 55, 71).
- Sector figures that match the sector table: Zone 57 `Prvt_Pct` about 99.3%. Zone 21 `GovEst_Pct` about 71% (government establishment; `Govt_Pct` there is about 0.5%). The case slide says Zone 61 household is 100%. In the table, Zone 61 `Hsehld_Pct` is about 1.4%. The 100% household row is Zone 98, and `Total_Econ` there is 4. Quote Zone 61 from the cell.
- Healthcare: 27 PHCC + 15 HMC. Within 5 km: 2,254,665 people (79.2%). Outside: 591,453 (20.8%). Total 2,846,118. Nearest-neighbor p = 0.082, so the clustering is not significant at 5%. Density vs distance R² = 0.0525.
- Schools, only if you mention them: 141 schools, mean nearest distance 545 m, 48% of residential points within 400 m. Zone 57's huge distance is one residential point. Zone 58 is null, not zero. Zone 50 is the real sample (3,320 points, mean 1,523 m).

## How the three sessions run

### Tuesday — intensive intro, then one map (11:00–14:30)

The morning is the only structured introduction they get. Wednesday and Thursday will not reteach it. Present from `slides/day-01.md` in Deckset. The same talk is written out in `slides/day-01-narrative.md`.

Two parts, about 90 minutes each, with a break between them.

**Part 1. Principles, then the Pro window.** No employment data. No regression. Talk and a short demo. Slides for this half can be drawn without a screenshot, except the Pro anatomy frames you grab on the VM.

Teach these ideas, one at a time. Each one has a policy consequence. Skip anything that does not show up again on Wednesday or Thursday.

| Idea | What you say it means here |
|------|----------------------------|
| A map answers a question | The week’s question is on the board before any layer is turned on |
| Location plus an attribute | A zone is a shape. Population is a column. The map is that column, drawn |
| Vector: point, line, polygon | Blocks and zones are polygons. Health facilities on Thursday are points. Lines exist (roads) and we are not using them |
| Raster, named and parked | A grid of values. The healthcare kernel-density picture is one. Students will not build one |
| Layer and table | One layer, one theme. Symbology reads one field. Open the attribute table and point at `Population` |
| Scale | 6,704 blocks and 91 zones are the same census, different stories. Zone2020 has density and no population total. The count lives on the blocks |
| Coordinates | QND95 is Qatar’s grid, in metres. That is the system you measure in. A lat/long layer is a different system. Wednesday’s sector file is the example, mentioned once, taught then |
| A thematic map is a claim | Class breaks, colours, legend, title, year, source. `Source: Qatar Census 2020, National Planning Council` |
| The project is not the data | The `.aprx` holds maps and layouts. Shapefiles and the geodatabase sit in the folders beside it. A red exclamation mark means Pro lost the folder, not the science |

Pro anatomy, on screen, in this order: ribbon, **Contents**, **Catalog**, map view, attribute table, symbology, then the difference between the map you pan and a **layout**. Save. That is the software half of the intro.

**Part 2. Workbook.** Students open the Day-02 project, turn blocks and zones on and off, open the table, symbolize `Population` on blocks or `POP_DENS` on zones, add a legend and the source line, export.

Last 20 minutes: the two finished maps (distribution vs density). Which one would you show a minister?

If the lab overruns, drop the second map. One map is still the milestone. Do not cut the principles block to buy lab time. Cut steps inside the workbook instead (layout export can be “watch me” if the clock is gone).

| Clock | Block |
|-------|--------|
| 11:00–11:10 | Welcome, the question, what they hold on Thursday |
| 11:10–12:05 | GIS principles, table above, in that order |
| 12:05–12:30 | ArcGIS Pro anatomy on the live project |
| 12:30–12:45 | Demo: add nothing new. Table, one symbology, zoom Doha vs the north |
| 12:45–12:55 | Break |
| 12:55–14:10 | Workbook: one graduated-color map, title, legend, source |
| 14:10–14:30 | Distribution vs density. Which map would you show? |

### Workbooks

You write three. They are click paths for people who just heard the idea. Each one starts with the goal and ends with a picture of done, or a one-line description of done until the VM screenshot exists.

Shared shape for all three:

- Goal, in one sentence a policy student understands
- Folder to open: paths inside the unzipped package (e.g. `Day-01/Data/…`), no fixed drive letter
- Numbered clicks, one action per step
- Field name written as it appears in the table
- “You are done when…” 
- One failure note: the red link, the wrong field, or the legend still saying the raw field name

**Tuesday workbook — first map.** Written: `labs/day-01-first-map.md`. Slides: `slides/day-01.md`.

**Wednesday workbook — count and share.** Written: `labs/day-02-count-and-share.md`. Slides: `slides/day-02.md`. Same project. Map `Total_Econ`, then `Prvt_Pct`. Check Zone 57 `Prvt_Pct`, Zone 21 `GovEst_Pct`, or Zone 61 `Hsehld_Pct` in the table. This layer is Web Mercator; use the percent fields; do not recalculate area.

**Thursday workbook — outside 5 km.** Written: `labs/day-03-five-km.md`. Slides: `slides/day-03.md`. Both the lab path and the JPEG path are in that file. Use the one the VM block allows.

- Lab version: open `Healthcare.aprx`, turn on facilities and the outside-5 km layer, read 79.2% / 20.8% off the slide or the summary table, export, write three bullets that include the straight-line caveat.
- JPEG version: the same bullets, written against the exported map image, with the steps that need a working project removed.

**Schools case.** Written: `labs/day-04-schools.md`. Slides: `slides/day-04.md`. Open the Day-03 schools project, turn on public schools, private schools, and `Doha_Zones_School_Access`, and symbolize `NEAR_DIST`. If the geodatabase is red, use the two JPEGs in that project folder. Do not run Near, and do not rebuild the 35,221 points.

Out of every workbook: Ripley's K, kernel density, average nearest neighbor, regression, roads, petrol stations, and the live GIS Qatar service.

### Wednesday — counts vs shares (10:00–14:00)

Open the sector table. Map `Total_Econ`, then map `Prvt_Pct`. The second map is the point of the day: a share, legend in percent.

Have them check one figure in the table (Zone 57 `Prvt_Pct`, Zone 21 `GovEst_Pct`, or Zone 61 `Hsehld_Pct`) so the number is theirs.

End with three draft sentences. Limits, from slide 13 of Case 1: 2020 only, zone aggregates, the relationship is not a cause.

| Clock | Block |
|-------|--------|
| 10:00–10:20 | Recap, then the Web Mercator warning |
| 10:20–10:40 | Demo: sector table, `Total_Econ` vs `Prvt_Pct` |
| 10:40–12:00 | Lab: graduated colors on one share field, legend in percent |
| 12:00–12:15 | Break |
| 12:15–13:15 | Second map or a chart, counts beside the share |
| 13:15–13:40 | Check one extreme zone against the table |
| 13:40–14:00 | Three draft sentences and the limits |

### Thursday — who is outside 5 km (10:00–14:00)

A buffer is straight-line proximity. It is not travel time, not capacity, and not a complete facility list. The deck already says the 42 sites may not be every clinic.

If the project opens: students turn on the outside-buffer layer, export the layout, and write three bullets using 79.2% / 20.8% and that caveat.

If the project is red: teach from the exported JPEGs and spend the lab finishing Wednesday's layout. Do not debug a buffer in front of the class.

| Clock | Block |
|-------|--------|
| 10:00–10:25 | What a 5 km straight-line buffer claims, and what it does not |
| 10:25–10:50 | Demo: Healthcare project, or the finished JPEG if links are broken |
| 10:50–12:15 | Lab: layout of who is outside the buffer, or finish Wednesday's layout |
| 12:15–12:30 | Break |
| 12:30–13:15 | Three policy bullets and a PDF export |
| 13:15–14:00 | Short shares and close |

**Not student work:** Ripley's K, kernel density, average nearest neighbor, the regression, petrol stations, the live GIS Qatar service in the Day-03 project, the road network.

## Checklist

Work top to bottom. Tuesday has to be rehearsed. Thursday's project is a yes/no, not a rebuild.

### Tonight, this laptop (~2 h)

- [ ] Treat this file as the cut. Do not restyle Reshma’s three results decks.
- [ ] Open `slides/day-01.md` in Deckset and read it once in rehearsal mode. The two census maps are already in the file.
- [ ] Copy `Day-02.zip`, `Day-03.zip`, and `Day-04.zip` onto the drive you will carry.
- [ ] Leave `Day-02_Old.zip` behind.
- [ ] Confirm how students will click: HBKU lab PCs with ArcGIS Pro, or watching your VM only.
- [ ] If they have no Pro, stop and rewrite the workbooks as a watch-along before the VM block.

### VM block 1 — go / no-go (~4 h)

- [ ] Unzip so the folders are siblings: `D:\HBKU\Day-02`, `Day-03`, `Day-04`. Keep the internal folders.
- [ ] Delete every `.lock` and `~$` file before opening Pro.
- [ ] Open `Qatar_Population_Employment_Analysis_2020.aprx`.
- [ ] Confirm three layers draw: census blocks, `Zone2020`, economic sectors.
- [ ] If Day-02 does not draw, fix that before touching Day-03 or Day-04.
- [ ] Open `Healthcare.aprx`. List every red link.
- [ ] Point broken census and zone links at the Day-03 folders. Do not rebuild the analysis.
- [ ] **Go:** facilities and the 5 km layers draw. Thursday is a lab.
- [ ] **No-go:** they do not draw. Thursday is a guided reading of the JPEGs.
- [ ] Open the schools project only to see that it opens. Repair it only after Tuesday and Thursday are solid.

### VM block 2 — rehearse the intro and the Tuesday clicks (~3 h)

- [ ] Say the nine principles out loud once. Cut any idea you cannot tie to a layer they will touch.
- [ ] Time the anatomy tour: Contents, Catalog, table, symbology, layout. Target 25 minutes.
- [ ] Click the Tuesday workbook path yourself: open the project, table, symbology, legend, export.
- [ ] Screenshot the slots in the table at the bottom of this file, in that order, so the workbook can use them.
- [ ] Write down the one failure you hit, and the click that fixed it. That sentence goes in the workbook.

### Workbooks — you write these after the screenshots exist

- [x] Tuesday: steps are written in `labs/day-01-first-map.md`. Screenshots still to come from the VM.
- [x] Wednesday: steps are written in `labs/day-02-count-and-share.md`. Screenshots still to come from the VM.
- [x] Thursday: both paths are written in `labs/day-03-five-km.md`. Use the lab path if `Healthcare.aprx` draws, and the JPEG path if it does not.
- [x] Schools case: steps are written in `labs/day-04-schools.md`. Screenshots still to come from the VM.
- [x] Each workbook has “You are done when…” and one failure note.
- [x] Principles stay on the slides. The workbooks are the clicks.

### Last thing before the room

- [ ] Copy the cleaned `D:\HBKU` folder and the three workbooks to a USB.
- [ ] Confirm the lab PCs open that folder and have ArcGIS Pro.
- [ ] Know which finished JPEG you will show if a project is red on the day.
- [ ] Sleep. Do not start a new case study.

## Screenshot slots

Take these on the VM while you click the workbook, then drop them into the workbook. The principle slides do not need these.

| # | Workbook | Click |
|---|----------|--------|
| 1 | Tue | Contents pane with blocks and zones, one of them off |
| 2 | Tue | Attribute table, `Population` visible |
| 3 | Tue | Symbology pane on `Population` or `POP_DENS` |
| 4 | Tue | Layout with legend and the source line |
| 5 | Tue | Export Layout |
| 6 | Wed | Sector table with `Prvt_Pct` visible |
| 7 | Thu | Outside-5 km layer on, or the finished JPEG if the project is red |

## If the lab has no ArcGIS Pro

The checklist above assumes students click. If they only watch the VM, the milestones stay the same and the middle of each day becomes a narrated demo plus a paper debrief: which map, which share, three bullets written by hand. Say so before the VM block so the rehearsal matches the room.
