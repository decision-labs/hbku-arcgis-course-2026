theme: Fira, 1
footer: HBKU College of Public Policy
slidenumbers: true
autoscale: true

## Join a table to zones

Join economically active people by sector onto zones, then map one indicator.

HBKU College of Public Policy · Decision Labs

^ Open with the task: join one table to zones and export one clean map.

---

![right fit](day-01/course-site-qr.png)

## Start here

1. Course site: https://decision-labs.github.io/hbku-arcgis-course-2026/
2. Short link: https://tinyurl.com/25txvfvc
3. Course chat: https://tlk.io/hbku-arcgis-2026
4. Hassan is available on the course chat during the course.

^ Quick welcome reset before the join lab starts.

---

## Today's flow

1. Short concepts: attribute joins, spatial joins, counts, shares
2. Lab A: inspect the files and join the economic-sector table to zones
3. Short concepts: Total_Econ vs Prvt_Pct
4. Lab B: one indicator map and three short findings
5. Optional on the exercise page: Qatari household share by zone; POI counts by zone

^ Click-paths live on the exercise page.
^ Deliverable: one map and three plain sentences.
^ Labs D and E use blocks and points already in the Day 2 download.

---

## Hypothesis

Private-sector employment dominates in some zones.

`Total_Econ` is size (economically active people).

`Prvt_Pct` is composition (the private sector's share).

^ Final map is Prvt_Pct because the claim is dominance.

---

## The economic data starts as a table

Rows are zones.

Columns are economically active people by sector (2020).

A join brings those columns onto the zone polygons.

^ Joining is the key Day 2 skill.

---

![left fit](day-01-v2/csv-attribute-table.jpg)

## Attribute join: match by key

Match rows with the same field value.

Today: `ZONE_NO` on the economic table matches `ZONE_NO` on zones.

The table stays attached to the zone polygons.

Then you can map `Prvt_Pct`, or another joined indicator.

^ This is today's lab method.
^ Trap: do not join on municipality name fields.

---

![left fit](day-01/spatial-join-basic-idea.png)

## Spatial join: match by location

Match features by where they are.

Example: which zone contains each point.

No shared key is required.

Not today's lab. The name returns later this week.

^ Spatial join is point-in-polygon thinking.
^ Name it now so Day 4 is familiar.

---

## Before you join

- Use `ZONE_NO`, not municipality name fields
- Same type on both sides: number with number
- One row per zone in the economic table
- Same year and same unit: 2020 zones

^ Wrong key, type mismatch, and duplicate rows cause most join failures.

---

## Count or share

`Total_Econ`: economically active people in the zone.

`Private`: private-sector count (still a count).

`Prvt_Pct`: the private sector's share of that total, in percent.

^ Hypothesis is about dominance, so the final map is a share.
^ Counts help with scale.

---

![left fit](day-02/total-economy-by-zone-2020.jpg)

## Map Total_Econ first

Darker zones have more economically active people.

The legend is a count.

^ Point at Doha and nearby zones.
^ If the claim is dominance, do not stop on Total_Econ.

---

![left fit](day-02/sector-shares-by-zone-2020.png)

## Final map: Prvt_Pct

Use `Prvt_Pct` for the hypothesis map.

The legend is in percent.

^ If needed, use zone 57 or zone 21 as a table readout example.

---

## What must be on the page

- Title in plain English
- Legend in words
- Year: 2020
- Source: Qatar Census 2020 / Qatar Atlas

^ One clean page is enough.

---

## Today's join rule

- Layer: `Data\zones\zone-2020.shp` → 91 zones, QND95 (`EPSG:2932`)
- Economic layer / table: sector counts by `ZONE_NO` → 91 rows
- Join: `ZONE_NO` ↔ `ZONE_NO`
- Check after the join: `Total_Econ`, `Private`, `Prvt_Pct`
- Other sector percentages exist; you do not need them today
- Do not join on municipality name fields

^ One layer, one table, one key, three fields to check.

---

## Core lab path (Labs A and B)

Zones plus the economic table → join on `ZONE_NO` → map the private sector's share.

Step-by-step clicks live on the Exercise page.

```text
+-------------+  +------------------------+
| Zones 2020  |  | Economic sector table  |
| ZONE_NO     |  | ZONE_NO · sector counts|
+------+------+  +-----------+------------+
       |                    |
       +---------+----------+
                 |
          Join on ZONE_NO
                 |
     Map Total_Econ, then Prvt_Pct
                 |
       Layout PDF · three findings
```

^ Walk the diagram left to right: two inputs, one key, one share map, one deliverable.
^ Optional on the exercise page: sector charts, population scatter, Labs D and E.

---

## Lab A: your turn

Open the Day 2 Exercise page.

Add the zones file and the economic-sector layer.

Join on `ZONE_NO`.

Check that the joined layer still has 91 zones.

^ Walk the room and stop people who map the wrong layer.

---

## Lab B: your turn

Map `Prvt_Pct`.

Export one A4 layout PDF.

Write three short findings: what the count shows, what the share shows, one limit.

^ Charts and scatter are on the exercise page after the map if time allows.

---

## Optional Lab D: Qatari household share

Blocks hold household counts; sum by zone, then map share in percent.

Same `ZONE_NO` join idea as the economic lab.

```text
+-----------------------------+
| Census blocks               |
| Qatari & total households   |
+--------------+--------------+
               |
    Sum by zone · join ZONE_NO
               |
   Qatari household share (%)
               |
          Map · two findings
```

^ Attribute join on zone code, not a spatial join.
^ Click-path and field names are on the Exercise page.

---

## Optional Lab E: POI activity by zone

Count OpenStreetMap points inside each zone. Compare counts to `Total_Econ` or `Prvt_Pct` from Lab A.

Spatial join by location; no shared key on the points.

```text
+-------------+     +----------------+
| Zones 2020  |     | POI points     |
+------+------+     +--------+-------+
       |                     |
       +---------+-----------+
                 |
       Spatial join · POIs per zone
                 |
          Map · two findings
```

^ Lab E uses a spatial join: points fall inside zone polygons. The points layer has no `ZONE_NO` field.
^ Read POI counts next to Total_Econ or Prvt_Pct. Treat the comparison as association. Low POI counts do not show missing services.
^ Optional density field is on the exercise page if students finish early.
^ Homework and the sector-household future exercise are on the next slide and on the Exercise page.

---

## Homework and future exercise

Homework / stretch (page): split POIs by `fclass`, spatial join per type, compare counts to `Total_Econ` or `Prvt_Pct`. Association only. Optional beyond the Day 2 PDF.

Future exercise (after Day 2): with sector shares and `Qatari_Hhd_Pct` on the same zones, ask whether sector mix lines up with the share of households headed by a Qatari national. Report household share in percent. Citizen population percent is a different measure.

On the map, look for association and spatial clustering. No causation.

^ Both callouts are on the Exercise page only; no extra lab steps in class.
^ Homework is Lab E by POI type. Future exercise follows optional Lab D; a scatter or side-by-side maps is enough for a first pass.
