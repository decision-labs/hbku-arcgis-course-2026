theme: Fira, 1
footer: HBKU College of Public Policy
slidenumbers: true
autoscale: true

## Join a table to zones

Data wrangling for one policy-readable map.

HBKU College of Public Policy · Decision Labs

^ Today is not a software tour.
^ The task is simple: join one table to zones and export one clean map.

---

![right fit](day-01/course-site-qr.png)

## Start here

1. Course site: https://decision-labs.github.io/hbku-arcgis-course-2026/
    15|2. Short link: https://tinyurl.com/25txvfvc
3. Course chat: https://tlk.io/hbku-arcgis-2026
4. Hassan is available on the course chat during the course.

^ Use this as the quick welcome reset before the join lab starts.

---

## Today's flow

1. Short concepts: attribute joins, spatial joins, counts, shares
2. Lab A: add the jobs table, then join on `ZONE_NO`
3. Short concepts: what to map, and what not to claim
4. Lab B: one indicator map and three policy bullets

^ The click-paths live on the exercise page.
^ The deliverable is one map and three plain-language bullets.

---

## Today's policy question

Where does private-sector employment dominate by zone?

Count answers size.

Share answers composition.

^ Keep the question policy-facing.
^ This is why the final map should be a share, not just a count.

---

## The jobs data starts as a table

Rows are zones.

Columns are counts and shares by sector.

A join brings those columns onto the zone polygons.

^ Joining is the key Day 2 habit.
^ Tomorrow depends on this being clear.

---

![left fit](day-01-v2/csv-attribute-table.jpg)

## Attribute join: match by key

Match rows with the same field value.

Today: `ZONE_NO` in the jobs table matches `ZONE_NO` on zones.

The table stays attached to the zone polygons.

Then you can map `Prvt_Pct`, or another joined indicator.

^ This is today's lab method.
^ Say the trap aloud: do not join on municipality name fields.

---

![left fit](day-01/spatial-join-basic-idea.png)

## Spatial join: match by location

Match features by where they are.

Example: which zone contains each point.

No shared key is required.

Not today's lab, but the name will come back later this week.

^ Spatial join is point-in-polygon thinking, not `ZONE_NO` matching.
^ Name it now so it does not feel new on Day 4.

---

## Before you join

- Use `ZONE_NO`, not municipality name fields
- Same type on both sides: number with number
- One row per zone in the jobs table
- Same year and same unit: 2020 zones

^ Wrong key, type mismatch, and duplicate rows cause most join failures.

---

## Count or share

`Total_Econ` tells you where economic activity is large.

`Private` is still a count.

`Prvt_Pct` tells you where private-sector work is dominant.

^ The hypothesis uses dominance, so the final map should be a share.
^ Counts still help with orientation and scale.

---

![left fit](day-02/total-economy-by-zone-2020.jpg)

## A count map answers a size question

Dark zones on `Total_Econ` have more economic activity.

The legend is a count, not a percentage.

^ Point at Doha and nearby zones.
^ Do not let students stop here if the question is about dominance.

---

![left fit](day-02/sector-shares-by-zone-2020.png)

## A share map answers a composition question

Use `Prvt_Pct` for the final hypothesis map.

The legend is in percent.

^ If needed, use zone 57 or zone 21 as a table readout example.

---

## What must be on the page

- Title in plain English
- Legend in words
- Year: 2020
- Source: Qatar Census 2020 / Qatar Atlas

^ One clean page is enough.
^ No extra widgets unless they help a reader.

---

## Today's join rule

- Layer: `Data\zones\zone-2020.geojson` → 91 zones, QND95 (`EPSG:2932`)
- Table: `Data\tables\jobs-by-zone-2020.csv` → 91 rows
- Join: `ZONE_NO` ↔ `ZONE_NO`
- Check after the join: `Total_Econ`, `Private`, `Prvt_Pct`
- Other sector percentages exist, but you do not need them today
- Do not join on municipality name fields

^ Keep the rule short and mechanical. Students only need one layer, one table, one key, and three fields to check. The municipality name is there for reading, not for joining.

---

## Lab A — your turn

Open the Day 2 Exercise page.

Add the zones file and the jobs table.

Join on `ZONE_NO`.

Check that the joined layer still has 91 zones.

^ Walk the room and stop people who map the wrong layer.

---

## Lab B — your turn

Map `Prvt_Pct`.

Export one A4 layout PDF.

Write three bullets: what the count shows, what the share shows, one limit.

^ Close by previewing Day 3: honest maps, rates, classes, layout.
