# Day 3 script

The Deckset file is `slides/day-03.md`. Lines that start with `^` in that file are the speaker notes. This page is the same talk, in the same order. Map clicks are in the workbook.

---

## Slide 1. 27 PHCC health centres and 15 HMC facilities

**On the slide:** 27 PHCC health centres and 15 HMC facilities. 42 mapped facilities. Red is HMC. Blue is PHCC. These 42 facilities may not include every public or private clinic in Qatar. The facility map is on the right.

**You say:** The layer is Healthcare_Facilities. The outlines are Zone2020. Red points are HMC. Blue points are PHCC. The points concentrate around Doha. These 42 facilities may not include every public or private clinic in Qatar.

**Visual:** `facilities.jpg` on the right. Red HMC, blue PHCC, zone outlines.

---

## Slide 2. 5,000 metres

**On the slide:** The buffer is straight-line distance on the map. Road distance, travel time, beds, and capacity are separate measures.

**You say:** A 5 km buffer on this map is a circle of 5,000 metres. The distance is a straight line from each mapped facility. Road distance is separate. Travel time is separate. Beds and capacity are separate.

**Visual:** The distance, then the three other measures. No map on this slide.

---

## Slide 3. Area-weighted from census blocks

**On the slide:** A block split by the circle adds population in proportion to its area. The figures are from Census 2020.

**You say:** Pop_5km is the share of a block inside the circle. Pop_Outside is the share outside. The totals on the next slide are those sums. The figures are already in the project.

**Visual:** The two field names, Pop_5km and Pop_Outside. No new map.

---

## Slide 4. 2,846,118 people

**On the slide:** Within 5 km: 2,254,665 (79.2%). Outside 5 km: 591,453 (20.8%).

**You say:** The total is the Census 2020 population in this estimate. 79.2% is inside the straight-line buffer. 20.8% is outside it. The next two maps show those two groups of blocks.

**Visual:** The total as the heading, then the two shares.

---

## Slide 5. Inside the buffer

**On the slide:** Census blocks clipped to 5 km, coloured by Pop_5km. 2,254,665 people. The map is `within-5km.jpg`.

**You say:** The circles are the 5 km buffers. The points are Healthcare_Facilities. Pop_5km is the area-weighted population inside the circle. The legend title on this export is Pop_5km. Read a class from the legend before you quote a colour.

**Visual:** The within-5 km export, circles and facilities visible, legend readable.

---

## Slide 6. Outside the buffer

**On the slide:** Census blocks outside 5 km, coloured by Population. The area-weighted total outside is 591,453 people. The map is `outside-5km.jpg`.

**You say:** The layer is CensusBlocks_Outside_5km. The points are Healthcare_Facilities. This export colours the Population field. Pop_Outside is the area-weighted share on the same blocks. 591,453 is the summary total. The legend classes are Population on each block. Read a class from the legend before you quote a colour.

**Visual:** The outside-5 km export, facilities visible, legend readable.

---

## Slide 7. Nearest neighbour ratio 0.86

**On the slide:** z = −1.74. p = 0.082. The ratio is a tendency toward clustering. The result is not significant at the 5% level.

**You say:** The case result is the ratio, the z-score, and the p-value together. p = 0.082, so the clustering is not significant at the 5% level. Leave Average Nearest Neighbor closed. The result is already on this slide.

**Visual:** The three figures. No tool screenshot.

---

## Slide 8. R² = 0.0525

**On the slide:** Population density and distance to the nearest mapped facility. The relationship is weak. The chart label reads R2 = 0.05. The chart is `density-distance.png`.

**You say:** The chart title is Relationship between POP_DENS and NEAR_DIST. POP_DENS is people per square kilometre. NEAR_DIST is straight-line metres to the nearest mapped facility. The chart rounds the result to R2 = 0.05. The reported figure is 0.0525. Leave the Near tool and the regression closed.

**Visual:** The scatter chart under the two sentences, wide and short.

---

## Slide 9. On the map page

**On the slide:**

- Title
- Legend
- Source: Qatar Census 2020, National Planning Council
- The 5 km distance is straight-line

**You say:** The title names the outside blocks, Qatar, and 2020. If the legend still says Population, label it people. Write the source as: Source: Qatar Census 2020, National Planning Council. The straight-line line is part of the page.

**Visual:** The four lines, stacked. No map required on this slide.

---

## Slide 10. Inside and outside

**On the slide:** Both maps, side by side. Which map is inside the 5 km buffer, and which is outside?

**You say:** In this pair, the left map is inside the buffer. The colour is Pop_5km. The total is 2,254,665 people. The right map is outside. The colour is Population. The area-weighted total is 591,453 people. Let them say which pattern is which. Then point at a coloured block on the right-hand map, away from the circles.

**Visual:** Both JPEGs on one line, within then outside, so left is inside the buffer and right is outside.
