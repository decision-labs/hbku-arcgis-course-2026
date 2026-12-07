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

## Today's flow

1. Short concepts: join keys, counts, shares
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

## Join key: `ZONE_NO`

Zone layer: one polygon per zone.

Jobs table: one row per zone.

Both use `ZONE_NO`.

^ Say the trap aloud: do not join on municipality.
^ One row per zone matters as much as the matching field name.

---

## Before you join

- Same year: 2020
- Same unit: zones, not blocks
- Same key: `ZONE_NO`
- No duplicate rows for the same zone

^ These four checks prevent most classroom join errors.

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
