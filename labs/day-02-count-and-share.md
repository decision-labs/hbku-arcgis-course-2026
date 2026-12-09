# Wednesday: a count and a share

## Plan

1. Goal: a map of `Prvt_Pct` for Qatar in 2020, legend in percent, after you have coloured `Total_Econ` and read one zone in the table.
2. Time: the lab blocks, about 10:40–12:00 and 12:15–13:15.
3. Open the same project as the population map. The file name is in the steps below.
4. The economic-sector layer is already polygons. Colour that layer. Do not add a join.
5. Leave Calculate Field, Calculate Geometry, and the Analysis tab alone.
6. Turn the economic-sector layer on. Open the table. Find `Total_Econ` and `Prvt_Pct`.
7. Colour `Total_Econ` with graduated colours. Look at the map. Then colour `Prvt_Pct`. The legend for `Prvt_Pct` is in percent.
8. Look up zone 57, zone 21, or zone 61 and write the percent from the cell.
9. Make a page for the `Prvt_Pct` map, with a title, a legend, and the source line, then export it.
10. Write three sentences on what the count shows, what the share shows, and one limit.

## Open the project

On this machine the folders are on the D: drive. Start in HBKU, then Day-02. Open the case folder named Case Study 1 – Population and Employment Patterns. Inside it, open the folder Qatar_Population_Employment_Analysis_2020.

The shapes live in the Data folder beside that project folder. Census blocks are in `01_Census_Data`. Zones are in `03_Zone_Data`. The economic-sector shapefile is in `02_Economic_Data`.

1. Open File Explorer.
2. Go to `D:\HBKU\Day-02`.
3. Open Case Study 1 – Population and Employment Patterns.
4. Open Qatar_Population_Employment_Analysis_2020.
5. Double-click `Qatar_Population_Employment_Analysis_2020.aprx`.
6. If the window opens on a finished page, click the map view tab above that page.

If this project is already open, start at the next section.

## Turn on the economic-sector layer

Contents is the list of layers, usually on the left.

1. If you cannot see the layer list, click the View tab, then click Contents.
2. Find the layer named `Population_by_Major_Economic_Sectors_by_Zone_2020`.
3. Click its check box so the layer is on.
4. Click the census blocks check box so the blocks are off.

This layer is Web Mercator. Blocks and zones are QND95, in metres. Use the percent fields. Do not recalculate area.

## Open the attribute table

1. In Contents, right-click `Population_by_Major_Economic_Sectors_by_Zone_2020`.
2. Click Attribute Table.
3. Scroll right until you see `Total_Econ`.
4. Scroll until you see `Prvt_Pct` in the same table.
5. Find `ZONE_NO` in the same table.
6. Read the feature count at the lower left of the table. It is 91.
7. Leave the table open.

`Total_Econ` is a count. `Prvt_Pct` is a percent. `GovEst_Pct` and `Hsehld_Pct` are percents too.

## Colour Total_Econ

Darker means a higher count. Look at this map before you change the field. The next section replaces these colours.

1. In Contents, right-click `Population_by_Major_Economic_Sectors_by_Zone_2020`.
2. Click Symbology.
3. Click the Primary symbology dropdown.
4. Click Graduated Colors.
5. Click the Field dropdown.
6. Click `Total_Econ`.
7. Set Normalization to None.
8. Open the Color scheme menu and click a ramp that runs from light to dark.
9. Look at the map. If the dark colours sit on the small numbers, open the Color scheme menu again and click the reverse control at the bottom of that menu.

![Total economy by zone, Qatar, 2020](../slides/day-02/total-economy-by-zone-2020.jpg)

10. Click Save on the quick access bar at the top left of the window.

## Colour Prvt_Pct

The legend for this field is in percent. Changing the field replaces the `Total_Econ` colours on this layer.

1. In the Symbology pane, click the Field dropdown.
2. Click `Prvt_Pct`.
3. Set Normalization to None.
4. Open the Color scheme menu and click a ramp that runs from light to dark.
5. Look at the map. If the dark colours sit on the small numbers, open the Color scheme menu again and click the reverse control at the bottom of that menu.

![Sector counts by zone, Qatar, 2020](../slides/day-02/sector-counts-by-zone-2020.png)

![Sector shares by zone, Qatar, 2020](../slides/day-02/sector-shares-by-zone-2020.png)

6. Click Save.

## Read one zone

Pick one zone: 57, 21, or 61. Read the percent in the cell. Write that number down.

1. If the table is closed, right-click the economic-sector layer and click Attribute Table.
2. Click the `ZONE_NO` column heading so the rows sort.
3. If the zone numbers run the wrong way, click the `ZONE_NO` heading again.
4. Scroll to zone 57, zone 21, or zone 61.
5. For zone 57, read `Prvt_Pct`.
6. For zone 21, read `GovEst_Pct`.
7. For zone 61, read `Hsehld_Pct`.
8. Write the number in the cell.

Zone 57 `Prvt_Pct` is about 99.3%. Zone 21 `GovEst_Pct` is about 71%. The case slide says zone 61 household is 100%. Write the `Hsehld_Pct` cell.

9. Close the table. Click the X on its tab.

## Make the page

A finished layout may already be in the project. Leave that page as it is. Build a new page for the `Prvt_Pct` map.

1. Click the Insert tab.
2. Click New Layout.
3. In the gallery, click A4 Landscape.
4. On the Insert tab, click Map Frame.
5. Click the map that contains the economic-sector layer.
6. Drag a large rectangle on the page, and leave a margin around it.
7. Click the map frame so its handles show.
8. On the Insert tab, click Legend.
9. Drag a rectangle on the page for the legend.
10. On the Insert tab, click Text. If a small menu opens, click Straight Text.
11. Click above the map.
12. Type this title: Private sector's share of economic activity, Qatar, 2020.
13. On the Insert tab, click Text again.
14. Click below the map.
15. Type this line: Source: Qatar Census 2020, National Planning Council.
16. In Contents, under the economic-sector layer, click the heading that reads `Prvt_Pct`.
17. Click that heading again so you can type.
18. Type: private sector's share, percent.
19. Press Enter.
20. Click Save.

## Export the page

1. Click the Share tab.
2. Click Export Layout.
3. Set the file type to PDF.
4. Choose a folder you can find again. The project folder is a safe place.
5. Click Export.
6. Open the PDF and read the page once.

## Three sentences

Write three sentences.

1. Where `Total_Econ` is high, and that the legend is a count.
2. The percent you wrote down for zone 57, 21, or 61, and the field name.
3. One limit: the year is 2020, the number is a zone total, or the relationship does not show cause.

## If you see a red exclamation mark

A red exclamation mark means the folder path is broken. The data is still in the Data folders next to the project. Do not rebuild the analysis.

## You are done when

- The place is Qatar and the year is 2020.
- The map on the page is `Prvt_Pct`.
- The legend says private sector's share, percent.
- The source line reads: Source: Qatar Census 2020, National Planning Council.
- You have the percent from one zone, read from the table.
- You have three sentences.
