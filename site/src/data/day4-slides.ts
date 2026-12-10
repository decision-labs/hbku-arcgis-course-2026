import type { Slide } from './day1-slides';
import { courseUrl, shortCourseUrl, teachingAssistantName } from './site';

/**
 * Day 4 participant deck — scene-setting arc (aligned with slides/day-04.md).
 * Opening: policy question → pieces → workflow → what’s the point per stage,
 * then lean concept beats and lab cues. Click-paths stay on the Exercise page.
 */
export const day4Slides: Slide[] = [
  {
    id: 'title',
    title: 'How close are Doha neighbourhoods to schools?',
    body: [
      'Nearest-school distance, zone averages, and one readable access map.',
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
      'Keep click-paths on the Exercise page. Teach the measure before each lab block.',
      'Students build zone access. The precomputed access shapefile is a check, not the only path.',
      'Kernel Density needs Spatial Analyst. Flag machines that lack it.',
    ],
  },
  {
    id: 'start-here',
    title: 'Start here',
    body: [
      `Course site: ${courseUrl}`,
      `Short link: ${shortCourseUrl}`,
      `${teachingAssistantName} is available during the course.`,
    ],
    image: {
      src: 'slides/day-01/course-site-qr.png',
      alt: 'QR code for the course site',
      caption: 'Keep the course site open for slides, exercise, and data.',
    },
    notes: [
      'Use this as the quick reset before the day starts.',
    ],
  },
  {
    id: 'policy-question',
    title: 'Today’s policy question',
    body: [
      'Which Doha zones have longer straight-line distance to the nearest mapped school?',
      'A high mean NEAR_DIST on few residential points is a thinner sample than the same mean on many.',
      'Join_Count is the sample behind each zone mean.',
    ],
    notes: [
      'Keep the day about interpretation, not only the NEAR_DIST field name.',
      'Students will rebuild zone access, then decide which zones belong on the map.',
    ],
  },
  {
    id: 'what-we-have',
    title: 'What we have',
    body: [
      '141 schools — 65 public (red), 76 private (blue).',
      '57 zones — Doha Municipality, QND95, metres.',
      '35,221 residential points — land-use proxies, not households.',
      'Straight-line Near distance; 400 m is a case threshold, not a national standard.',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha Municipality',
      caption: 'Red public, blue private, Doha zones.',
    },
    notes: [
      'School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality.',
      'Residential land use is from the Ministry of Municipality.',
      'A point stands in for a residential polygon after Feature To Point.',
      'Road distance and walking distance are separate measures.',
    ],
  },
  {
    id: 'workflow',
    title: 'Today’s workflow',
    body: [
      'Pattern tools first. Then relative supply. Then distance from homes. Then a keep rule for the map.',
    ],
    pre: `ANN → Kernel Density → Ripley’s K → LQ → Near → Res_Share exclude`,
    notes: [
      'This is the lab chain. Do not invent a shorter path.',
      'ANN, Kernel Density, and Ripley’s K speak to school pattern.',
      'LQ speaks to schools per person versus the Doha-wide average used here.',
      'Near and zone mean NEAR_DIST speak to access from residential points.',
      'Res_Share decides which zones belong on the access map.',
    ],
  },
  {
    id: 'whats-the-point',
    title: 'What’s the point of each stage',
    body: [
      'Pattern (ANN → Kernel Density → Ripley’s K): do schools bunch or leave gaps? One number, then a map, then many distances.',
      'Supply (Location Quotient): schools per person vs the city average — counts alone mislead.',
      'Access (Near → zone mean → Res_Share): how far from homes? Which zones earn a place on the map?',
    ],
    notes: [
      'Pattern asks where supply sits relative to itself.',
      'LQ asks whether that supply is high or low relative to people in the zone.',
      'Near asks how far residential locations sit from the nearest school.',
      'A high-LQ zone can still sit far from residential pockets — Near answers that later.',
      'Res_Share is a keep rule, not a classic spatial statistic.',
    ],
  },
  {
    id: 'lab-a',
    title: 'Lab A — your turn',
    emphasis: 'title',
    body: [
      'Open the Day 4 Exercise page. Add schools, zones, population, residential land use, and petrol from the pack.',
      'Confirm counts: 65 / 76 / 141 schools; 57 zones; 42 petrol.',
    ],
    notes: [
      'Start pack opens with a blank project. Outputs go in the project geodatabase.',
      'RULEID in the pack is integer: residential after clip is RULEID IN (1, 2).',
      'Precomputed doha-zones-school-access is for QA after you build.',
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
    title: 'Ratio under 1 → clustered',
    body: [
      'Public run: about 0.71.',
      'Nearest Neighbor Ratio under 1 → closer together than random → clustered.',
      'Ratio near 1 → hard to tell from random. Ratio over 1 → more spaced out.',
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
      'Stress: density of schools is not the same as access from residential land.',
      'ANN gave one summary. Kernel Density shows where.',
    ],
  },
  {
    id: 'ripley-k',
    title: 'Ripley’s K',
    body: [
      'Asks whether clustering (or dispersion) holds across many distances, not one nearest-neighbour scale.',
      'Look for: Observed K above the confidence envelope → clustered at that distance.',
      'Policy use: report at which distances the pattern is clustered vs random.',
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
      'A high-LQ zone can still sit far from residential pockets — Near answers that next.',
    ],
  },
  {
    id: 'near-what',
    title: 'Near writes NEAR_DIST',
    body: [
      'Feature To Point first: one point per residential polygon.',
      'Near writes the straight-line distance from each residential point to the nearest of the 141 schools.',
      'Units are metres on QND95. Road distance and walking time are separate.',
    ],
    notes: [
      '400 m is an analytical threshold in this case, not a national standard.',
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
      'Read ZONE_NO in the table before you name a dark polygon.',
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
      'Optional petrol Near: students select NEAR_DIST <= 75 and read the count from their table.',
    ],
  },
  {
    id: 'read-your-table',
    title: 'Read the numbers from your table',
    body: [
      'After Near, open the residential points table. Mean, min, median, and max of NEAR_DIST are yours to compute.',
      'Select NEAR_DIST <= 400 and report the share within vs beyond.',
      'Do not invent a city mean on the slide.',
    ],
    notes: [
      '400 m is a discussion threshold, not a national standard.',
      'Students quote what their attribute table and selection count show.',
    ],
  },
  {
    id: 'interpretation-traps',
    title: 'Two averages · Join_Count · Zone 58',
    body: [
      'Point mean averages every residential point. Mean of zone means lets each zone enter once.',
      'Spot-check Zones 50, 57, and 58. Read NEAR_DIST and Join_Count before you interpret a dark polygon.',
      'Zone 58: null, not zero — no residential points to measure.',
    ],
    notes: [
      'Those two averages answer different questions. Do not swap them.',
      'Colouring zones uses mean per zone, not the national point mean.',
      'A mean from 1 point is a weak comparison with a mean from thousands.',
      'Zero metres would mean a point at a school. That is a different result.',
    ],
  },
  {
    id: 'other-measures',
    title: 'What this measure is not',
    body: [
      'Road distance or walking distance.',
      'School capacity or seats.',
      'Households — the 35,221 points approximate residential land use.',
    ],
    notes: [
      'The distance in this case is the straight line to the nearest of 141 schools.',
      'Say the limits out loud before the keep-rule slide.',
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
    id: 'lab-f',
    title: 'Lab F — your turn',
    emphasis: 'title',
    body: [
      'Symbolize mean NEAR_DIST on the zone-access layer you built.',
      'Definition Query: Res_Share > 0.30.',
      'Write three bullets: pattern, limit, and why the share filter (and thin samples) matter.',
    ],
    notes: [
      'Close by reminding them that a tiny residential pocket must not keep an otherwise non-residential zone on the access map.',
      'Deliverable is one map and three bullets.',
    ],
  },
  {
    id: 'schools-and-distance',
    title: 'Schools · mean distance',
    body: [
      'Which map is which?',
      'Left: schools (red public, blue private). Right: mean nearest-school distance by zone.',
    ],
    notes: [
      'Ask which dark zones have large vs tiny Join_Count — they answer from the table.',
    ],
  },
];
