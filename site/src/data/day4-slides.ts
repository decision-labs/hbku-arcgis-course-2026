import type { Slide } from './day1-slides';
import { courseUrl, shortCourseUrl, teachingAssistantName } from './site';

/**
 * Day 4 participant deck — scene-setting arc (aligned with slides/day-04.md).
 * Opening: policy question → pieces → workflow → what’s the point per stage,
 * then lean concept beats and lab cues. Click-paths stay on the Exercise page.
 * ANN / Kernel Density / Ripley’s K / LQ each use: US user story → ranges → Doha image.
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
      'Students build zone access. The precomputed access shapefile is a check after you build.',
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
      'A high mean <NEAR_DIST> on few residential points is a thinner sample than the same mean on many.',
      '<Join_Count> is the sample behind each zone mean.',
    ],
    notes: [
      'Keep the day about interpreting distances and sample size behind each zone mean.',
      'Students will rebuild zone access, then decide which zones belong on the map.',
    ],
  },
  {
    id: 'what-we-have',
    title: 'What we have',
    body: [
      '141 schools — 65 public (red), 76 private (blue).',
      '57 zones — Doha Municipality, QND95, metres.',
      '35,221 residential points — land-use proxies after Feature To Point.',
      'Straight-line Near distance; 400 m is a case threshold for this lab.',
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
    ],
  },
  {
    id: 'workflow',
    title: 'Today’s workflow',
    body: [
      'Pattern tools first. Then relative supply. Then distance from homes and a zone access map.',
    ],
    pre: `ANN → Kernel Density → Ripley’s K → LQ → Near → zone mean / access map`,
    notes: [
      'This is the lab chain students build toward today.',
      'ANN, Kernel Density, and Ripley’s K speak to school pattern.',
      'LQ speaks to schools per person versus the Doha-wide average used here.',
      'Near and zone mean <NEAR_DIST> speak to access from residential points.',
      'Hold the <Res_Share> keep-rule talk for Lab F and the closing question — do not preview exclude here.',
    ],
  },
  {
    id: 'whats-the-point',
    title: 'What’s the point of each stage',
    body: [
      'Pattern (ANN → Kernel Density → Ripley’s K): are schools concentrated or sparse relative to chance? One number, then a map, then many distances.',
      'Supply (Location Quotient): schools per person vs the city average — counts alone mislead.',
      'Access (Near → zone mean): how far from homes? What does the zone access map show?',
    ],
    notes: [
      'Pattern asks where supply sits relative to itself.',
      'LQ asks whether that supply is high or low relative to people in the zone.',
      'Near asks how far residential locations sit from the nearest school.',
      'A high-LQ zone can still sit far from residential pockets. Near measures that later.',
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
      '<RULEID> in the pack is integer: residential after clip is <RULEID> IN (1, 2).',
      'Precomputed doha-zones-school-access is for QA after you build.',
      'Walk the room on Add Data paths. Do not start from a finished .aprx.',
    ],
  },
  {
    id: 'ann-us-case',
    title: 'Before ANN · 911 overload',
    body: [
      'A city dispatch lead needs to know whether 911 calls pile up in a few neighbourhoods with above-average load.',
      'Some areas may generate repeated overload while others stay quiet.',
      'One summary number answers that before anyone draws a hotspot map.',
    ],
    notes: [
      'US user story for ANN. Classroom story only; no invented US counts.',
      'Bridge: same question for Doha schools — closer together than random would produce?',
      'One number summarises the whole point set. Where clusters sit needs a map.',
    ],
  },
  {
    id: 'ann-ranges',
    title: 'ANN ratio · what the ranges mean',
    body: [
      'Under 1 → closer than random → clustered.',
      'Near 1 → hard to tell from random.',
      'Over 1 → more spaced out than random → dispersed.',
    ],
    notes: [
      'Say the three bands once. No formula. Observed vs expected mean distance is the heart of the test.',
      'Click-path stays on the Exercise page.',
    ],
  },
  {
    id: 'ann-image',
    title: 'Doha public schools · ANN',
    body: [
      'Public run: about 0.71 → clustered.',
      'Compare public and private. The two runs can differ.',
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
    id: 'kd-us-case',
    title: 'Before Kernel Density · crime hotspots',
    body: [
      'A police planner needs a map of where above-average reported crime piles up inside a search radius.',
      'Hot cells guide where patrols look first. Cool cells mark quieter ground.',
      'The surface shows concentration of reported crime within that search radius.',
    ],
    notes: [
      'US user story for Kernel Density. Classroom story only; no invented US counts.',
      'Ties to Day 1’s “nearby places resemble each other” idea without a formula.',
      'Bridge: Doha schools at 1,000 m — where do schools pile up?',
    ],
  },
  {
    id: 'kd-ranges',
    title: 'Kernel Density · what the surface means',
    body: [
      'Hotter cells → more points nearby within the search radius.',
      'Cooler cells → fewer.',
      'Search radius for today’s schools run: 1,000 m.',
    ],
    notes: [
      'Students read the colour surface. Hotter means more points nearby within the search radius.',
      'Needs Spatial Analyst. If a machine lacks it, skip and continue.',
    ],
  },
  {
    id: 'kd-image',
    title: 'Doha schools · where they pile up',
    body: [
      'ANN gave one summary. Kernel Density shows where schools pile up.',
      'Distance from homes to the nearest school is the Near step later.',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha Municipality',
      caption: 'Point pattern you densify at 1,000 m. The KD surface is built in Lab B.',
    },
    notes: [
      'Run public, private, and combined so students can see different hotspots.',
      'No shipped KD raster in the pack — students build it when Spatial Analyst is available.',
    ],
  },
  {
    id: 'ripley-us-case',
    title: 'Before Ripley’s K · outbreak scale',
    body: [
      'A health department needs to know whether above-average outbreak intensity holds only within a few blocks, or across the whole city.',
      'A curve over many distances answers the scale question: a few blocks, or city-wide.',
      'That scale reading is the policy “so what.”',
    ],
    notes: [
      'US user story for Ripley’s K. Classroom story only; no invented case counts.',
      'New question is scale: short-range hotspots vs city-wide pattern.',
      'Bridge: do Doha schools stay clustered across many distances?',
    ],
  },
  {
    id: 'ripley-ranges',
    title: 'Ripley’s K · what the ranges mean',
    body: [
      'Observed K above the envelope → clustered at that distance.',
      'Near the expected line → hard to tell from random.',
      'Below the envelope → more spaced out at that distance.',
    ],
    notes: [
      'Students skim the chart. Formula stays off the slide.',
      'Policy use: report at which distances the pattern is clustered vs random.',
    ],
  },
  {
    id: 'ripley-image',
    title: 'Doha public schools · Ripley’s K',
    body: [
      'ANN is one summary. Ripley’s K is a curve over distance.',
      'Use the dissolved study-area boundary for the run.',
    ],
    image: {
      src: 'slides/day-04/doha-public-schools-ripley-k.png',
      alt: 'Ripley’s K chart for Doha public schools with Observed K above the envelope',
      caption: 'Observed K above Expected K and the envelope means clustering at those distances.',
    },
    notes: [
      'Use the dissolved doha-study-area as the study-area feature class.',
      'If the figure also shows a heatmap, point at the K chart for this beat.',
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
    id: 'lq-us-case',
    title: 'Before LQ · disease rates by county',
    body: [
      'A county health analyst needs to know which counties show above-average disease incidence relative to their population share.',
      'A county can look “full of cases” on a count map and still sit near the national average once you account for how many people live there.',
      'The claim is above-average relative rate: incidence relative to population share.',
    ],
    notes: [
      'US user story for LQ. No invented county figures.',
      'Bridge: schools per person in a Doha zone vs the city average used here.',
    ],
  },
  {
    id: 'lq-ranges',
    title: 'Location Quotient · what the ranges mean',
    body: [
      'LQ > 1 → relatively more than the reference average.',
      'LQ = 1 → about the same as that average.',
      'LQ < 1 → relatively fewer. Raw counts mislead when populations differ.',
    ],
    notes: [
      'Denominators use pack totals only: 76, 65, and 141 schools over 977,009 population.',
      'Say the three bands once. Formula stays on the Exercise page.',
    ],
  },
  {
    id: 'lq-image',
    title: 'Same idea for Doha schools',
    body: [
      'Schools per person in a zone vs the Doha-wide average used here.',
      'A high-LQ zone can still sit far from residential pockets. Near measures that next.',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha Municipality',
      caption: 'Supply points for the LQ maps you build in Lab C (<All_LQ>, <Pub_LQ>, <Priv_LQ>).',
    },
    notes: [
      'No invented zone LQ choropleth on the slide. Students symbolize <All_LQ> from their join.',
      'LQ measures relative supply: schools per person versus the Doha-wide average.',
    ],
  },
  {
    id: 'near-what',
    title: 'Near writes <NEAR_DIST>',
    body: [
      'Feature To Point first: one point per residential polygon.',
      'Near writes the straight-line (crow-flies) distance from each residential point to the nearest of the 141 schools.',
      'Units are metres on QND95.',
    ],
    notes: [
      '400 m is an analytical threshold for this case.',
      '<NEAR_DIST> on the points is the access measure you average by zone next.',
    ],
  },
  {
    id: 'zone-mean-what',
    title: 'Mean <NEAR_DIST> by zone',
    body: [
      'Average the point distances inside each zone.',
      'Darker zones sit farther, on average, from the nearest mapped school.',
      '<Join_Count> is the sample size. A high mean on 1 point is thinner evidence than the same mean on thousands.',
    ],
    image: {
      src: 'slides/day-04/mean-nearest-school-distance-doha.jpg',
      alt: 'Mean nearest-school distance by zone in Doha Municipality',
      caption: 'Zone-level mean nearest-school distance in metres.',
    },
    notes: [
      'This is the access map students rebuild in Lab D.',
      'Flag Zone 57 (<Join_Count> 1) vs Zone 50 (<Join_Count> 3,320) before the <Res_Share> filter.',
      'Read <ZONE_NO> in the table before you name a dark polygon.',
    ],
  },
  {
    id: 'lab-d-e',
    title: 'Lab D and E — your turn',
    emphasis: 'title',
    body: [
      'Feature To Point on residential land use.',
      'Near to 141 schools; Spatial Join mean <NEAR_DIST> by zone.',
      'Optional Near checks: schools to residential (400 m); schools to petrol (75 m).',
    ],
    notes: [
      'This is the rebuild students own. Compare to doha-zones-school-access if time allows.',
      'Optional petrol Near: students select <NEAR_DIST> <= 75 and read the count from their table.',
    ],
  },
  {
    id: 'read-your-table',
    title: 'Read the numbers from your table',
    body: [
      'After Near, open the residential points table. Mean, min, median, and max of <NEAR_DIST> are yours to compute.',
      'Select <NEAR_DIST> <= 400 and report the share within vs beyond.',
      'Do not invent a city mean on the slide.',
    ],
    notes: [
      '400 m is a discussion threshold for this lab.',
      'Students quote what their attribute table and selection count show.',
    ],
  },
  {
    id: 'interpretation-traps',
    title: 'Two averages · <Join_Count> · Zone 58',
    body: [
      'Point mean averages every residential point. Mean of zone means lets each zone enter once.',
      'Spot-check Zones 50, 57, and 58. Read <NEAR_DIST> and <Join_Count> before you interpret a dark polygon.',
      'Zone 58: null — no residential points to measure.',
    ],
    notes: [
      'Those two averages answer different questions. Keep them separate.',
      'Colouring zones uses mean per zone, so each zone enters once.',
      'A mean from 1 point is a weak comparison with a mean from thousands.',
      'Zero metres would mean a point at a school. That is a different result.',
    ],
  },
  {
    id: 'other-measures',
    title: 'What this measure is',
    body: [
      'Straight-line (crow-flies) distance to the nearest of 141 schools, in metres on QND95.',
      'Residential land-use stand-ins: 35,221 points after Feature To Point.',
      'A proximity screen for the zone access map.',
    ],
    notes: [
      'Say what <NEAR_DIST> records before the keep-rule slide.',
    ],
  },
  {
    id: 'res-share',
    title: '<Res_Share> > 0.30',
    body: [
      'A keep rule for the access map.',
      'Keep a zone only when residential land-use area is more than 30% of the selected land-use class areas in that zone.',
      'A tiny housing pocket must not keep an otherwise non-residential zone on the map.',
    ],
    notes: [
      '<Res_Share> = <RULEID> 1–2 area / sum of selected land-use class areas in the zone.',
      'Denominator is the sum of those selected class areas. Empty space outside land-use polygons stays out.',
      '<Join_Count> > 0 is too weak: one residential point still keeps the zone.',
      'Pack check: 33 of 57 zones keep at <Res_Share> > 0.30. Zone 57 drops; Zone 50 stays.',
      'Only <RULEID> 1 and 2 are residential here.',
    ],
  },
  {
    id: 'lab-f',
    title: 'Lab F — your turn',
    emphasis: 'title',
    body: [
      'Symbolize mean <NEAR_DIST> on the zone-access layer you built.',
      'Definition Query: <Res_Share> > 0.30.',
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
      'Ask which dark zones have large vs tiny <Join_Count> — they answer from the table.',
    ],
  },
  {
    id: 'filtered-after-measuring',
    title: 'We filtered after measuring',
    body: [
      'Near and zone means first. Then keep zones with <Res_Share> > 0.30.',
    ],
    pre: `Near → zone mean → <Res_Share> exclude`,
    notes: [
      'This is the path the lab just took. Put it on screen without calling it best practice yet.',
      'Leave silence for the next two questions.',
    ],
  },
  {
    id: 'whats-wrong',
    title: 'What’s wrong with this?',
    body: [
      'Look at the order: measure, then exclude.',
    ],
    notes: [
      'Let the room answer before you fill in.',
      'Thin non-residential samples already entered the Near table and the zone means.',
      'Filtering the map at the end cleans the picture after the averages were already shaped by those points.',
      'The keep rule still matters. The timing is the problem.',
    ],
  },
  {
    id: 'learn-from-mistake',
    title: 'What can we learn from this mistake?',
    body: [
      'Where should the <Res_Share> keep rule have sat in the chain?',
    ],
    notes: [
      'The learning point: filter non-residential zones earlier — before Near and the zone means — so thin samples never enter the access measure.',
      'Lab F showed the exclude-at-the-end path on purpose. Closing question makes that order a teaching reveal, not a workflow to copy next time.',
    ],
  },
];
