theme: Fira, 1
footer: HBKU College of Public Policy
slidenumbers: true
autoscale: true

![right fit](day-01/qatar-municipalities.png)

# Maps that answer a question

GIS, spatial thinking, and geographic data for public-policy research.

HBKU College of Public Policy · Decision Labs

^ Welcome. Keep ArcGIS Pro closed for the first block. Today we mix talk and keyboard work twice: morning concepts, then Lab A; after lunch short concepts on projections, QND95, formats, layout, and count vs density, then Lab B. The municipality map is a first look at geography in Qatar. Census zones and blocks sit inside those larger units.

---

![right fit](day-01/course-site-qr.png)

# Start here

    15|1. Course site: https://decision-labs.github.io/hbku-arcgis-course-2026/
2. Short link: https://tinyurl.com/25txvfvc
3. Course chat: https://tlk.io/hbku-arcgis-2026
4. Hassan is available on the course chat during the course.

^ Put this up early and let people scan it before the first lab. Mention the short link and say Hassan is available on the course chat.

---

# Your instructor

- Eng. Shoaib Burq
- CTO, Decision Labs
- Geospatial software engineer
- Creator of Geobase
- University of Melbourne, Geomatic Engineering

^ Keep this short. Shoaib is CTO at Decision Labs and creator of Geobase. On the Maven page, he is described as a geospatial software engineer with 15+ years building production geospatial systems, including open-source PostGIS tooling and humanitarian mapping. Keep the workshop framing simple: this week is about using spatial evidence to answer policy questions clearly.

---

# Today’s flow

1. Morning concepts: why place, laws, GIS, ArcGIS Pro, geometry
2. **Lab A:** open ArcGIS Pro, add layers, read the table (Exercises 1–6)
3. Lunch
4. Short concepts: QND95, layout, count vs density
5. **Lab B:** one population map and a page you can export

^ Say the shape of the day out loud. We start with the morning concept block, then open ArcGIS Pro together for Lab A before lunch. After lunch, a short concept block on projections, QND95, formats, layout, and count vs density leads into the deliverable map. Steps live on the Exercise page.

---

![right fit](day-01/zone-table-sample.svg)

# The numbers as a table

Sample rows from the zone layer.

^ This is the same kind of information we will map later: zone code, total population, area, density. These are real fields from the Qatar Census 2020 zone layer, shown as a small sample. You can read each row clearly. What you still cannot see is where these zones sit relative to each other.

---

![right fit](day-01/population-density.jpeg)

# The numbers on a map

Pattern appears immediately.

^ Now put those values back onto geography. The units are still people per square kilometre, but the question changes. Your eye starts to see concentration, contrast, and adjacency. That is the jump from rows to spatial evidence.

---

# What you cannot answer without geography

- Where do jobs cluster inside the country.
- Which zones sit next to which.
- Who lives within a 15-minute drive of a clinic.
- Whether my chances of having my bike stolen are influenced by where I live.

^ Each of these needs location, distance, or unevenness across space. That last one is personal on purpose. A national average alone will not answer them.

---

![right fit](day-01/switzerland-client-workforce-cluster-map.webp)

# Spatial thinking

- Where things sit, how far apart, and how they cluster or spread.
- What sits near them, and what changed between places or years.

Clients (red), employees (green), population (gray). Source: Spatial Nexus.

^ Spatial thinking is a habit: where, how far, arrangement, nearness, change. This figure is Switzerland. Ask what overlaps and what sits apart. We practise reading pattern in space before we open census zones.

---

# Laws of geography

## First: nearness. Second: unevenness. Third: dependence.

^ Three working ideas about space: nearness, unevenness, and dependence. This slide names them. The next three slides take them one at a time.

---

# Tobler's First Law of Geography

> Everything is related to everything else, but near things are more related than distant things.
-- Waldo Tobler, 1970

^ Neighbouring places tend to look more alike than places far apart. Nearness is a research variable: services, exposure, spillover. A national average can hide that pattern.

---

![left fit](day-01/population-density.jpeg)

# Second Law of Geography

> Places differ, so a pattern that fits one part of Qatar may fail elsewhere.

_Example: housing pressure can be high in central Doha and much lower in outer zones._

^ Say it plainly: places differ, so a single national story can hide local contrast. Point at the dark and pale zones. Then give the example. Housing pressure can be high in central Doha and much lower in outer zones.

---

# Third Law of Geography

> Nearby zones often share conditions, so observations close together are not independent.

_Example: a zone with high housing pressure often sits beside zones with high housing pressure too._

^ Say it plainly: nearby zones often share conditions, so nearby observations are not independent. Then give the example. If one zone has high housing pressure, the zones next to it may also have high housing pressure. Put a map next to the table and ask whether the pattern clusters. We skip Moran's I in this workshop.

---

![left fit](day-01/spatial-autocorrelation.png)

# Spatial autocorrelation

Nearby values tend to be similar.

Source: Blas Benito, spatialRF talk.

^ This figure shows the Third Law. Nearby values tend to be similar. Skip the statistic labels. Watch the map pattern. On a Qatar zone map, ask whether high density sits beside high density.

---

# Five minutes with the laws

Write it down. Five minutes. One example per law from your work or life.

**To spark ideas (write your own):**

1. Nearness: house prices usually look like the houses next door.
2. Places differ: conclusions based on density in Doha may fail in a northern town like Al Khor.
3. Dependence: high-crime neighbourhoods often sit next to other high-crime neighbourhoods.

Optional: share one example with the room.

^ Quick recap: nearness, places differ, nearby observations are not independent. Leave the idea prompts up. Five minutes of silent writing. Volunteers only for share. Then we move on.

---

# Geographic variables

- Location. Distance. Density.
- Neighbourhood. Adjacency. Exposure.

^ If anyone shared, thank them. Then walk the slide words. These come back all week. Tuesday is pattern across zones. Wednesday is layout and a source note. Thursday is distance and buffers.

---

# Geography turns into a policy question

- Spatial dependence: Are high-density zones clustered with their neighbours?
- Spatial heterogeneity: Which zones differ in density or housing?
- Comparable places: Which zones are alike enough that a comparison is fair?

^ Turn the laws into questions a ministry memo could ask. Geography helps when it becomes a question you can check.

---

![right fit](day-01-v2/population-change-2010-2015.png)

# Questions a map can take

- Where are people concentrated?
- Which areas sit close to a public facility?
- Where is housing pressure concentrated?
- Which zones changed the most?

^ Map questions cover concentration, proximity, housing pressure, and change. The figure is an external example. Our census pack is separate.

---

# A question picks a method

- Where are people concentrated? → colour the zones.
- Are neighbouring zones alike? → look for clusters.
- How do zones differ? → compare one column.
- What is close to a facility? → a buffer.
- What changed? → two years side by side.

^ Name the method before you open a tool. Later days deepen buffers and overlays. Today we map the idea.

---

# A hypothesis that needs geography

State a research hypothesis that requires geospatial data and analysis techniques, and check it.

Worked example: Qatar census zones, where people lived in 2020, and whether that pattern is uneven across space.

^ This week you state a hypothesis that needs location to check, then check it. Worked example: where people lived in Qatar in 2020 is uneven across census zones. Software steps stay on the Exercise page.

---

# What is GIS?

A Geographic Information System collects, stores, manages, analyses, visualises, and communicates data linked to location.

It is a place on the Earth, and the facts about that place. Hardware, software, data, people, and methods all count.

^ A GIS works with data linked to location: a place, and the facts about that place. Hardware and software matter. So do data, people, and methods.

---

![right fit](day-01-v2/place-and-facts.png)

# A place and the facts about it

- Location: where is it?
- Attributes: population, housing, labour force, a name.
- Relationships: what sits near it?

^ Trace the figure. The outline is the place and the table holds the facts. Then ask what is near this zone.

---

# ArcGIS Pro this week

- Labs run in ArcGIS Pro.
- The concepts transfer to QGIS and other GIS software.
- This week: add a layer, read its table, colour the map, make a layout.

^ Labs run in ArcGIS Pro. The same ideas apply in other GIS software. Scope for the week: add a layer, read its table, colour the map, make a layout.

---

![left fit](day-01-v2/arcgis-pro-interface.jpg)

# The ArcGIS Pro window

- Ribbon: Map, Insert, Analysis, View.
- Contents: layer list; check box on/off; order is draw order.
- Map: pan and zoom.
- Catalog: project, folders, datasets.

^ Point at each pane. Full launch steps are on the Exercise page. The screenshot may show a tutorial map. The panes are the same for Qatar.

---

# Table, symbology, status bar

- Attribute table: rows for the selected layer.
- Symbology: field and colours.
- Status bar: scale and coordinates.
- Geoprocessing: analysis tools (same side of the window as Catalog).

^ Attribute table, symbology, status bar, geoprocessing. Save the project. Data files stay in folders beside it. Lab A starts soon.

---

![right fit](day-01-v2/census-zones-attribute-table.png)

# Where, and what

- Spatial data: location and shape.
- Attribute data: description: population, housing, employment, name, area, density.
- A census zone is the polygon; the table holds the zone number and related fields.

^ Spatial data is location and shape. Attribute data is the description. Click a row and the polygon highlights. That link is how thematic mapping works. You will do this in Lab A.

---

![right fit](day-01-v2/vector-point-line-polygon.jpg)

# Point, line, polygon

- Point: school, hospital, monitoring station.
- Line: road, coastline, pipeline.
- Polygon: census zone, municipality, park.

^ Match each type to something in the Qatar pack. Lab A loads all three.

---

![right fit](day-01/point-and-area.png)

# Points and areas in Qatar

- Education facilities as points.
- Census zones as areas.
- Population for this course is recorded on areas (blocks and zones).

^ Education facilities can sit as points. Census zones are areas. In this course, population is recorded on areas. Later in the week we may use facilities with buffers.

---

![right fit](day-01-v2/roads-qatar.png)

# Lines: roads

- A line layer stores routes and networks.
- Distance along a road differs from a straight-line buffer. We come back to that later in the week.

^ A line layer stores routes and networks. No network analysis today. You will add roads in Lab A.

---

# Vector data model

- Discrete geometries: points, lines, polygons.
- Each feature has a location and can link to a row of attributes.
- Best when boundaries and exact locations matter.

^ Vector means discrete geometries. Census zones are the main vector layers this week.

---

![right fit](day-01/raster-satellite-imagery-explainer.jpg)

# Raster data model

- A grid of cells or pixels.
- Each cell stores one value: elevation, temperature, a count, a satellite band.
- Best for continuous surfaces and imagery.

^ Raster is a grid of cells. The illustration comes from the original Day 1 workshop deck. In the start pack the DEM lives under Data dem. Today, know what a raster is. Exercise 6 opens that DEM.

---

![right fit](day-01-v2/satellite-doha.png)

# Vector or raster

- Vector: features with a table; sharp boundaries.
- Raster: a grid of values; continuous fields and images.
- Choose the model that matches the question.

^ Zones for census work are vector. A satellite image is a raster. Choose the model that matches the question.

---

![right fit](day-01/shape-and-column.png)

# A shape and a column

- A zone is a shape on the map and a row in a table.
- Colouring the map colours a column in that row.
- If the number is wrong, the colour is wrong.

^ When you colour the map, you colour a column in that row. Wrong numbers give wrong colours. Lab B uses this idea on population or density.

---

![right fit](day-01/population-distribution-by-zone-2020.jpg)

# Census blocks

- File: `census-blocks-2020.shp` (also `day01.gdb` → `blocks`)
- Finer layer for population count in the course pack.

^ Keep the file name visible. This folder does not currently have a dedicated blocks map image, so use the map as a geography cue while stressing that blocks are the finer census layer.

---

![right fit](day-01/population-density-by-zone-2020.jpg)

# Census zones

- File: `census-zones-2020.shp` (also `day01.gdb` → `zones`)
- Larger reporting units for density, layouts, and joins.

^ This is the easier reporting layer to read on a map. It is the layer we open first in Lab A and the layer we join to tomorrow.

---

# 6,704 blocks and 91 zones

- Both layers are the 2020 census.
- Population count is on the blocks.
- Zones are larger units. Density and area live there in many packs.

^ Population count sits on the blocks. Density and area often live on the zones. In Lab A you open zones first. In Lab B I will say which layer to colour.

---

# Our data model

- `census-zones-2020.shp` is the main layer for Day 1 (optional `day01.gdb` → `zones`).
- `census-blocks-2020.shp` gives the finer population units.
- Join rule: blocks `ZONENO2020` → zones `ZONE_NO`.
- Tomorrow's jobs CSV also joins on `ZONE_NO`.

^ Keep this slide lean. Name the two main files and the one join rule that matters: blocks `ZONENO2020` to zones `ZONE_NO`. Then preview tomorrow's jobs CSV on the same zone code. Keep the warning short: use zone codes, not municipality names.

---

# Data model

```text
+----------------------------------+      ZONENO2020 -> ZONE_NO      +----------------------------------+
| Census blocks                    | ------------------------------> | Census zones                     |
| file: census-blocks-2020.shp     |                                 | file: census-zones-2020.shp     |
| folder: Data\ (or Data\blocks)   |                                 | folder: Data\ (or Data\zones)   |
| key: ZONENO2020                  |                                 | key: ZONE_NO                    |
| field: Population                |                                 | main map layer                  |
+----------------------------------+                                 +----------------------------------+
                                                                           ^
                                                                           |
                                                                           | join on ZONE_NO
                                                                           |
                                                              +----------------------------------+
                                                              | Jobs CSV (Day 2)                |
                                                              | file: jobs-by-zone-2020.csv     |
                                                              | folder: Data\tables             |
                                                              | one row per zone                |
                                                              | key: ZONE_NO                    |
                                                              +----------------------------------+

Support: points.shp, Roads.shp, day01.gdb, output_hh.tif (GeoTIFF).
```

^ Read this as a simple zone-centered model, not a workflow chart. Keep zones in the center. Point left for blocks and say the key out loud: `ZONENO2020` to `ZONE_NO`. Point right for tomorrow's jobs CSV. Support layers stay in the one-line footnote because they are context, not the main join logic.

---

# Lab A — your turn

Open the Day 1 Exercise page. Do **Exercises 1–6**.

1. New project and the ArcGIS Pro window
2. Navigate Qatar on a basemap
3. Add census zones
4. Open the attribute table
5. Add points and roads
6. Add the DEM raster

About one hour. Then lunch.

^ Concepts pause here. Open the Exercise page. Download the start pack if you need it. Keep the folder named Day-01. Work Exercises 1 through 6. I will walk the room. We stop for lunch, then a short concept block before Lab B.

---

![left fit](day-01/map-projection-with-a-face.png)

# Projections change shape

- A flat map is a choice, not a copy of the globe.
- Every projection stretches distance, area, or shape somewhere.
- Qatar census layers use a local grid tuned to this country.

Source: Elements of map projection… (1921). Via FlowingData.

^ Welcome back. Short concept block before Lab B. A flat map is a choice. The faces make distortion clear without equations. Next slide we name Qatar’s grid.

---

![left fit](day-01/geographic-coordinate-system.jpg)

# Geographic coordinates

- Latitude and longitude locate places with angular values in degrees.
- They are good for global reference and sharing locations.
- Degrees are not the same as local ground distance.

Source: Kalmix, "Beyond WGS84: Geographic Coordinate Systems".

^ Use this image first to ground latitude and longitude as degrees, not metres. Keep it simple: geographic coordinates are good for locating places, but not for expressing local distance directly. Full source: https://www.kalmixtech.com/blogs/blog/beyond-wgs84-geographic-coordinate-systems

---

![left fit](day-01/qatar-surface-map-qnd-context.jpg)

# QND95 / local metres

- QND95 is the local projected grid used in this course.
- Its units are metres, so distance and buffers behave the way we expect.
- A 5 km buffer is 5,000 metres on QND95.

Source: ResearchGate figure after Jacques Leblanc (2008).

^ Now move from degrees to the Qatar working grid. Point to the grid and say this is why local projected systems matter for a practical class: when we buffer, measure, or compare distance, the map units are metres. Full figure page: https://www.researchgate.net/figure/Surface-geological-map-of-Qatar-Centre-for-GIS-Unofficial-southern-border-See-legend_fig1_280042253

---

![right fit](day-01-v2/shapefile-arcmap.jpg)

# Common GIS data formats

- Shapefile: primary in this course pack; field names truncated to 10 characters (`Dens_2020`).
- File geodatabase: also in the pack (`Data\day01.gdb`) with full field names.
- GeoPackage / GeoJSON: optional copies in the pack.
- CSV / Excel: tables to join when a key matches.
- GeoTIFF: raster imagery or surfaces (`output_hh.tif`).

^ Shapefile is primary for Add Data. day01.gdb is also in the pack if you want full field names. ZONE_NO survives on the shapefile. Density_2020 becomes Dens_2020 on the shapefile. DEM stays GeoTIFF.

---

# Later this week

- Join a table when the key matches (for example ZONE_NO).
- Spatial join: match by location, not only by key.
- Watch CRS, keys, and dates before you treat two layers as comparable.
- Scale and resolution change how far you should push a claim.

^ Preview only. Tomorrow we join. Later we go deeper on location joins and overlays. Today, name the traps: wrong key, wrong CRS, wrong date.

---

# On the map page

- Title
- Legend in words
- Year: 2020
- Source: Qatar Census 2020, National Planning Council

^ Lab B deliverable checklist. Put that source on every layout you export.

---

![right fit](day-01/population-distribution-by-zone-2020.jpg)

# Count and density

- Total people in a zone ≠ people per square kilometre.
- A large zone can hold many people and still look pale on density.
- Both can support different versions of the same hypothesis.

^ Total people differs from people per square kilometre. Think back to the density map from the opening. Same country; two readings. Later we go deeper on rates and counts.

---

# Lab B — your turn

Exercise page: **Afternoon lab: one population map**.

- Colour population on blocks, or density on zones
- New layout: title, legend in words, year, source
- Export PDF

Done when the page is clear and ready to share.

^ Open the Exercise page and jump to the afternoon lab. Colour one field. Build your own page. Export a PDF. I will walk the room. Stretch work if you finish early: Exercises 9 and 10.

---

# Close

- Today: why place matters, open ArcGIS Pro, one Qatar population page
- Tomorrow: join a table to zones and map one clean indicator

^ Thank them. Recap in one breath: why place, Lab A in ArcGIS Pro, Lab B page with source. Tomorrow we join. Pack up when the PDF is saved or note what to finish after class.
