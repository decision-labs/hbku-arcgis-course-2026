# Tuesday: one population map

## Plan

1. Goal: one map of where people live in Qatar in 2020, readable by someone who missed the class.
2. Time: about 75 minutes after the break, 12:55–14:10.
3. Open the Day-02 project already on this machine. The file name is in the steps below.
4. The project already points at the census blocks, the zones, and the jobs folders.
5. Leave every jobs layer off. Leave Join, Calculate Field, and the Analysis tab alone.
6. Turn census blocks and Zone2020 on and off in Contents.
7. Open the attribute table. Find Population on the blocks (6,704 features) and POP_DENS on Zone2020 (91 zones).
8. Colour one field with graduated colours. Darker means more. Choose Population on the blocks, or POP_DENS on the zones.
9. Make your own page with a title, a legend, and the source line, then export it.
10. Done looks like a page a stranger can read: Qatar, 2020, a legend in words, and the source line.

## Open the project

On this machine the folders are on the D: drive. Start in HBKU, then Day-02. Open the case folder named Case Study 1 – Population and Employment Patterns. Inside it, open the folder Qatar_Population_Employment_Analysis_2020.

The shapes live in the Data folder beside that project folder. Census blocks are in `01_Census_Data`. Zones are in `03_Zone_Data`. Jobs are in `02_Economic_Data`.

1. Open File Explorer.
2. Go to `D:\HBKU\Day-02`.
3. Open Case Study 1 – Population and Employment Patterns.
4. Open Qatar_Population_Employment_Analysis_2020.
5. Double-click `Qatar_Population_Employment_Analysis_2020.aprx`.
6. If the window opens on a finished page, click the map view tab above that page.

If this project is already open from the morning demo, start at the next section.

When the map draws, continue if Qatar looks like Qatar: blocks and zones are Qatar National Grid, QND95, metres.

## Turn layers on and off

Contents is the list of layers, usually on the left.

1. If you cannot see the layer list, click the View tab, then click Contents.
2. Find the census blocks layer and the layer named Zone2020.
3. Click the check box on every jobs or economic-sector layer until those layers are off.
4. Click the Zone2020 check box so that layer turns off. The blocks stay on.
5. Click the census blocks check box so the blocks turn off.
6. Click the Zone2020 check box so the zones turn on.
7. Click the check box for the layer you will colour, so that layer is on.
8. Click the check box for the other of those two layers, so that layer is off.

Leave the jobs layers off for the rest of the session.

## Open the attribute table

1. In Contents, right-click the census blocks layer.
2. Click Attribute Table.
3. Scroll right until you see the column Population.
4. Read the feature count at the lower left of the table. It is 6,704.
5. Close the table. Click the X on its tab.
6. In Contents, right-click Zone2020.
7. Click Attribute Table.
8. Scroll right until you see POP_DENS.
9. Find AREA_SQKM in the same table.
10. Read the feature count at the lower left. It is 91.
11. Close the table.

Zone2020 has density and area. It has no population total. The count lives on the blocks, in the column Population.

## Colour one field

Choose one field. On the census blocks, use Population. On Zone2020, use POP_DENS. Darker means more.

1. In Contents, right-click the layer that is turned on.
2. Click Symbology.
3. Click the Primary symbology dropdown.
4. Click Graduated Colors.
5. Click the Field dropdown.
6. Click Population if the layer is the blocks. Click POP_DENS if the layer is Zone2020.
7. Set Normalization to None.
8. Open the Color scheme menu and click a ramp that runs from light to dark.
9. Look at the map. If the dark colours sit on the small numbers, open the Color scheme menu again and click the reverse control at the bottom of that menu.

![Population by zone, Qatar, 2020](../slides/day-01/population-distribution-by-zone-2020.jpg)

![Population density by zone, Qatar, 2020](../slides/day-01/population-density-by-zone-2020.jpg)

10. Click Save on the quick access bar at the top left of the window.

## Make your own page

A finished layout may already be in the project. Leave that page as it is. Build a new page for your map.

1. Click the Insert tab.
2. Click New Layout.
3. In the gallery, click A4 Landscape.
4. On the Insert tab, click Map Frame.
5. Click the map that contains the layer you coloured.
6. Drag a large rectangle on the page, and leave a margin around it.
7. Click the map frame so its handles show.
8. On the Insert tab, click Legend.
9. Drag a rectangle on the page for the legend.
10. On the Insert tab, click Text. If a small menu opens, click Straight Text.
11. Click above the map.
12. Type a title with Qatar and 2020 in it. For the blocks, type: Census blocks, population, Qatar, 2020. For the zones, type: Zones, population density, Qatar, 2020.
13. On the Insert tab, click Text again.
14. Click below the map.
15. Type this line: Source: Qatar Census 2020, National Planning Council.
16. In Contents, under the layer you coloured, click the heading that reads Population or POP_DENS.
17. Click that heading again so you can type.
18. If you mapped Population, type people, or type total population. If you mapped POP_DENS, type people per square kilometre.
19. Press Enter.
20. Click Save.

## Export the page

1. Click the Share tab.
2. Click Export Layout.
3. Set the file type to PDF.
4. Choose a folder you can find again. The project folder is a safe place.
5. Click Export.
6. Open the PDF and read the page once.

If the page is still unfinished near 14:00, watch the export on the instructor screen and finish your file after class.

## If you see a red exclamation mark

A red exclamation mark means Pro lost the folder path. The data is still in the Data folders next to the project. Do not rebuild the analysis.

## You are done when

A stranger can read the page.

- The place is Qatar.
- The year is 2020.
- The legend says people, total population, or people per square kilometre.
- The source line reads: Source: Qatar Census 2020, National Planning Council.
