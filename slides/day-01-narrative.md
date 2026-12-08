# Day 1 narrative (read aloud)

Instructor prose for Deckset `slides/day-01.md` and the site deck.
Two blocks: morning concepts → Lab A; after lunch short concepts → Lab B.

**Slide count:** 46

---

## 1. Maps that answer a question

**You say:**

Welcome. Keep ArcGIS Pro closed for the first block. Today we mix talk and keyboard work twice: morning concepts, then Lab A; after lunch short concepts on projections, QND95, formats, layout, and count vs density, then Lab B. The municipality map is a first look at geography in Qatar. Census zones and blocks sit inside those larger units.

**Visual:** ![right fit](day-01/qatar-municipalities.png)

---

## Instructor

**You say:**

Keep this short. Shoaib is CTO at Decision Labs and creator of Geobase. On the Maven page, he is described as a geospatial software engineer with 15+ years building production geospatial systems, including open-source PostGIS tooling and humanitarian mapping. Keep the workshop framing simple: this week is about using spatial evidence to answer policy questions clearly.

---

## 2. Today’s flow

**You say:**

Say the shape of the day out loud. We start with the morning concept block, then open ArcGIS Pro together for Lab A before lunch. After lunch, a short concept block on projections, QND95, formats, layout, and count vs density leads into the deliverable map. Steps live on the Exercise page.

---

## 3. The numbers as a table

**You say:**

This is the same kind of information we will map later: zone code, total population, area, density. These are real fields from the Qatar Census 2020 zone layer, shown as a small sample. You can read each row clearly. What you still cannot see is where these zones sit relative to each other.

**Visual:** ![right fit](day-01/zone-table-sample.svg)

---

## 4. The numbers on a map

**You say:**

Now put those values back onto geography. The units are still people per square kilometre, but the question changes. Your eye starts to see concentration, contrast, and adjacency. That is the jump from rows to spatial evidence.

**Visual:** ![right fit](day-01/population-density.jpeg)

---

## 5. What you cannot answer without geography

**You say:**

Each of these needs location, distance, or unevenness across space. That last one is personal on purpose. A national average alone will not answer them.

---

## 6. Spatial thinking

**You say:**

Spatial thinking is a habit: where, how far, arrangement, nearness, change. This figure is Switzerland. Ask what overlaps and what sits apart. We practise reading pattern in space before we open census zones.

**Visual:** ![right fit](day-01/switzerland-client-workforce-cluster-map.webp)

---

## 7. Laws of geography

**You say:**

Three working ideas about space: nearness, unevenness, and dependence. This slide names them. The next three slides take them one at a time.

---

## 8. Tobler's First Law of Geography

**You say:**

Neighbouring places tend to look more alike than places far apart. Nearness is a research variable: services, exposure, spillover. A national average can hide that pattern.

---

## 9. Second Law of Geography

**You say:**

Say it plainly: places differ, so a single national story can hide local contrast. Point at the dark and pale zones. Then give the example. Housing pressure can be high in central Doha and much lower in outer zones.

**Visual:** ![left fit](day-01/population-density.jpeg)

---

## 10. Third Law of Geography

**You say:**

Say it plainly: nearby zones often share conditions, so nearby observations are not independent. Then give the example. If one zone has high housing pressure, the zones next to it may also have high housing pressure. Put a map next to the table and ask whether the pattern clusters. We skip Moran's I in this workshop.

---

## 11. Spatial autocorrelation

**You say:**

This figure shows the Third Law. Nearby values tend to be similar. Skip the statistic labels. Watch the map pattern. On a Qatar zone map, ask whether high density sits beside high density.

**Visual:** ![left fit](day-01/spatial-autocorrelation.png)

---

## 12. Five minutes with the laws

**You say:**

Quick recap: nearness, places differ, nearby observations are not independent. Leave the idea prompts up. Five minutes of silent writing. Volunteers only for share. Then we move on.

---

## 13. Geographic variables

**You say:**

If anyone shared, thank them. Then walk the slide words. These come back all week. Tuesday is pattern across zones. Wednesday is layout and a source note. Thursday is distance and buffers.

---

## 14. Geography turns into a policy question

**You say:**

Turn the laws into questions a ministry memo could ask. Geography helps when it becomes a question you can check.

---

## 15. Questions a map can take

**You say:**

Map questions cover concentration, proximity, housing pressure, and change. The figure is an external example. Our census pack is separate.

**Visual:** ![right fit](day-01-v2/population-change-2010-2015.png)

---

## 16. A question picks a method

**You say:**

Name the method before you open a tool. Later days deepen buffers and overlays. Today we map the idea.

---

## 17. A hypothesis that needs geography

**You say:**

This week you state a hypothesis that needs location to check, then check it. Worked example: where people lived in Qatar in 2020 is uneven across census zones. Software steps stay on the Exercise page.

---

## 18. What is GIS?

**You say:**

A GIS works with data linked to location: a place, and the facts about that place. Hardware and software matter. So do data, people, and methods.

---

## 19. A place and the facts about it

**You say:**

Trace the figure. The outline is the place and the table holds the facts. Then ask what is near this zone.

**Visual:** ![right fit](day-01-v2/place-and-facts.png)

---

## 20. ArcGIS Pro this week

**You say:**

Labs run in ArcGIS Pro. The same ideas apply in other GIS software. Scope for the week: add a layer, read its table, colour the map, make a layout.

---

## 21. The ArcGIS Pro window

**You say:**

Point at each pane. Full launch steps are on the Exercise page. The screenshot may show a tutorial map. The panes are the same for Qatar.

**Visual:** ![left fit](day-01-v2/arcgis-pro-interface.jpg)

---

## 22. Table, symbology, status bar

**You say:**

Attribute table, symbology, status bar, geoprocessing. Save the project. Data files stay in folders beside it. Lab A starts soon.

---

## 23. Where, and what

**You say:**

Spatial data is location and shape. Attribute data is the description. Click a row and the polygon highlights. That link is how thematic mapping works. You will do this in Lab A.

**Visual:** ![right fit](day-01-v2/census-zones-attribute-table.png)

---

## 24. Point, line, polygon

**You say:**

Match each type to something in the Qatar pack. Lab A loads all three.

**Visual:** ![right fit](day-01-v2/vector-point-line-polygon.jpg)

---

## 25. Points and areas in Qatar

**You say:**

Education facilities can sit as points. Census zones are areas. In this course, population is recorded on areas. Later in the week we may use facilities with buffers.

**Visual:** ![right fit](day-01/point-and-area.png)

---

## 26. Lines: roads

**You say:**

A line layer stores routes and networks. No network analysis today. You will add roads in Lab A.

**Visual:** ![right fit](day-01-v2/roads-qatar.png)

---

## 27. Vector data model

**You say:**

Vector means discrete geometries. Census zones are the main vector layers this week.

---

## 28. Raster data model

**You say:**

Raster is a grid of cells. In the start pack the DEM lives under Data dem. Today, know what a raster is. Exercise 6 opens that DEM.

**Visual:** ![right fit](day-01/raster-satellite-imagery-explainer.jpg)

---

## 29. Vector or raster

**You say:**

Zones for census work are vector. A satellite image is a raster. Choose the model that matches the question.

**Visual:** ![right fit](day-01-v2/satellite-doha.png)

---

## 30. A shape and a column

**You say:**

When you colour the map, you colour a column in that row. Wrong numbers give wrong colours. Lab B uses this idea on population or density.

**Visual:** ![right fit](day-01/shape-and-column.png)

---

## 31. Census blocks

**You say:**

Keep the file name visible. This folder does not currently have a dedicated blocks map image, so use the map as a geography cue while stressing that blocks are the finer census layer.

**Visual:** ![right fit](day-01/population-distribution-by-zone-2020.jpg)

---

## 32. Census zones

**You say:**

This is the easier reporting layer to read on a map. It is the layer we open first in Lab A and the layer we join to tomorrow.

**Visual:** ![right fit](day-01/population-density-by-zone-2020.jpg)

---

## 33. 6,704 blocks and 91 zones

**You say:**

Population count sits on the blocks. Density and area often live on the zones. In Lab A you open zones first. In Lab B I will say which layer to colour.

---

## 34. Our data model

**You say:**

Keep this slide lean. Name the two main files and the one join rule that matters: blocks `ZONENO2020` to zones `ZONE_NO`. Then preview tomorrow's jobs CSV on the same zone code. Keep the warning short: use zone codes, not municipality names.

---

## 35. Data model at a glance

**You say:**

Read this as a simple zone-centered model, not a workflow chart. Keep zones in the center. Point left for blocks and say the key out loud: `ZONENO2020` to `ZONE_NO`. Point right for tomorrow's jobs CSV. Support layers stay in the one-line footnote because they are context, not the main join logic.

**Visual:** ASCII diagram on slide in a monospace code block.

---

## 36. Lab A — your turn

**You say:**

Concepts pause here. Open the Exercise page. Download the start pack if you need it. Keep the folder named Day-01. Work Exercises 1 through 6. I will walk the room. We stop for lunch, then a short concept block before Lab B.

---

## 37. Projections change shape

**You say:**

Welcome back. Short concept block before Lab B. A flat map is a choice. The faces make distortion clear without equations. Next slide we name Qatar’s grid.

**Visual:** ![left fit](day-01/map-projection-with-a-face.png)

---

## 38. Geographic coordinates

**You say:**

Use this image first to ground latitude and longitude as degrees, not metres. Keep it simple: geographic coordinates are good for locating places, but not for expressing local distance directly.

**Visual:** ![left fit](day-01/geographic-coordinate-system.jpg)

---

## 39. QND95 / local metres

**You say:**

Now move from degrees to the Qatar working grid. Point to the grid and say this is why local projected systems matter for a practical class: when we buffer, measure, or compare distance, the map units are metres.

Full figure page for speaker notes: https://www.researchgate.net/figure/Surface-geological-map-of-Qatar-Centre-for-GIS-Unofficial-southern-border-See-legend_fig1_280042253

**Visual:** ![left fit](day-01/qatar-surface-map-qnd-context.jpg)

---

## 40. Common GIS data formats

**You say:**

Shapefile is primary (census-zones-2020.shp). day01.gdb is also in the pack with full field names. Shapefile truncates some names (Density_2020 → Dens_2020); ZONE_NO is kept. DEM stays GeoTIFF.

**Visual:** ![right fit](day-01-v2/shapefile-arcmap.jpg)

---

## 41. Later this week

**You say:**

Preview only. Tomorrow we join. Later we go deeper on location joins and overlays. Today, name the traps: wrong key, wrong CRS, wrong date.

---

## 42. On the map page

**You say:**

Lab B deliverable checklist. Put that source on every layout you export.

---

## 43. Count and density

**You say:**

Total people differs from people per square kilometre. Think back to the density map from the opening. Same country; two readings. Later we go deeper on rates and counts.

**Visual:** ![right fit](day-01/population-distribution-by-zone-2020.jpg)

---

## 44. Lab B — your turn

**You say:**

Open the Exercise page and jump to the afternoon lab. Colour one field. Build your own page. Export a PDF. I will walk the room. Stretch work if you finish early: Exercises 9 and 10.

---

## 45. Close

**You say:**

Thank them. Recap in one breath: why place, Lab A in ArcGIS Pro, Lab B page with source. Tomorrow we join. Pack up when the PDF is saved or note what to finish after class.
