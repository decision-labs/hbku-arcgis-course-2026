# Doha schools: nearest distance

## Plan

1. Goal: one page of mean nearest-school distance by zone in Doha Municipality, with public and private schools on the map, readable by someone who missed the class.
2. Time: about 75 minutes for the page, then the three sentences.
3. Open the schools project in Day-03. The file name is in the steps below.
4. Turn on Doha_Public_Schools, Doha_Private_Schools, and Doha_Zones_School_Access. Leave road networks off. Leave the Analysis tab alone.
5. In the zone table, read Zone 50, Zone 57, and Zone 58.
6. Colour NEAR_DIST with graduated colours. Darker means farther.
7. Make a page with a title, a legend in metres, the source line, and a line that the distance is a straight line. Export it.
8. If those layers show a red exclamation mark, skip to the JPEG section. Do not rebuild the 35,221 points.
9. Write the three sentences at the end.

## Open the project

On this machine the folders are on the D: drive. The project folder is named Spatial Distribution and Accessibility of Educational Facilities.

The school points, the residential points, and Doha_Zones_School_Access live in the geodatabase beside the project file. They are not shapefiles in Case study-02.

1. Open File Explorer.
2. Go to `D:\HBKU\Day-03`.
3. Open Spatial Distribution and Accessibility of Educational Facilities.
4. Double-click `Spatial Distribution and Accessibility of Educational Facilities.aprx`.
5. If the window opens on a finished page, click the Map tab above that page.

If this project is already open from the demo, start at the next section.

Leave `D:\HBKU\Day-03\Case study-02\data` alone. That folder holds a road network and municipality tables. This map does not use them.

The layer name in the project file is Doha_Zones_School_Access. The field is NEAR_DIST.

## Turn on schools and the zone layer

Contents is the list of layers, usually on the left.

1. If you cannot see the layer list, click the View tab, then click Contents.
2. Find Doha_Public_Schools. Click the box so that layer is on.
3. Find Doha_Private_Schools. Click the box so that layer is on.
4. Find Doha_Zones_School_Access. Click the box so that layer is on.
5. Find road networks. Click the box so that layer is off.
6. Click these off if they are on: Doha_Petrol_Stations, Doha_Residential_Points, Doha_Residential_Landuse, Doha_Public_Schools_KD, Doha_Private_Schools_KD, and Doha_All_Schools_KD.

Public schools are red on the finished export. Private schools are blue. Doha_Zones_School_Access is the zone colour.

![Public and private schools, Doha](../slides/day-04/public-private-schools-doha.jpg)

If the zones stay as empty outlines, drag Doha_Zones_School_Access above Doha_Zones in Contents.

## Read three zones

NEAR_DIST on this layer is the mean straight-line distance, in metres, from the residential points in the zone to the nearest school. Join_Count is the number of residential points joined to the zone.

1. In Contents, right-click Doha_Zones_School_Access.
2. Click Attribute Table.
3. Scroll until you see ZONE_NO, NEAR_DIST, and Join_Count.
4. Read the feature count at the lower left of the table. It is 57.
5. Click the ZONE_NO heading so the rows sort.
6. Find Zone 50. NEAR_DIST is 1,522.53. Join_Count is 3,320. If a cell differs, write down the cell.
7. Find Zone 57. NEAR_DIST is 10,941.88. Join_Count is 1. That mean is one residential point.
8. Find Zone 58. NEAR_DIST is null. Null is empty. It is not zero metres. Zone 58 has no residential points.
9. Close the table. Click the X on its tab.

The table also has a Population column. Leave it. The field you colour is NEAR_DIST.

## Colour NEAR_DIST

Darker means a longer mean distance.

1. In Contents, right-click Doha_Zones_School_Access.
2. Click Symbology.
3. Click the Primary symbology dropdown.
4. Click Graduated Colors.
5. Click the Field dropdown.
6. Click NEAR_DIST.
7. Set Normalization to None.
8. Open the Color scheme menu and click a ramp that runs from light to dark.
9. Look at the map. If the dark colours sit on the small numbers, open the Color scheme menu again and click the reverse control at the bottom of that menu.

The layer may already be drawn this way. Check the field. It has to be NEAR_DIST.

Darker means a longer mean distance.

![Mean nearest-school distance by zone, Doha](../slides/day-04/mean-nearest-school-distance-doha.jpg)

10. Click Save on the quick access bar at the top left of the window.

## Make your own page

A finished layout may already be in the project. Leave that page as it is. Build a new page.

1. Click the Insert tab.
2. Click New Layout.
3. In the gallery, click A4 Landscape.
4. On the Insert tab, click Map Frame.
5. Click the map named Map.
6. Drag a large rectangle on the page, and leave a margin around it.
7. Click the map frame so its handles show.
8. On the Insert tab, click Legend.
9. Drag a rectangle on the page for the legend.
10. On the Insert tab, click Text. If a small menu opens, click Straight Text.
11. Click above the map.
12. Type this title: Mean nearest-school distance by zone, Doha.
13. On the Insert tab, click Text again.
14. Click below the map.
15. Type this line: Source: Qatar GISnet, GIS Center, Ministry of Municipality. Residential land use: Ministry of Municipality.
16. On the Insert tab, click Text again.
17. Click below the source line.
18. Type this line: The distance is a straight line.
19. In Contents, under Doha_Zones_School_Access, click the heading that reads NEAR_DIST.
20. Click that heading again so you can type.
21. Type mean distance to the nearest school, metres.
22. Press Enter.
23. Click Save.

## Export the page

1. Click the Share tab.
2. Click Export Layout.
3. Set the file type to PDF.
4. Choose a folder you can find again. The project folder is a safe place.
5. Click Export.
6. Open the PDF and read the page once.

## If the layers are red

Use this section when Doha_Public_Schools, Doha_Private_Schools, or Doha_Zones_School_Access will not draw. Leave the points as they are. Do not rebuild 35,221 residential points, and do not run Near.

1. Open File Explorer.
2. Go to `D:\HBKU\Day-03\Spatial Distribution and Accessibility of Educational Facilities`.
3. Open `Spatial Distribution of Public and Private Schools in Doha.jpg`. Red is public. Blue is private.
4. Open the JPEG whose name starts with Average Residential Distance. The legend is mean distance to the nearest school, in metres. The darkest class runs from 4,243.16 m to 10,941.88 m.
5. Write the three sentences at the end of this workbook.

Within 400 m: 16,913 points (48.02%). Beyond 400 m: 18,308 points (51.98%). The distance is a straight line. Zone 57's mean is one residential point. Zone 50 has 3,320 points, mean 1,522.53 m. Zone 58 is null, not zero.

## If you see a red exclamation mark

A red exclamation mark means ArcGIS Pro lost the folder path. The school points, the residential points, and Doha_Zones_School_Access are in `Spatial Distribution and Accessibility of Educational Facilities.gdb`, next to the project file. If the geodatabase fails, the two JPEGs in that same folder are the map.

## You are done when

A stranger can read the page.

- The place is Doha.
- The legend is mean distance to the nearest school, in metres.
- Public and private schools are on the map.
- The source line names Qatar GISnet, the GIS Center, Ministry of Municipality, and residential land use from the Ministry of Municipality.
- A line on the page says the distance is a straight line.
- You have read Zone 50 (3,320 points), Zone 57 (1 point), and Zone 58 (null).

If you used the JPEGs, the three sentences are enough. Same figures, same limits.

## Three sentences

Write three sentences. Use 16,913 (48.02%) and 18,308 (51.98%). One sentence says the distance is a straight line. One sentence says Zone 57's mean is one residential point, and Zone 50 has 3,320 points.

1. _______________________________________________

2. _______________________________________________

3. _______________________________________________
