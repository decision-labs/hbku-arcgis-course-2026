# Day 2 script

Wednesday session, the second teaching day. The Deckset file is `slides/day-02.md`. Lines that start with `^` in that file are the speaker notes. This page is the same talk, in the same order. Map clicks are in the workbook.

---

## Slide 1. Join a table to zones

**On the slide:** Join economically active people by sector onto zones, then map one indicator. HBKU College of Public Policy. Decision Labs.

**You say:** Join one table to zones and export one clean map.

**Visual:** Title only. Optional total-economy map as backdrop.

---

## Slide 2. Start here

**On the slide:** Course site, short link, course chat, Hassan on chat. QR for the course site.

**You say:** Scan once. Keep the course site open during class.

**Visual:** QR on the right.

---

## Slide 3. Today's flow

**On the slide:** Short concepts on attribute joins, spatial joins, counts, and shares. Lab A to join the economic-sector table on `ZONE_NO`. Short concepts on `Total_Econ` vs `Prvt_Pct`. Lab B for one indicator map and three short findings. Optional on the exercise page: Qatari household share by zone; POI counts by zone.

**You say:** Click-paths live on the exercise page. Deliverable: one map and three plain sentences. Labs D and E use blocks and points already in the Day 2 download.

**Visual:** Title plus the five-part flow.

---

## Slide 4. Hypothesis

**On the slide:** Private-sector employment dominates in some zones. `Total_Econ` is size. `Prvt_Pct` is composition.

**You say:** Final map is `Prvt_Pct` because the claim is dominance.

**Visual:** Title and three short lines.

---

## Slide 5. The economic data starts as a table

**On the slide:** Rows are zones. Columns are economically active people by sector (2020). A join brings those columns onto the zone polygons.

**You say:** Joining is the key Day 2 skill.

**Visual:** Text is enough.

---

## Slide 6. Attribute join: match by key

**On the slide:** `day-01-v2/csv-attribute-table.jpg` with the lines: match rows with the same field value, today `ZONE_NO` on the economic table matches `ZONE_NO` on zones, the table stays attached to the zone polygons, then you can map `Prvt_Pct` or another joined indicator.

**You say:** This is today's lab method. Trap: do not join on municipality name fields.

**Visual:** Reuse the CSV or table screenshot from Day 1 v2.

---

## Slide 7. Spatial join: match by location

**On the slide:** `day-01/spatial-join-basic-idea.png` with the lines: match features by where they are, example: which zone contains each point, no shared key is required, not today's lab.

**You say:** Spatial join is point-in-polygon thinking. Name it now so Day 4 is familiar.

**Visual:** Reuse the basic spatial join diagram from Day 1.

---

## Slide 8. Before you join

**On the slide:** Use `ZONE_NO`, not municipality name fields. Same type on both sides: number with number. One row per zone in the economic table. Same year and same unit: 2020 zones.

**You say:** Wrong key, type mismatch, and duplicate rows cause most join failures.

**Visual:** A short checklist.

---

## Slide 9. Count or share

**On the slide:** `Total_Econ` is economically active people in the zone. `Private` is still a count. `Prvt_Pct` is the private sector's share in percent.

**You say:** Hypothesis is about dominance, so the final map is a share. Counts help with scale.

**Visual:** Field names only, no map needed.

---

## Slide 10. Map Total_Econ first

**On the slide:** `total-economy-by-zone-2020.jpg`. Darker zones have more economically active people. The legend is a count.

**You say:** Point at Doha and nearby zones. If the claim is dominance, do not stop on `Total_Econ`.

**Visual:** The total economy map, legend visible.

---

## Slide 11. Final map: Prvt_Pct

**On the slide:** `sector-shares-by-zone-2020.png`. Use `Prvt_Pct` for the hypothesis map. The legend is in percent.

**You say:** If needed, use zone 57 or zone 21 as a table readout example.

**Visual:** The sector shares chart or percent visual.

---

## Slide 12. What must be on the page

**On the slide:** Title in plain English. Legend in words. Year: 2020. Source: Qatar Census 2020 / Qatar Atlas.

**You say:** One clean page is enough.

**Visual:** A four-line checklist.

---

## Slide 13. Today's join rule

**On the slide:** `Data\zones\zone-2020.shp` as the layer, economic-sector table by `ZONE_NO`, `ZONE_NO` ↔ `ZONE_NO`, then check `Total_Econ`, `Private`, and `Prvt_Pct`. Other sector percentages exist; students do not need them today. Do not join on municipality name fields.

**You say:** One layer, one table, one key, three fields to check.

**Visual:** A compact checklist, not a full data dictionary.

---

## Slide 14. Core lab path (Labs A and B)

**On the slide:** Short line: zones plus economic table, join on `ZONE_NO`, map the private sector's share. ASCII flow: two inputs → join → map `Total_Econ` then `Prvt_Pct` → layout PDF and three findings.

**You say:** Walk the diagram top to bottom: two inputs, one key, one share map, one deliverable. Optional on the exercise page: sector charts, population scatter, Labs D and E.

**Visual:** Lean text diagram in a `pre` block (site deck) or ```text fence (Deckset). Not the full Mermaid from the exercise page.

---

## Slide 15. Lab A: your turn

**On the slide:** Open the Day 2 Exercise page. Add the zones file and the economic-sector layer. Join on `ZONE_NO`. Check that the joined layer still has 91 zones.

**You say:** Walk the room and stop people who map the wrong layer.

**Visual:** Title plus four action lines.

---

## Slide 16. Lab B: your turn

**On the slide:** Map `Prvt_Pct`. Export one A4 layout PDF. Write three short findings: what the count shows, what the share shows, one limit.

**You say:** Charts and scatter are on the exercise page after the map if time allows.

**Visual:** Title plus the three output tasks.

---

## Slide 17. Optional Lab D: Qatari household share

**On the slide:** Blocks with Qatari and total household fields → sum by zone, join `ZONE_NO` → Qatari household share in percent → map and two findings.

**You say:** Same attribute-join pattern as the economic lab. Click-path on the Exercise page.

**Visual:** Small ASCII flow (four boxes).

---

## Slide 18. Optional Lab E: POI activity by zone

**On the slide:** Zones and POI points → spatial join to count points per zone → map and compare to `Total_Econ` or `Prvt_Pct` → two findings.

**You say:** Lab E matches points to zones by location. The points layer has no `ZONE_NO` field. Students test whether mapped POI counts line up with economic size or private share on the same zones. Association only. Optional density is on the exercise page. Point them to the next slide for homework and the future exercise.

**Visual:** Small ASCII flow (four boxes).

---

## Slide 19. Homework and future exercise

**On the slide:** Homework / stretch (page): split POIs by `fclass`, spatial join per type, compare counts to `Total_Econ` or `Prvt_Pct`. Association only. Optional beyond the Day 2 PDF. Future exercise (after Day 2): with sector shares and `Qatari_Hhd_Pct` on the same zones, ask whether sector mix lines up with the share of households headed by a Qatari national. Report household share in percent. Citizen population percent is a different measure. On the map, look for association and spatial clustering. Causation would need other evidence.

**You say:** Neither block is required for today’s PDF. Homework is Lab E repeated for one or two `fclass` values. The future exercise is for after Labs A and D: same 91 zones, composition against composition, read carefully. Full wording and steps stay on the Exercise page.

**Visual:** Title plus three short blocks (homework, future exercise, map read).
