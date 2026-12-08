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
      'Day 2: data wrangling for one policy-readable map.',
      'HBKU College of Public Policy · Decision Labs',
    ],
    image: {
      src: 'slides/day-02/total-economy-by-zone-2020.jpg',
      alt: 'Total economic activity by zone, Qatar, 2020',
      caption:
        'A zone map can answer a policy question only after the right numbers sit on the right polygons.',
    },
    notes: [
      'Today is not a software tour.',
      'The task is simple: join one table to zones and export one clean map.',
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
      'Use this as the quick welcome reset before the join lab starts.',
    ],
  },
  {
    id: 'day-flow',
    title: 'Today’s flow',
    emphasis: 'title',
    body: [
      '1. Short concepts: attribute joins, spatial joins, counts, shares',
      '2. Lab A: inspect the files and join the jobs table to zones',
      '3. Short concepts: what to map, and what not to claim',
      '4. Lab B: one indicator map and three policy bullets',
    ],
    notes: [
      'The click-paths live on the Exercise page.',
      'The deliverable is one map and three plain-language sentences.',
    ],
  },
  {
    id: 'policy-question',
    title: 'Today’s policy question',
    body: [
      'Where does private-sector employment dominate by zone?',
      'A count answers size.',
      'A share answers composition.',
    ],
    notes: [
      'This keeps the hypothesis tied to a policy reading, not just a field name.',
    ],
  },
  {
    id: 'table-not-layer',
    title: 'The jobs data starts as a table',
    body: [
      'Rows are zones.',
      'Columns are counts and shares by sector.',
      'A join brings those columns onto the zone polygons.',
    ],
    notes: [
      'Joining is the key Day 2 habit.',
      'Tomorrow depends on this being clear.',
    ],
  },
  {
    id: 'attribute-join',
    title: 'Attribute join: match by key',
    body: [
      'Match rows with the same field value.',
      'Today: `ZONE_NO` in the jobs table matches `ZONE_NO` on zones.',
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
      'Say the trap aloud: do not join on municipality name fields.',
    ],
  },
  {
    id: 'spatial-join',
    title: 'Spatial join: match by location',
    body: [
      'Match features by where they are.',
      'Example: which zone contains each point.',
      'No shared key is required.',
      'Not today’s lab, but the name will come back later this week.',
    ],
    image: {
      src: 'slides/day-01/spatial-join-basic-idea.png',
      alt: 'Basic diagram showing a spatial join by location',
      caption: 'Spatial join is location-based, not key-based.',
    },
    notes: [
      'Spatial join is point-in-polygon thinking, not ZONE_NO matching.',
      'Name it now so it does not feel new on Day 4.',
    ],
  },
  {
    id: 'checks-before-join',
    title: 'Before you join',
    body: [
      'Use `ZONE_NO`, not municipality name fields.',
      'Same type on both sides: number with number.',
      'One row per zone in the jobs table.',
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
      '`Total_Econ` tells you where economic activity is large.',
      '`Private` is still a count.',
      '`Prvt_Pct` tells you where private-sector work is dominant.',
    ],
    notes: [
      'The hypothesis uses dominance, so the final map should be a share.',
      'Counts still help with orientation and scale.',
    ],
  },
  {
    id: 'count-map',
    title: 'A count map answers a size question',
    body: [
      'Dark zones on `Total_Econ` have more economic activity.',
      'The legend is a count, not a percentage.',
    ],
    image: {
      src: 'slides/day-02/total-economy-by-zone-2020.jpg',
      alt: 'Total economic activity by zone, Qatar, 2020',
      caption: 'Use this first, then switch to the share field for the final map.',
    },
    notes: [
      'Point at Doha and nearby zones.',
      'Do not let students stop here if the question is about dominance.',
    ],
  },
  {
    id: 'share-map',
    title: 'A share map answers a composition question',
    body: [
      'Use `Prvt_Pct` for the final hypothesis map.',
      'The legend is in percent.',
    ],
    image: {
      src: 'slides/day-02/sector-shares-by-zone-2020.png',
      alt: 'Sector shares by zone, Qatar, 2020',
      caption: 'A share shows composition, not total size.',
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
      'No extra widgets unless they help a reader.',
    ],
  },
  {
    id: 'join-rule',
    title: "Today's join rule",
    body: [
      'Layer: `Data\\\\zones\\\\zone-2020.geojson` → 91 zones, QND95 (`EPSG:2932`)',
      'Table: `Data\\\\tables\\\\jobs-by-zone-2020.csv` → 91 rows',
      '`ZONE_NO` ↔ `ZONE_NO`',
      'Check after the join: `Total_Econ`, `Private`, `Prvt_Pct`',
      'Other sector percentages exist, but you do not need them today',
      'Do not join on municipality name fields',
    ],
    notes: [
      'Keep the rule short and mechanical.',
      'Students only need one layer, one table, one key, and three fields to check.',
    ],
  },
  {
    id: 'lab-a',
    title: 'Lab A — your turn',
    emphasis: 'title',
    body: [
      'Open the Day 2 Exercise page.',
      'Add the zones file and the jobs table.',
      'Join on `ZONE_NO`.',
      'Check that the joined layer still has 91 zones.',
    ],
    notes: [
      'Walk the room and stop people who map the wrong layer.',
    ],
  },
  {
    id: 'lab-b',
    title: 'Lab B — your turn',
    emphasis: 'title',
    body: [
      'Map `Prvt_Pct`.',
      'Export one A4 layout PDF.',
      'Write three bullets: what the count shows, what the share shows, one limit.',
    ],
    notes: [
      'Close by previewing Day 3: honest maps, rates, classes, layout.',
    ],
  },
];
