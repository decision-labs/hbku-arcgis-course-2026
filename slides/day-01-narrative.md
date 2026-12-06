# Day 1 script

The Deckset file is `slides/day-01.md`. Lines that start with `^` in that file are the speaker notes. This page is the same talk, in the same order. Map clicks are in the workbook.

---

## Slide 1. Where do people and jobs concentrate in Qatar, and who sits outside a simple 5 km healthcare buffer?

**On the slide:** Where do people and jobs concentrate in Qatar, and who sits outside a simple 5 km healthcare buffer? These lines are municipalities. The municipality map is on the right.

**You say:** A simple buffer is a straight line. The lines on this picture are municipalities. Census zones and blocks are smaller areas inside them. The coloured maps are 2020 population by zone.

**Visual:** `qatar-municipalities.png` on the right. One caption: these lines are municipalities.

---

## Slide 2. A shape and a column

**On the slide:** A census area is a shape on the map and a row in a table. Population is a column in that row.

**You say:** Colouring the map colours that column. If the number is wrong, the colour is wrong.

**Visual:** A polygon and a one-row table are enough if you want a sketch. No Qatar figure is required.

---

## Slide 3. Point, line, and area

**On the slide:**

- Point. A clinic.
- Line. A road.
- Area. A block or a zone.

**You say:** A clinic is a point. A road is a line. A census block or a zone is a closed area. Population is recorded on the areas. Health facilities are points. The road layer is in the data folder. A distance to a clinic in this project is a straight line.

**Visual:** Three small drawings: a dot, a line, a closed shape. Label them with the examples above.

---

## Slide 4. A raster is a grid of numbers

**On the slide:** Each cell holds one value. A density surface is this kind of grid.

**You say:** The grid lies over the ground, with a number in each cell. A smooth surface of health-facility concentration is a raster. Census blocks and zones are shapes. Each shape has a row in a table.

**Visual:** A small grid, two or three cells shaded. One picture is enough.

---

## Slide 5. A layer has a table

**On the slide:** A layer is one set of shapes: blocks, zones, or clinics. The table holds the numbers. Symbology colours the map from one field.

**You say:** Turn the layer off and those shapes leave the map. The field on these population maps is Population, or POP_DENS. In the legend, that field is population, or people per square kilometre.

**Visual:** A contents list with one layer on, and one column marked in the table. A sketch is enough until you have a screenshot from the project.

---

## Slide 6. 6,704 blocks and 91 zones

**On the slide:** Both layers are the 2020 census. The population count is on the blocks. Zone2020 has POP_DENS and area, and no population total.

**You say:** Blocks are the small areas, 6,704 of them. Zones are the larger areas, 91 of them. Zone2020 has area and POP_DENS. POP_DENS is people per square kilometre. The Population field is on the blocks.

**Visual:** The two numbers, then POP_DENS and Population as they appear in the table.

---

## Slide 7. Qatar National Grid

**On the slide:** Distance on QND95 is in metres.

**You say:** QND95 is the coordinate system on the census layers. Area and distance come out in metres. A 5 km buffer is 5,000 metres on this grid. A latitude-longitude file uses a different system. ArcGIS Pro can draw both. A distance is in metres when it is measured on QND95. The economic-sector layer uses a different system.

**Visual:** The words QND95 and metres. A screenshot of the layer’s coordinate system, once you have it from the project.

---

## Slide 8. On the map page

**On the slide:**

- Title
- Legend
- Year: 2020
- Source: Qatar Census 2020, National Planning Council

**You say:** The title names the measure and the place. The legend lists the classes. The year is 2020. Write the source as: Source: Qatar Census 2020, National Planning Council. If the legend still shows the field name POP_DENS, label it people per square kilometre.

**Visual:** The four lines, stacked. No map required on this slide.

---

## Slide 9. The project file

**On the slide:** `Qatar_Population_Employment_Analysis_2020.aprx` stores the maps and the layouts. The data is in the folders beside that file.

**You say:** Those folders hold census blocks, zones, and economic sectors. Copy the project and leave the folders behind, and the layers show a red exclamation mark. The path is broken. The files are still on disk.

**Visual:** The file name, and the three folder names beside it.

---

## Slide 10. Five places in ArcGIS Pro

**On the slide:**

- Contents. The layers on the map.
- Catalog. The folders on disk.
- Table. The rows for the selected layer.
- Symbology. The field and the colours.
- Layout. The page.

**You say:** Point at each of these in the open project. Contents is the layer list. Catalog is the folders. The table is the rows for the layer you have selected. Symbology is where the field and the colours are set. The layout is the page: title, legend, map, and source. The map view is where you pan and zoom.

**Visual:** This list, with the live ArcGIS window. Point at them in that order.

---

## Slide 11. Total population

**On the slide:** Census zones, 2020. The top class runs to about 314,000 people. The map is `population-distribution-by-zone-2020.jpg`.

**You say:** The colour is the number of people in the zone. The darkest class on the legend runs up to about 314,000. Dark red shows in the north and around Doha. Read a zone number off the map before you quote one. The north arrow, the scale, and the basemap credit are already printed on this page. The census line is separate: Source: Qatar Census 2020, National Planning Council.

**Visual:** The distribution map, full Qatar, legend visible.

---

## Slide 12. People per square kilometre

**On the slide:** Same 91 zones, 2020. The legend is persons per km². The map is `population-density-by-zone-2020.jpg`.

**You say:** The darker classes are in central Doha. Large zones in the north and west that hold many people are pale here. A large zone can hold many people and still have few people per square kilometre. Read the classes off the legend. Quote a zone only after you have read its number on the map.

**Visual:** The density map, same extent as the previous slide.

---

## Slide 13. Count and density

**On the slide:** Both maps, side by side. Which map is total population, and which is people per square kilometre?

**You say:** In this pair, the left map is total population. The top class runs to about 314,000 people. The right map is persons per km². The dark colour is a small area in Doha. Let them say which pattern is which. Then point at a large northern zone that is dark on the count and pale on the density. Name that zone only after you read the number off the map.

**Visual:** Both JPEGs on one line, distribution then density, so left is the count and right is persons per km².
