import type { Slide } from './day1-slides';
import { chatLabel, courseUrl, shortCourseUrl, teachingAssistantName } from './site';

export const day4Slides: Slide[] = [
  {
    id: 'title',
    title: 'How close are Doha neighbourhoods to schools',
    body: [
      'Day 4: nearest-school distance, zone averages, and one readable access map.',
      'HBKU College of Public Policy · Decision Labs',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha Municipality',
      caption: 'Public and private schools in Doha Municipality.',
    },
    notes: [
      'Today the unit shifts from all of Qatar to Doha Municipality.',
      'The question is how residential areas sit relative to the nearest mapped school.',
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
      caption: 'Keep the course site open for slides, exercise, and data. Glossary, Takeaways, and Readings are in the top nav.',
    },
    notes: [
      'Use this as the quick reset before the day starts.',
    ],
  },
  {
    id: 'day-flow',
    title: 'Today’s flow',
    emphasis: 'title',
    body: [
      '1. Concepts: ANN, Kernel Density, Ripley’s K, LQ, Near, Res_Share',
      '2. Lab A–C: add layers; clustering tools; zone LQ',
      '3. Lab D–E: residential Near and zone mean access',
      '4. Lab F: symbolize access, Res_Share > 0.30, three bullets',
    ],
    notes: [
      'Keep the click-paths on the Exercise page.',
      'Teach the measure before each lab block. Do not demo every click in the slides.',
      'Students build zone access. The precomputed access shapefile is a check, not the only path.',
      'Kernel Density needs Spatial Analyst. Flag machines that lack it.',
    ],
  },
  {
    id: 'policy-question',
    title: 'Today’s policy question',
    body: [
      'Which Doha zones have longer straight-line distance to the nearest mapped school?',
      'A high mean NEAR_DIST on few residential points is a thinner sample than the same mean on many.',
      'Does Join_Count change how we read the map?',
    ],
    notes: [
      'Keep the day about interpretation, not only the NEAR_DIST field name.',
      'Join_Count is the sample size behind each zone mean.',
    ],
  },
  {
    id: 'schools',
    title: '65 public schools and 76 private schools',
    body: [
      '141 schools in Doha Municipality. Red is public. Blue is private.',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha Municipality',
      caption: 'The left-hand map in the source deck: red public, blue private.',
    },
    notes: [
      'The red points are Doha_Public_Schools. The blue points are Doha_Private_Schools.',
      'The outlines are Doha zones.',
      'School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality.',
      'The legend on this export reads Public Schools, Private Schools, and Doha_Zones.',
    ],
  },
  {
    id: 'zones',
    title: '57 zones',
    body: [
      'Doha Municipality.',
      'Qatar National Grid (QND95). Distance is in metres.',
    ],
    notes: [
      'The study area is Doha Municipality, 57 zones.',
      'QND95 is the coordinate system on this project. A distance measured on it is in metres.',
      'The zone layer in the project is Doha_Zones. The coloured distance layer is Doha_Zones_School_Access.',
    ],
  },
  {
    id: 'residential-points',
    title: '35,221 residential points',
    body: [
      'Each point comes from a residential land-use polygon, through Feature To Point.',
      'The points approximate residential locations. They are not households.',
    ],
    notes: [
      'The layer is Doha_Residential_Points.',
      'Residential land use is from the Ministry of Municipality.',
      'A point stands in for a polygon. It is not a household.',
    ],
  },
  {
    id: 'distance-rule',
    title: 'Straight line, in metres',
    body: [
      'The Near tool measured planar distance on QND95.',
      '400 m is an analytical threshold in this case.',
    ],
    notes: [
      'The distance is a straight line from each residential point to the nearest of the 141 schools.',
      'Road distance and walking distance are separate measures.',
      'The case deck does not present 400 m as a national standard.',
    ],
  },
  {
    id: 'layers',
    title: "Today's layers",
    body: [
      'Schools: public, private, and combined 141',
      'Zones, municipality, study area; population 2019 by zone',
      'Land use GDB: residential polygons (and source land use)',
      'Petrol stations (42)',
      'Check layer: `doha-zones-school-access` (compare after you build)',
    ],
    notes: [
      'The start pack opens with a blank project. Outputs go in the project geodatabase.',
      'RULEID in the pack is integer: residential after clip is RULEID IN (1, 2).',
      'Precomputed zone access remains for QA, not as the only student path.',
    ],
  },
  {
    id: 'measures-today',
    title: 'Three jobs today',
    body: [
      'School pattern: do schools bunch or scatter?',
      'Relative supply: which zones have more schools per person than the city average?',
      'Access: how far are residential locations from the nearest school?',
    ],
    notes: [
      'ANN, Kernel Density, and Ripley’s K speak to pattern.',
      'LQ speaks to relative supply against population.',
      'Near and zone mean NEAR_DIST speak to access from homes.',
      'Res_Share decides which zones belong on the access map.',
    ],
  },
  {
    id: 'lab-a',
    title: 'Lab A — your turn',
    emphasis: 'title',
    body: [
      'Open the Day 4 Exercise page.',
      'Add schools, zones, population, residential land use, and petrol from the pack.',
      'Confirm counts: 65 / 76 / 141 schools; 57 zones; 42 petrol.',
    ],
    notes: [
      'Walk the room on Add Data paths. Do not start from a finished .aprx.',
    ],
  },
  {
    id: 'ann-what',
    title: 'Average Nearest Neighbor',
    body: [
      'Asks: are schools closer to each other than random placement would produce?',
      'For Doha schools: bunched options in some places, gaps elsewhere.',
      'Compare public and private separately — they need not match.',
    ],
    notes: [
      'One number summarises the whole point set. It does not show where the clusters sit.',
      'Observed mean distance vs expected mean distance is the heart of the test.',
      'Click-path stays on the Exercise page.',
    ],
  },
  {
    id: 'ann-read',
    title: 'ANN: what to look for',
    body: [
      'Nearest Neighbor Ratio under 1 → closer together than random → clustered.',
      'Ratio near 1 → hard to tell from random. Ratio over 1 → more spaced out.',
      'Public schools in the class run: ratio about 0.71; pattern labelled Clustered.',
    ],
    image: {
      src: 'slides/day-04/doha-public-schools-ann.png',
      alt: 'Average Nearest Neighbor summary for Doha public schools showing a clustered pattern',
      caption: 'Public schools ANN: Observed ~508 m, Expected ~718 m, ratio ~0.71.',
    },
    notes: [
      'Point at the Clustered box and the left tail of the curve.',
      'z-score far left and p-value near zero mean the clustering is unlikely under random placement.',
      'Students record Observed, Expected, and Ratio for public and private.',
    ],
  },
  {
    id: 'kernel-density',
    title: 'Kernel Density',
    body: [
      'A surface of school concentration inside a search radius (here 1,000 m).',
      'Hotter cells: more schools nearby. Cooler cells: fewer.',
      'Shows where schools pile up. It does not measure how far homes are.',
    ],
    notes: [
      'Needs Spatial Analyst. If a machine lacks it, skip and continue.',
      'Run public, private, and combined so students can see different hotspots.',
      'Stress: density of schools ≠ access from residential land.',
    ],
  },
  {
    id: 'ripley-k',
    title: 'Ripley’s K',
    body: [
      'Asks whether clustering (or dispersion) holds across many distances, not one nearest-neighbour scale.',
      'Look for: Observed K above the confidence envelope → clustered at that distance.',
      'Policy use: report at which distances the pattern is clustered vs random — more informative than a single yes/no.',
    ],
    image: {
      src: 'slides/day-04/doha-public-schools-ripley-k.png',
      alt: 'Ripley’s K chart for Doha public schools with Observed K above the envelope',
      caption: 'Observed K above Expected K and the envelope means clustering at those distances.',
    },
    notes: [
      'Use the dissolved doha-study-area as the study-area feature class.',
      'ANN is one summary. Ripley’s K is a curve over distance.',
      'Students skim the chart; they do not need to recite the formula.',
    ],
  },
  {
    id: 'location-quotient',
    title: 'Location Quotient',
    body: [
      'Compares schools per person in a zone to the Doha-wide average used here.',
      'LQ > 1: relatively more schools per people than that average.',
      'LQ < 1: relatively fewer. Raw counts mislead when populations differ.',
    ],
    notes: [
      'Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population.',
      'LQ is relative supply, not travel distance.',
      'A high-LQ zone can still sit far from residential pockets — Near answers that later.',
    ],
  },
  {
    id: 'lab-b-c',
    title: 'Lab B and C — your turn',
    emphasis: 'title',
    body: [
      'ANN on public and private schools.',
      'Kernel Density at 1,000 m (Spatial Analyst).',
      'Ripley’s K with the study-area boundary.',
      'Spatial Join school counts to 2019 population zones; calculate LQ fields.',
    ],
    notes: [
      'LQ denominators use 76, 65, and 141 over 977,009 — published pack totals only.',
      'If Spatial Analyst is missing, skip Kernel Density and continue.',
    ],
  },
  {
    id: 'near-what',
    title: 'Near and NEAR_DIST',
    body: [
      'Near writes the straight-line distance from each residential point to the nearest school.',
      'Units are metres on QND95. Road distance and walking time are separate.',
      '400 m is an analytical threshold in this case, not a national standard.',
    ],
    notes: [
      'Feature To Point first: one point per residential polygon, not a household.',
      'NEAR_DIST on the points is the access measure you average by zone next.',
    ],
  },
  {
    id: 'zone-mean-what',
    title: 'Mean NEAR_DIST by zone',
    body: [
      'Average the point distances inside each zone.',
      'Darker zones sit farther, on average, from the nearest mapped school.',
      'Join_Count is the sample size. A high mean on 1 point is thinner evidence than the same mean on thousands.',
    ],
    image: {
      src: 'slides/day-04/mean-nearest-school-distance-doha.jpg',
      alt: 'Mean nearest-school distance by zone in Doha Municipality',
      caption: 'Zone-level mean nearest-school distance in metres.',
    },
    notes: [
      'This is the access map students rebuild in Lab D.',
      'Flag Zone 57 (Join_Count 1) vs Zone 50 (Join_Count 3,320) before the Res_Share filter.',
    ],
  },
  {
    id: 'lab-d-e',
    title: 'Lab D and E — your turn',
    emphasis: 'title',
    body: [
      'Feature To Point on residential land use.',
      'Near to 141 schools; Spatial Join mean NEAR_DIST by zone.',
      'Optional Near checks: schools to residential (400 m); schools to petrol (75 m).',
    ],
    notes: [
      'This is the rebuild students own. Compare to doha-zones-school-access if time allows.',
      'Published petrol check: 0 of 141 schools within 75 m.',
    ],
  },
  {
    id: 'point-mean',
    title: '545.30 m',
    body: [
      'Minimum 1.47 m. Median 412.66 m. Maximum 10,941.88 m.',
      'That figure is the mean for 35,221 residential points.',
    ],
    notes: [
      'These four figures are nearest-school distance on the points.',
      'The maximum, 10,941.88 m, is one residential point.',
      'The median is 412.66 m, just past the 400 m threshold.',
    ],
  },
  {
    id: 'within-threshold',
    title: '16,913 points within 400 m',
    body: [
      '48.02% of the residential points.',
      'Beyond 400 m: 18,308 points, 51.98%.',
    ],
    notes: [
      '16,913 plus 18,308 is 35,221.',
      'Slightly more than half the points sit beyond 400 m.',
      '400 m is the case threshold from the previous slide.',
    ],
  },
  {
    id: 'zone-map',
    title: 'Mean distance by zone',
    body: [
      '`Doha_Zones_School_Access`, field `NEAR_DIST`.',
      'The darkest class on this export runs from 4,243.16 m to 10,941.88 m.',
    ],
    image: {
      src: 'slides/day-04/mean-nearest-school-distance-doha.jpg',
      alt: 'Mean nearest-school distance by zone in Doha Municipality',
      caption: 'Zone-level mean nearest-school distance in metres.',
    },
    notes: [
      'The legend title on the export is "Mean distance to nearest school (m)".',
      'Read ZONE_NO in the table before you name a dark polygon.',
      'The small type at the bottom of the JPEG is the basemap credit. The data source is separate.',
    ],
  },
  {
    id: 'zone-stats',
    title: '234.93 m to 10,941.88 m',
    body: [
      'Those two figures are the lowest zone mean and the highest zone mean.',
      'Median of the zone means: 428.88 m. Mean of the zone means: 858.36 m.',
    ],
    notes: [
      '234.93 m is the minimum zone mean. 10,941.88 m is the maximum zone mean.',
      '545.30 m is the mean of the 35,221 points. 858.36 m is the mean of the zone means, so each zone enters once.',
      'The maximum zone mean is Zone 57.',
    ],
  },
  {
    id: 'zone-50',
    title: 'Zone 50 has 3,320 points',
    body: [
      'The mean nearest-school distance there is 1,522.53 m.',
      'Zone 57: 10,941.88 m, 1 point.',
      'Zone 49: 4,243.15 m, 4 points.',
      'Zone 28: 1,355.22 m, 58 points.',
      'Zone 61: 1,292.51 m, 48 points.',
      'A mean from 1 point is a weak comparison with a mean from 3,320 points.',
    ],
    notes: [
      'Zone 50 is the large sample among these higher-distance zones.',
      'Zone 57 has only one residential point, so treat that mean carefully.',
      'Quote a zone from this list only after you have seen ZONE_NO and NEAR_DIST in the table.',
    ],
  },
  {
    id: 'zone-58',
    title: 'Zone 58',
    body: [
      'No residential points.',
      '`NEAR_DIST` is null, not zero.',
    ],
    notes: [
      'Null is empty. There is no residential point in Zone 58 to measure.',
      'Zero metres would mean a point at a school. That is a different result.',
    ],
  },
  {
    id: 'other-measures',
    title: 'Other measures',
    body: [
      'Road distance and walking distance',
      'School capacity and seats',
      'Households',
    ],
    notes: [
      'The distance in this case is the straight line to the nearest of 141 schools.',
      'School capacity and seats are not in the table.',
      'The 35,221 points approximate residential land use. They are not households.',
    ],
  },
  {
    id: 'res-share',
    title: 'Res_Share > 0.30',
    body: [
      'Not a classic spatial statistic. A keep rule for the access map.',
      'Keep a zone only when residential land-use area is more than 30% of the selected land-use class areas in that zone.',
      'A tiny housing pocket must not keep an otherwise non-residential zone on the map.',
    ],
    notes: [
      'Res_Share = RULEID 1–2 area / sum of selected land-use class areas in the zone.',
      'Denominator is those class areas only — not the whole zone polygon. Empty space outside land-use polygons is out.',
      'Join_Count > 0 is too weak: one residential point still keeps the zone.',
      'Pack check: 33 of 57 zones keep at Res_Share > 0.30. Zone 57 drops; Zone 50 stays.',
      'Do not invent industrial or commercial RULEID labels — only 1 and 2 are residential here.',
    ],
  },
  {
    id: 'lab-b',
    title: 'Lab F — your turn',
    emphasis: 'title',
    body: [
      'Symbolize mean `NEAR_DIST` on the zone-access layer you built.',
      'Definition Query: `Res_Share > 0.30`.',
      'Write three bullets: pattern, limit, and why the share filter (and thin samples) matter.',
    ],
    notes: [
      'Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map.',
    ],
  },
  {
    id: 'schools-and-distance',
    title: 'Schools and mean distance',
    body: [
      'Which map shows the schools, and which shows mean nearest-school distance?',
      'Left: schools. Right: mean nearest-school distance by zone.',
    ],
    notes: [
      'In this pair, the left map is the schools. Red is public, 65. Blue is private, 76.',
      'The right map is mean nearest-school distance by zone.',
      'Then ask which dark zone has 3,320 points. The answer is Zone 50, after they read it in the table.',
    ],
  },
];
