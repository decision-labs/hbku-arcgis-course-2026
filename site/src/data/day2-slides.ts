import type { Slide } from './day1-slides';
import { chatLabel, courseUrl, shortCourseUrl, teachingAssistantName } from './site';

/**
 * Day 2 participant deck.
 * Coarse pacing: short concepts -> Lab A (inspect and join) -> short map claims -> Lab B.
 * Click-path detail stays on the exercise page.
 */
export const day2Slides: Slide[] = [
  {
    id: 'title',
    title: 'Join a table to zones',
    body: [
      'Day 2: join economically active people by sector onto zones, then map one indicator.',
      'HBKU College of Public Policy · Decision Labs',
    ],
    image: {
      src: 'slides/day-02/total-economy-by-zone-2020.jpg',
      alt: 'Total economic activity by zone, Qatar, 2020',
      caption: 'Sector counts sit on zone polygons after the join.',
    },
    notes: [
      'Open with the task: join one table to zones and export one clean map.',
    ],
  },
  {
    id: 'start-here',
    title: 'Start here',
    body: [
      `Course site: ${courseUrl}`,
      `Short link: ${shortCourseUrl}`,
      `Course chat: ${chatLabel}`,
      `${teachingAssistantName} is available on the chat during the course.`,
    ],
    image: {
      src: 'slides/day-01/course-site-qr.png',
      alt: 'QR code for the course site',
      caption: 'Scan once and keep the course site open during class.',
    },
    notes: [
      'Quick welcome reset before the join lab starts.',
    ],
  },
  {
    id: 'day-flow',
    title: 'Today’s flow',
    emphasis: 'title',
    body: [
      '1. Short concepts: attribute joins, spatial joins, counts, shares',
      '2. Lab A: inspect the files and join the economic-sector table to zones',
      '3. Short concepts: Total_Econ vs Prvt_Pct',
      '4. Lab B: one indicator map and three short findings',
      '5. Optional on the exercise page: Qatari household share by zone; POI counts by zone',
    ],
    notes: [
      'Click-paths live on the Exercise page.',
      'Deliverable: one map and three plain sentences.',
      'Labs D and E use blocks and points already in the Day 2 download.',
    ],
  },
  {
    id: 'hypothesis',
    title: 'Hypothesis',
    body: [
      'Private-sector employment dominates in some zones.',
      '`Total_Econ` is size (economically active people).',
      '`Prvt_Pct` is composition (the private sector\'s share).',
    ],
    notes: [
      'Final map is Prvt_Pct because the claim is dominance.',
    ],
  },
  {
    id: 'table-not-layer',
    title: 'The economic data starts as a table',
    body: [
      'Rows are zones.',
      'Columns are economically active people by sector (2020).',
      'A join brings those columns onto the zone polygons.',
    ],
    notes: [
      'Joining is the key Day 2 skill.',
    ],
  },
  {
    id: 'attribute-join',
    title: 'Attribute join: match by key',
    body: [
      'Match rows with the same field value.',
      'Today: `ZONE_NO` on the economic table matches `ZONE_NO` on zones.',
      'The table stays attached to the zone polygons.',
      'Then you can map `Prvt_Pct`, or another joined indicator.',
    ],
    image: {
      src: 'slides/day-01-v2/csv-attribute-table.jpg',
      alt: 'Example table with an id column used for an attribute join',
      caption: 'Today the shared key is ZONE_NO.',
    },
    notes: [
      'This is today’s lab method.',
      'Trap: do not join on municipality name fields.',
    ],
  },
  {
    id: 'spatial-join',
    title: 'Spatial join: match by location',
    body: [
      'Match features by where they are.',
      'Example: which zone contains each point.',
      'No shared key is required.',
      'Not today’s lab. The name returns later this week.',
    ],
    image: {
      src: 'slides/day-01/spatial-join-basic-idea.png',
      alt: 'Basic diagram showing a spatial join by location',
      caption: 'Spatial join matches by location.',
    },
    notes: [
      'Spatial join is point-in-polygon thinking.',
      'Name it now so Day 4 is familiar.',
    ],
  },
  {
    id: 'checks-before-join',
    title: 'Before you join',
    body: [
      'Use `ZONE_NO`. Don\'t use municipality name fields.',
      'Same type on both sides: number with number.',
      'One row per zone in the economic table.',
      'Same year and same unit: 2020 zones.',
    ],
    notes: [
      'Wrong key, type mismatch, and duplicate rows cause most join failures.',
    ],
  },
  {
    id: 'count-share',
    title: 'Count or share',
    body: [
      '`Total_Econ`: economically active people in the zone.',
      '`Private`: private-sector count (still a count).',
      '`Prvt_Pct`: the private sector\'s share of that total, in percent.',
    ],
    notes: [
      'Hypothesis is about dominance, so the final map is a share.',
      'Counts help with scale.',
    ],
  },
  {
    id: 'count-map',
    title: 'Map Total_Econ first',
    body: [
      'Darker zones have more economically active people.',
      'The legend is a count.',
    ],
    image: {
      src: 'slides/day-02/total-economy-by-zone-2020.jpg',
      alt: 'Total economic activity by zone, Qatar, 2020',
      caption: 'Orientation map. Switch to Prvt_Pct for the final layout.',
    },
    notes: [
      'Point at Doha and nearby zones.',
      'If the claim is dominance, do not stop on Total_Econ.',
    ],
  },
  {
    id: 'share-map',
    title: 'Final map: Prvt_Pct',
    body: [
      'Use `Prvt_Pct` for the hypothesis map.',
      'The legend is in percent.',
    ],
    image: {
      src: 'slides/day-02/sector-shares-by-zone-2020.png',
      alt: 'Sector shares by zone, Qatar, 2020',
      caption: '`Prvt_Pct` is the private sector\'s share of economically active people.',
    },
    notes: [
      'If needed, use zone 57 or zone 21 as a table readout example.',
    ],
  },
  {
    id: 'output-checklist',
    title: 'What must be on the page',
    body: [
      'Title in plain English',
      'Legend in words',
      'Year: 2020',
      'Source: Qatar Census 2020 / Qatar Atlas',
    ],
    notes: [
      'One clean page is enough.',
    ],
  },
  {
    id: 'join-rule',
    title: "Today's join rule",
    body: [
      'Layer: `Data\\\\zones\\\\zone-2020.shp` → 91 zones, QND95 (`EPSG:2932`)',
      'Economic layer / table: sector counts by `ZONE_NO` → 91 rows',
      '`ZONE_NO` ↔ `ZONE_NO`',
      'Check after the join: `Total_Econ`, `Private`, `Prvt_Pct`',
      'Other sector percentages exist; you do not need them today',
      'Don\'t use municipality name fields for the join',
    ],
    notes: [
      'One layer, one table, one key, three fields to check.',
    ],
  },
  {
    id: 'lab-core-flow',
    title: 'Core lab path (Labs A and B)',
    body: [
      'Zones plus the economic table → join on `ZONE_NO` → map the private sector\'s share.',
      'Step-by-step clicks live on the Exercise page.',
    ],
    pre: `+-------------+  +------------------------+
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
       Layout PDF · three findings`,
    notes: [
      'Walk the diagram left to right: two inputs, one key, one share map, one deliverable.',
      'Optional on the exercise page: sector charts, population scatter, Labs D and E.',
    ],
  },
  {
    id: 'lab-a',
    title: 'Lab A: your turn',
    emphasis: 'title',
    body: [
      'Open the Day 2 Exercise page.',
      'Add the zones file and the economic-sector layer.',
      'Join on `ZONE_NO`.',
      'Check that the joined layer still has 91 zones.',
    ],
    notes: [
      'Walk the room and stop people who map the wrong layer.',
    ],
  },
  {
    id: 'lab-b',
    title: 'Lab B: your turn',
    emphasis: 'title',
    body: [
      'Map `Prvt_Pct`.',
      'Export one A4 layout PDF.',
      'Write three short findings: what the count shows, what the share shows, one limit.',
    ],
    notes: [
      'Charts and scatter are on the exercise page after the map if time allows.',
    ],
  },
  {
    id: 'lab-d-flow',
    title: 'Optional Lab D: Qatari household share',
    body: [
      'Blocks hold household counts; sum by zone, then map share in percent.',
      'Same `ZONE_NO` join idea as the economic lab.',
    ],
    pre: `+-----------------------------+
| Census blocks               |
| Qatari & total households   |
+--------------+--------------+
               |
    Sum by zone · join ZONE_NO
               |
   Qatari household share (%)
               |
          Map · two findings`,
    notes: [
      'Attribute join on zone code, not a spatial join.',
      'Click-path and field names are on the Exercise page.',
    ],
  },
  {
    id: 'lab-e-flow',
    title: 'Optional Lab E: POI activity by zone',
    body: [
      'Count openstreetmap points inside each zone.',
      'Compare join counts to Total_Econ or Prvt_Pct from Lab A.',
      'Spatial join by location; no shared key on the points.',
    ],
    pre: `+-------------+     +----------------+
| Zones 2020  |     | POI points     |
+------+------+     +--------+-------+
       |                     |
       +---------+-----------+
                 |
       Spatial join · POIs per zone
                 |
          Map · two findings`,
    notes: [
      'Lab E uses a spatial join: points fall inside zone polygons. The points layer has no `ZONE_NO` field.',
      'Read POI counts next to Total_Econ or Prvt_Pct. Treat the comparison as association. Low POI counts do not show missing services.',
      'Optional density field is on the exercise page if students finish early.',
      'Homework and the sector-household future exercise are on the next slide and on the Exercise page.',
    ],
  },
  {
    id: 'homework-future',
    title: 'Homework and future exercise',
    body: [
      'Homework / stretch (page): split POIs by `fclass`, spatial join per type, compare counts to `Total_Econ` or `Prvt_Pct`. Association only. Optional beyond the Day 2 PDF.',
      'Future exercise (after Day 2): with sector shares and `Qatari_Hhd_Pct` on the same zones, ask whether sector mix lines up with the share of households headed by a Qatari national. Report household share in percent. Citizen population percent is a different measure.',
      'On the map, look for association and spatial clustering. No causation.',
    ],
    notes: [
      'Both callouts are prose on the Exercise page; no extra lab steps in class.',
      'Homework mirrors Lab E but one POI type at a time.',
      'Future exercise sits after optional Lab D; scatter or side-by-side maps are enough for a first pass.',
    ],
  },
];
