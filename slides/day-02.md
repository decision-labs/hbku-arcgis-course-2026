theme: Fira, 1
footer: HBKU College of Public Policy
slidenumbers: true
autoscale: true

## 91 zones

The economic-sector layer has 91 zones, for 2020.

`Population_by_Major_Economic_Sectors_by_Zone_2020`

^ The layer in Contents has that name. It is already polygons, one per zone.
^ Total_Econ is the count. The fields ending in _Pct are shares.

---

## The count

`Total_Econ` is economic activity in the zone, as a count.

`Private` is the private-sector count.

^ The other count columns are Government, Governme_1, Mixed, Diplomatic, Non_Profit, and Household.
^ Governme_1 is government establishment or company. The field name is cut off at ten characters.

---

## Percent fields

`Prvt_Pct`, `Govt_Pct`, `GovEst_Pct`, `Mixed_Pct`, `Diplo_Pct`, `NonPrt_Pct`, `Hsehld_Pct`.

The legend for these fields is in percent.

^ The shares are already in the table.
^ Prvt_Pct is the private share.
^ GovEst_Pct is government establishment or company.
^ Govt_Pct is the government share.

---

![left fit](day-02/total-economy-by-zone-2020.jpg)

## Total Economy

Census zones, 2020. The legend is a count.

The top class runs to 312,651.

^ The field is Total_Econ. The legend heading on this page is Total Economy.
^ The darkest class runs from 132,358 to 312,651.
^ Dark colour sits on Doha and on a band north of it. Large zones in the west and south are in the lowest class.
^ The basemap credit is already printed on this page. The census line is separate: Source: Qatar Census 2020, National Planning Council.
^ Zone 57's Total_Econ is 312,651. Point to that zone after you read its label on the map.

---

![left fit](day-02/private-count-by-zone-2020.jpg)

## Private, as a count

Same 91 zones. The legend is the `Private` field.

The top class runs to 310,371.

^ This page is the private-sector count.
^ The darkest class runs from 138,418 to 310,371.
^ Zone 57's Private value is 310,371. Read the zone label on the map before you point.
^ The private share is Prvt_Pct. That legend is in percent.

---

## Counts beside shares

![inline fill](day-02/sector-counts-by-zone-2020.png)![inline fill](day-02/sector-shares-by-zone-2020.png)

The left chart is counts. The right chart is each zone's share, in percent.

^ The left title is Economic Sector Distribution across Qatar's Zones (2020). The vertical axis is a count.
^ The right title is Economic Sector Composition across Qatar's Zones (2020). Each bar runs to 100%.
^ Private is the large share in many zones on the right-hand chart.
^ The right-hand legend spells one sector Governmet. The field in the table is Govt_Pct.
^ The zone numbers on the axis are small. Read a zone's percent from the table.

---

## Zone 57 and zone 21

Zone 57, `Prvt_Pct`: about 99.3%.

Zone 21, `GovEst_Pct`: about 71%.

^ Prvt_Pct for zone 57 reads about 99.3%.
^ GovEst_Pct for zone 21 reads about 71%. That column is government establishment or company.
^ Govt_Pct for zone 21 is about 0.5%. That column is the government share.
^ The case slide says household activity in zone 61 is 100%. In this table, zone 61 Hsehld_Pct is about 1.4%: 60 household out of Total_Econ 4,261.
^ The row at 100% household is zone 98. Total_Econ there is 4.
^ Quote zone 61 from the cell.

---

## Web Mercator

Blocks and zones are QND95, in metres.

The sector polygons were saved in Web Mercator. Pro draws the layers on top of each other.

Do not recalculate area or density on the sector layer. Map the percent fields already in the table.

^ QND95 is the grid on the census layers. Distance on that grid is in metres.
^ The sector file is WGS 1984 Web Mercator Auxiliary Sphere.
^ The shapes line up on screen. Area from the sector polygons is a Web Mercator area.
^ Shape__Are and Shape__Len are on the table. Leave those two fields.
^ Map the percent fields that are already on the table.

---

## ZONE_NO

`ZONE_NO` is the join key. It is numeric on both zone layers. Both layers have 91 rows.

`MUNICIPAL_` is one character wide. Do not join on `MUNICIPAL_`.

^ The values in MUNICIPAL_ are a single character, 1 through 8.
^ The sector shapefile is already one polygon per zone.

---

![left fit](day-02/population-economic-activity-scatter-2020.jpg)

## R² = 0.9453

The case analysis reports this figure for population and economic activity.

The chart prints R2 = 0.95.

^ The x-axis is population in persons. The y-axis is Total Economy.
^ 0.9453 is the figure on the case slide. The chart rounds the label to 0.95.
^ Zones 57, 56, 55, and 71 rank at the top for both population and economic activity in that analysis.
^ The figure is 2020 zone aggregates. It does not show cause.

---

## 2020 zone aggregates

- The year is 2020.
- Each number is a zone total.
- The relationship does not show cause.

^ These are the limits on that R².
^ A zone total is one number for the whole zone.
^ The line on the chart is a fit to those 91 points.

---

## Two counts

![inline fill](day-02/total-economy-by-zone-2020.jpg)![inline fill](day-02/private-count-by-zone-2020.jpg)

Which legend is Total Economy, and which is Private?

^ In this pair, the left map is Total Economy. The top class runs to 312,651.
^ The right map is Private. The top class runs to 310,371.
^ Both legends are counts.
^ Prvt_Pct is the percent field. Its legend is in percent.
^ Let them say which pattern is which. Then point at a large western zone that is pale on both.
