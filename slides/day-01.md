theme: Fira, 1
footer: HBKU College of Public Policy
slidenumbers: true
autoscale: true

![right fit](day-01/qatar-municipalities.png)

## Where do people and jobs concentrate in Qatar, and who sits outside a simple 5 km healthcare buffer?

These lines are municipalities.

^ A simple buffer is a straight line.
^ The lines on this picture are municipalities. Census zones and blocks are smaller areas inside them.
^ The coloured maps are 2020 population by zone.

---

## A shape and a column

A census area is a shape on the map and a row in a table. Population is a column in that row.

^ Colouring the map colours that column.
^ If the number is wrong, the colour is wrong.

---

## Point, line, and area

- Point. A clinic.
- Line. A road.
- Area. A block or a zone.

^ A clinic is a point. A road is a line. A census block or a zone is a closed area.
^ Population is recorded on the areas. Health facilities are points.
^ The road layer is in the data folder. A distance to a clinic in this project is a straight line.

---

## A raster is a grid of numbers

Each cell holds one value. A density surface is this kind of grid.

^ The grid lies over the ground, with a number in each cell.
^ A smooth surface of health-facility concentration is a raster.
^ Census blocks and zones are shapes. Each shape has a row in a table.

---

## A layer has a table

A layer is one set of shapes: blocks, zones, or clinics. The table holds the numbers. Symbology colours the map from one field.

^ Turn the layer off and those shapes leave the map.
^ The field on these population maps is Population, or POP_DENS.
^ In the legend, that field is population, or people per square kilometre.

---

## 6,704 blocks and 91 zones

Both layers are the 2020 census.

The population count is on the blocks. Zone2020 has `POP_DENS` and area, and no population total.

^ Blocks are the small areas, 6,704 of them. Zones are the larger areas, 91 of them.
^ Zone2020 has area and POP_DENS.
^ POP_DENS is people per square kilometre.
^ The Population field is on the blocks.

---

## Qatar National Grid

Distance on QND95 is in metres.

^ QND95 is the coordinate system on the census layers.
^ Area and distance come out in metres. A 5 km buffer is 5,000 metres on this grid.
^ A latitude-longitude file uses a different system. ArcGIS Pro can draw both. A distance is in metres when it is measured on QND95.
^ The economic-sector layer uses a different system.

---

## On the map page

- Title
- Legend
- Year: 2020
- Source: Qatar Census 2020, National Planning Council

^ The title names the measure and the place. The legend lists the classes. The year is 2020.
^ Write the source as: Source: Qatar Census 2020, National Planning Council.
^ If the legend still shows the field name POP_DENS, label it people per square kilometre.

---

## The project file

`Qatar_Population_Employment_Analysis_2020.aprx` stores the maps and the layouts.

The data is in the folders beside that file.

^ Those folders hold census blocks, zones, and economic sectors.
^ Copy the project and leave the folders behind, and the layers show a red exclamation mark. The path is broken. The files are still on disk.

---

## Five places in ArcGIS Pro

- Contents. The layers on the map.
- Catalog. The folders on disk.
- Table. The rows for the selected layer.
- Symbology. The field and the colours.
- Layout. The page.

^ Point at each of these in the open project.
^ Contents is the layer list. Catalog is the folders.
^ The table is the rows for the layer you have selected. Symbology is where the field and the colours are set.
^ The layout is the page: title, legend, map, and source. The map view is where you pan and zoom.

---

![left fit](day-01/population-distribution-by-zone-2020.jpg)

## Total population

Census zones, 2020.

The top class runs to about 314,000 people.

^ The colour is the number of people in the zone.
^ The darkest class on the legend runs up to about 314,000.
^ Dark red shows in the north and around Doha. Read a zone number off the map before you quote one.
^ The north arrow, the scale, and the basemap credit are already printed on this page. The census line is separate: Source: Qatar Census 2020, National Planning Council.

---

![left fit](day-01/population-density-by-zone-2020.jpg)

## People per square kilometre

Same 91 zones, 2020. The legend is persons per km².

^ The darker classes are in central Doha.
^ Large zones in the north and west that hold many people are pale here.
^ A large zone can hold many people and still have few people per square kilometre.
^ Read the classes off the legend. Quote a zone only after you have read its number on the map.

---

## Count and density

![inline fill](day-01/population-distribution-by-zone-2020.jpg)![inline fill](day-01/population-density-by-zone-2020.jpg)

Which map is total population, and which is people per square kilometre?

^ In this pair, the left map is total population. The top class runs to about 314,000 people.
^ The right map is persons per km². The dark colour is a small area in Doha.
^ Let them say which pattern is which. Then point at a large northern zone that is dark on the count and pale on the density.
^ Name that zone only after you read the number off the map.
