# Tuesday: one population map

Numbered Day 1 exercise steps are on the course site under **Day 1 → Exercise**. This file is **Lab B** (population map) only. Lab A is Exercises 1–6 before lunch.

## Plan

1. Goal: one map of where people live in Qatar in 2020, readable by someone who missed the class.
2. Time: after the short afternoon concepts block (Lab B on the slides).
3. Use the **Day 1 start pack** (datasets or full package). Do not open a solution `.aprx`.
4. Add census blocks and zones.
5. In Contents, leave census-blocks-2020 and census-zones-2020 checked (turn other layers off).
6. Open the attribute table. Find `Population` on the blocks (6,704 features) and `Dens_2020` on the zones shapefile (91 zones; FGDB/GPKG uses `Density_2020`).
7. Colour one field with graduated colours. Darker means more.
8. Make your own page with a title, a legend, and the source line, then export it.
9. Done looks like a clear page you can share: Qatar, 2020, a legend in words, and the source line.

## Open the data

1. Download the Day 1 start package from the course site or Google Drive (Data page).
2. Unzip it wherever you keep course files. The root folder inside the package is named `Day-01`.
3. Open File Explorer and go to your `Day-01` folder.
4. Read `START-HERE.txt` if it is present.
5. Open ArcGIS Pro → create a **new blank** map project.
6. Add these layers from `Data\` inside `Day-01` (**shapefile — primary**):
   - `Data\blocks\census-blocks-2020.shp`
   - `Data\zones\census-zones-2020.shp`

Optional: Add Data → `Data\day01.gdb` → `blocks` / `zones` (full field names). Matching `.gpkg` / `.geojson` copies are optional.

When the map draws, continue if Qatar looks like Qatar. Blocks and zones in this pack use Qatar National Grid, QND95 (EPSG:2932), metres.

If you only downloaded **start datasets** (no `Day-01` folder), create a blank project and add `blocks/census-blocks-2020.shp` and `zones/census-zones-2020.shp` (or `day01.gdb` → `blocks` / `zones`).

## Turn layers on and off

Contents is the list of layers, usually on the left.

1. If you cannot see the layer list, click the View tab, then click Contents.
2. Find **census-blocks-2020** and **census-zones-2020**.
3. Leave those two checked. Turn other layers off (points, roads, basemap, or anything left from earlier exercises).

## Open the attribute table

1. In Contents, right-click the census blocks layer.
2. Click Attribute Table.
3. Scroll until you see the column `Population`.
4. Read the feature count at the lower left of the table. It is 6,704.
5. Close the table.
6. In Contents, right-click the zones layer.
7. Click Attribute Table.
8. Find `Dens_2020` and `Area_SqKM` on the shapefile (`Density_2020` if you loaded `day01.gdb` / GeoPackage).
9. Read the feature count. It is 91.
10. Close the table.

Blocks carry the count in `Population`. Zones carry density (`Dens_2020` / `Density_2020`, people per square kilometre) and `Area_SqKM`. Join key later in the week: blocks `ZONENO2020` ↔ zones `ZONE_NO`.

## Colour one field

Choose one field. On the census blocks, use `Population`. On the zones, use `Dens_2020` (shapefile) or `Density_2020` (FGDB). Darker means more.

1. In Contents, right-click the layer you will colour (`census-blocks-2020` or `census-zones-2020`).
2. Click **Symbology**.

![Contents: right-click census-zones-2020 with Symbology highlighted](../site/public/slides/day-01/ui/symbology-right-click.png)

3. In the Symbology pane, open the **Primary symbology** dropdown (often shows Single Symbol).
4. Choose **Graduated Colors**.

![Symbology pane: Primary symbology menu with Graduated Colors hovered](../site/public/slides/day-01/ui/symbology-graduated-colors.png)

5. Click the **Field** dropdown.
6. Click `Population` if the layer is the blocks. Click `Dens_2020` (or `Density_2020`) if the layer is the zones.

![Symbology pane Graduated Colors: Field dropdown with Population hovered](../site/public/slides/day-01/ui/symbology-field-population.png)

7. Set Normalization to None.
8. Set **Method** to **Quantile**.
9. Set **Classes** to **9** (blocks).
10. Open the Color scheme menu and click a light-to-dark sequential ramp (tan → purple works).
11. Look at the map. If the dark colours sit on the small numbers, open the Color scheme menu again and click the reverse control at the bottom of that menu.
12. Check your blocks setup against this finished pane (Graduated Colors, Population, None, Quantile, 9 classes):

![Finished Symbology for census-blocks-2020: Graduated Colors, Population, Quantile, 9 classes](../site/public/slides/day-01/ui/symbology-graduated-population-result.png)

![Population by zone, Qatar, 2020](../slides/day-01/population-distribution-by-zone-2020.jpg)

![Population density by zone, Qatar, 2020](../slides/day-01/population-density-by-zone-2020.jpg)

13. Click Save on the quick access bar at the top left of the window.

## Make your own page

Do not rely on a finished layout from a solution project. Build a new page for your map.

1. Click the **Insert** tab.
2. Click **New Layout**.
3. In the gallery, click **A4 Landscape** (Letter Landscape is fine if that is what you see).

![Insert tab: New Layout gallery with ANSI Portrait and Landscape sizes](../site/public/slides/day-01/ui/insert-new-layout.png)

4. Still on the **Insert** tab: click **Map Frame**.
5. Choose the map (not **None**) — use the thumbnail with the current extent if shown.
6. Click-drag a rectangle on the layout page to place the frame.

![Insert tab: Map Frame dropdown with Default Extent, Map at current scale, and None](../site/public/slides/day-01/ui/insert-map-frame.png)

7. Still on **Insert**, in the **Map Surrounds** group: **Insert** → **Legend** (click to place).
8. **Insert** → **North Arrow**.
9. **Insert** → **Scale Bar**.

![Insert tab Map Surrounds: North Arrow, Scale Bar, and Legend](../site/public/slides/day-01/ui/insert-map-surrounds.png)

10. Still on **Insert**, in **Graphics and Text**: click **Straight Text** (large **A**) or **Rectangle Text** (**A** in a box).
11. Click on the layout above the map.
12. Type a short policy title with Qatar and 2020. Blocks: Census blocks, population, Qatar, 2020. Zones: Zones, population density, Qatar, 2020.

![Insert tab Graphics and Text: Rectangle Text, Straight Text, Dynamic Text, and Picture](../site/public/slides/day-01/ui/insert-graphics-text.png)

13. Same text tool: click below the map.
14. Type: Source: Qatar Census 2020, National Planning Council.
15. Add a custom legend title in the **Element** pane.
16. Select the **Legend** on the layout (or in Contents).
17. Open the **Element** pane (right-click **Legend** → **Properties** if needed).
18. Under Legend options: check Title **Show**, type a short custom title (e.g. Total Population).

![Element Legend Options: Title Show checked with text Total Population; layout legend shows that title](../site/public/slides/day-01/ui/legend-element-title.png)

19. Optional: to rename the layer heading under that title, in Contents under the Map Frame / Map, right-click the coloured layer → **Properties** → **General** → edit **Name** (e.g. Census Blocks 2020).

![Layer Properties General Name set to Census Blocks 2020; layout legend layer heading matches](../site/public/slides/day-01/ui/legend-layer-name.png)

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

A red exclamation mark means ArcGIS Pro lost the folder path. In ArcGIS Pro, browse to your unzipped `Day-01\Data\` folder and add the shapefile (or `day01.gdb`) again. Do not open the solution package to “fix” paths.

## You are done when

The page is clear and ready to share.

- The place is Qatar.
- The year is 2020.
- The legend has a short custom title (Element → Title **Show**, e.g. Total Population).
- The source line reads: Source: Qatar Census 2020, National Planning Council.
