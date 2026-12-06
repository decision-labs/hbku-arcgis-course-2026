# Day 2 script

Wednesday session, the second teaching day. The Deckset file is `slides/day-02.md`. Lines that start with `^` in that file are the speaker notes. This page is the same talk, in the same order. Map clicks are in the workbook.

---

## Slide 1. 91 zones

**On the slide:** The economic-sector layer has 91 zones, for 2020. The layer name is `Population_by_Major_Economic_Sectors_by_Zone_2020`.

**You say:** The layer in Contents has that name. It is already polygons, one per zone. Total_Econ is the count. The fields ending in _Pct are shares.

**Visual:** The layer name, as it appears in Contents. No map on this slide.

---

## Slide 2. The count

**On the slide:** `Total_Econ` is economic activity in the zone, as a count. `Private` is the private-sector count.

**You say:** The other count columns are Government, Governme_1, Mixed, Diplomatic, Non_Profit, and Household. Governme_1 is government establishment or company. The field name is cut off at ten characters.

**Visual:** The two field names. A sketch of the table header is enough until you have a screenshot.

---

## Slide 3. Percent fields

**On the slide:** `Prvt_Pct`, `Govt_Pct`, `GovEst_Pct`, `Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`. The legend for these fields is in percent.

**You say:** The shares are already in the table. Prvt_Pct is the private share. GovEst_Pct is government establishment or company. Govt_Pct is the government share.

**Visual:** The seven field names, then the word percent.

---

## Slide 4. Total Economy

**On the slide:** Census zones, 2020. The legend is a count. The top class runs to 312,651. The map is `total-economy-by-zone-2020.jpg`.

**You say:** The field is Total_Econ. The legend heading on this page is Total Economy. The darkest class runs from 132,358 to 312,651. Dark colour sits on Doha and on a band north of it. Large zones in the west and south are in the lowest class. The basemap credit is already printed on this page. The census line is separate: Source: Qatar Census 2020, National Planning Council. Zone 57's Total_Econ is 312,651. Point to that zone after you read its label on the map.

**Visual:** The Total Economy map, full Qatar, legend visible.

---

## Slide 5. Private, as a count

**On the slide:** Same 91 zones. The legend is the `Private` field. The top class runs to 310,371. The map is `private-count-by-zone-2020.jpg`.

**You say:** This page is the private-sector count. The darkest class runs from 138,418 to 310,371. Zone 57's Private value is 310,371. Read the zone label on the map before you point. The private share is Prvt_Pct. That legend is in percent.

**Visual:** The Private count map, same extent as the previous slide, legend visible.

---

## Slide 6. Counts beside shares

**On the slide:** Both charts. The left chart is counts. The right chart is each zone's share, in percent.

**You say:** The left title is Economic Sector Distribution across Qatar's Zones (2020). The vertical axis is a count. The right title is Economic Sector Composition across Qatar's Zones (2020). Each bar runs to 100%. Private is the large share in many zones on the right-hand chart. The right-hand legend spells one sector Governmet. The field in the table is Govt_Pct. The zone numbers on the axis are small. Read a zone's percent from the table.

**Visual:** `sector-counts-by-zone-2020.png` then `sector-shares-by-zone-2020.png`, on one line, so left is counts and right is percent.

---

## Slide 7. Zone 57 and zone 21

**On the slide:** Zone 57, `Prvt_Pct`: about 99.3%. Zone 21, `GovEst_Pct`: about 71%.

**You say:** Prvt_Pct for zone 57 reads about 99.3%. GovEst_Pct for zone 21 reads about 71%. That column is government establishment or company. Govt_Pct for zone 21 is about 0.5%. That column is the government share. The case slide says household activity in zone 61 is 100%. In this table, zone 61 Hsehld_Pct is about 1.4%: 60 household out of Total_Econ 4,261. The row at 100% household is zone 98. Total_Econ there is 4. Quote zone 61 from the cell.

**Visual:** The two zone lines. No chart on this slide. The numbers are the table, checked against the case slide.

---

## Slide 8. Web Mercator

**On the slide:** Blocks and zones are QND95, in metres. The sector polygons were saved in Web Mercator. Pro draws the layers on top of each other. Do not recalculate area or density on the sector layer. Map the percent fields already in the table.

**You say:** QND95 is the grid on the census layers. Distance on that grid is in metres. The sector file is WGS 1984 Web Mercator Auxiliary Sphere. The shapes line up on screen. Area from the sector polygons is a Web Mercator area. Shape__Are and Shape__Len are on the table. Leave those two fields. Map the percent fields that are already on the table.

**Visual:** The words QND95 and Web Mercator. A screenshot of the layer's coordinate system, once you have it from the project.

---

## Slide 9. ZONE_NO

**On the slide:** `ZONE_NO` is the join key. It is numeric on both zone layers. Both layers have 91 rows. `MUNICIPAL_` is one character wide. Do not join on `MUNICIPAL_`.

**You say:** The values in MUNICIPAL_ are a single character, 1 through 8. The sector shapefile is already one polygon per zone.

**Visual:** The two field names, with the width of MUNICIPAL_ marked as one character.

---

## Slide 10. R² = 0.9453

**On the slide:** The case analysis reports this figure for population and economic activity. The chart prints R2 = 0.95. The chart is `population-economic-activity-scatter-2020.jpg`.

**You say:** The x-axis is population in persons. The y-axis is Total Economy. 0.9453 is the figure on the case slide. The chart rounds the label to 0.95. Zones 57, 56, 55, and 71 rank at the top for both population and economic activity in that analysis. The figure is 2020 zone aggregates. It does not show cause.

**Visual:** The scatter chart, with the R2 = 0.95 label visible.

---

## Slide 11. 2020 zone aggregates

**On the slide:**

- The year is 2020.
- Each number is a zone total.
- The relationship does not show cause.

**You say:** These are the limits on that R². A zone total is one number for the whole zone. The line on the chart is a fit to those 91 points.

**Visual:** The three lines. No map on this slide.

---

## Slide 12. Two counts

**On the slide:** Both maps. Which legend is Total Economy, and which is Private?

**You say:** In this pair, the left map is Total Economy. The top class runs to 312,651. The right map is Private. The top class runs to 310,371. Both legends are counts. Prvt_Pct is the percent field. Its legend is in percent. Let them say which pattern is which. Then point at a large western zone that is pale on both.

**Visual:** Both maps on one line, Total Economy then Private, so left is the total count and right is the private count.
