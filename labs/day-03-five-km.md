# Thursday: outside 5 km

## Plan

1. Goal: one page of census blocks outside 5 km of a mapped healthcare facility in Qatar, 2020, readable by someone who missed the class.
2. Time: the map is 10:50–12:15. The three sentences are 12:30–13:15.
3. Open `Healthcare.aprx` in Day-04. The path is in the steps below.
4. Turn Healthcare_Facilities and CensusBlocks_Outside_5km on. Turn CensusBlocks_5km_Clip off. Leave the Analysis tab alone.
5. Read 2,254,665 (79.2%) and 591,453 (20.8%) in the summary tables.
6. Make a page with a title, a legend, the source line, and a line that the 5 km distance is straight-line. Export it.
7. If those layers show a red exclamation mark, skip to the JPEG section. Leave the buffer as it is.
8. Write the three sentences at the end.

## Open the project

On this machine the folders are on the D: drive.

1. Open File Explorer.
2. Go to `D:\HBKU\Day-04`.
3. Open Healthcare.
4. Double-click `Healthcare.aprx`.
5. If the window opens on a finished page, click the Map tab above that page.

If this project is already open from the demo, start at the next section.

## Turn on the outside layer

Contents is the list of layers, usually on the left.

1. If you cannot see the layer list, click the View tab, then click Contents.
2. Find Healthcare_Facilities. Click the box so that layer is on.
3. Find CensusBlocks_Outside_5km. Click the box so that layer is on.
4. Find CensusBlocks_5km_Clip. Click the box so that layer is off.
5. Leave Healthcare_5km_Buffer on.
6. Leave these off: PHCC_HMC, PHCC_PHCC, Census Blocks_2020, CensusBlock_Centroids, and Zone2020.

![Healthcare facilities, Qatar](../slides/day-03/facilities.jpg)

## Read the two figures

The within figure is 2,254,665 people, 79.2%. The outside figure is 591,453 people, 20.8%. The total in this estimate is 2,846,118. Census 2020.

1. In Contents, find Standalone Tables. If the heading is collapsed, click the arrow beside it.
2. Right-click Healthcare_5km_Pop_Summary.
3. Click Open.
4. Find 2,254,665.
5. Close the table. Click the X on its tab.

![Census blocks within 5 km of a mapped healthcare facility, Qatar, 2020](../slides/day-03/within-5km.jpg)

6. Right-click Healthcare_Outside5km_Summary.
7. Click Open.
8. Find 591,453.
9. Close the table.

![Census blocks outside 5 km of a mapped healthcare facility, Qatar, 2020](../slides/day-03/outside-5km.jpg)

## Make your own page

A finished layout may already be in the project. Leave that page as it is. Build a new page for the outside blocks.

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
12. Type this title: Census blocks outside 5 km of a mapped healthcare facility, Qatar, 2020.
13. On the Insert tab, click Text again.
14. Click below the map.
15. Type this line: Source: Qatar Census 2020, National Planning Council.
16. On the Insert tab, click Text again.
17. Click below the source line.
18. Type this line: The 5 km distance is straight-line.
19. In Contents, under CensusBlocks_Outside_5km, click the heading that reads Population.
20. Click that heading again so you can type.
21. Type people.
22. Press Enter.
23. Click Save.

## Export the page

1. Click the Share tab.
2. Click Export Layout.
3. Set the file type to PDF.
4. Choose a folder you can find again. The Healthcare folder is a safe place.
5. Click Export.
6. Open the PDF and read the page once.

If the page is still unfinished near 12:15, watch the export on the instructor screen and finish the file after the break.

## If the layers are red

Use this section when Healthcare_Facilities or CensusBlocks_Outside_5km will not draw. Leave the buffer as it is.

1. Open File Explorer.
2. Go to `D:\HBKU\Day-04\Healthcare`.
3. Open `Census blocks outside the 5 km buffer.jpg`.
4. The points are the mapped facilities. The coloured blocks are census blocks outside the 5 km buffer.
5. Write the three sentences at the end of this workbook. Include the straight-line limit and the incomplete facility list.

The within figure is 2,254,665 people (79.2%). The outside figure is 591,453 people (20.8%). The 5 km distance is straight-line. The 42 mapped facilities may not include every public or private clinic in Qatar.

## Three sentences

Write three sentences. Use 2,254,665 (79.2%) and 591,453 (20.8%). One sentence says the 5 km distance is straight-line. One sentence says the 42 mapped facilities may not be every clinic in Qatar.

1. _______________________________________________

2. _______________________________________________

3. _______________________________________________

## If you see a red exclamation mark

A red exclamation mark means ArcGIS Pro lost the folder path. Census Blocks_2020 points at `../../Day-03/Case study-02/data/Census_Data`. Zone2020 points at `../../Day-03/Case study-02/data/Zone/Zone`. Day-02, Day-03, and Day-04 have to sit as sibling folders. Facilities live in Healthcare.gdb, with the outside-5 km layer and the summary tables. If the geodatabase fails, the JPEGs remain.

## You are done when

If you exported a page, a stranger can read it.

- The place is Qatar and the year is 2020.
- The map shows census blocks outside 5 km, and the facilities.
- The legend says people.
- The source line reads: Source: Qatar Census 2020, National Planning Council.
- A line on the page says the 5 km distance is straight-line.
- The three sentences use 2,254,665 (79.2%) and 591,453 (20.8%), and they include the straight-line limit and the incomplete facility list.

If you used the JPEG, the three sentences are enough. Same figures, same two limits.
