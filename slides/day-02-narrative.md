# Day 2 script

Wednesday session, the second teaching day. The Deckset file is `slides/day-02.md`. Lines that start with `^` in that file are the speaker notes. This page is the same talk, in the same order. Map clicks are in the workbook.

---

## Slide 1. Join a table to zones

**On the slide:** Data wrangling for one policy-readable map. HBKU College of Public Policy. Decision Labs.

**You say:** Today is not a software tour. The task is simple: join one table to zones and export one clean map.

**Visual:** Title only.

---

## Slide 2. Today's flow

**On the slide:** Short concepts on joins, counts, and shares. Lab A to add the jobs table and join on `ZONE_NO`. Short concepts on what to map, and what not to claim. Lab B for one indicator map and three policy bullets.

**You say:** The click-paths live on the exercise page. The deliverable is one map and three plain-language bullets.

**Visual:** Title plus the four-part flow.

---

## Slide 3. Today's policy question

**On the slide:** Where does private-sector employment dominate by zone? Count answers size. Share answers composition.

**You say:** Keep the question policy-facing. This is why the final map should be a share, not just a count.

**Visual:** Title and three short lines.

---

## Slide 4. The jobs data starts as a table

**On the slide:** Rows are zones. Columns are counts and shares by sector. A join brings those columns onto the zone polygons.

**You say:** Joining is the key Day 2 habit. Tomorrow depends on this being clear.

**Visual:** A simple table-to-map sketch if you make one later. For now, text is enough.

---

## Slide 5. Join key: `ZONE_NO`

**On the slide:** Zone layer: one polygon per zone. Jobs table: one row per zone. Both use `ZONE_NO`.

**You say:** Say the trap aloud: do not join on municipality. One row per zone matters as much as the matching field name.

**Visual:** The field name `ZONE_NO` large on the slide, or a small table header screenshot later.

---

## Slide 6. Before you join

**On the slide:** Same year: 2020. Same unit: zones, not blocks. Same key: `ZONE_NO`. No duplicate rows for the same zone.

**You say:** These four checks prevent most classroom join errors.

**Visual:** A short checklist.

---

## Slide 7. Count or share

**On the slide:** `Total_Econ` tells you where economic activity is large. `Private` is still a count. `Prvt_Pct` tells you where private-sector work is dominant.

**You say:** The hypothesis uses dominance, so the final map should be a share. Counts still help with orientation and scale.

**Visual:** Field names only, no map needed.

---

## Slide 8. A count map answers a size question

**On the slide:** `total-economy-by-zone-2020.jpg` with the short lines: dark zones on `Total_Econ` have more economic activity, and the legend is a count.

**You say:** Point at Doha and nearby zones. Do not let students stop here if the question is about dominance.

**Visual:** The total economy map, legend visible.

---

## Slide 9. A share map answers a composition question

**On the slide:** `sector-shares-by-zone-2020.png` with the lines: use `Prvt_Pct` for the final hypothesis map, and the legend is in percent.

**You say:** If needed, use zone 57 or zone 21 as a table readout example.

**Visual:** The sector shares chart or percent visual.

---

## Slide 10. What must be on the page

**On the slide:** Title in plain English. Legend in words. Year: 2020. Source: Qatar Census 2020 / Qatar Atlas.

**You say:** One clean page is enough. No extra widgets unless they help a reader.

**Visual:** A four-line checklist.

---

## Slide 11. Lab A — your turn

**On the slide:** Open the Day 2 Exercise page. Add the zones file and the jobs table. Join on `ZONE_NO`. Check that the joined layer still has 91 zones.

**You say:** Walk the room and stop people who map the wrong layer.

**Visual:** Title plus four action lines.

---

## Slide 12. Lab B — your turn

**On the slide:** Map `Prvt_Pct`. Export one A4 layout PDF. Write three bullets: what the count shows, what the share shows, one limit.

**You say:** Close by previewing Day 3: honest maps, rates, classes, layout.

**Visual:** Title plus the three output tasks.
