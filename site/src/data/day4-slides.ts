import type { Slide } from './day1-slides';
import { courseUrl, shortCourseUrl, teachingAssistantName } from './site';

/**
 * Day 4 participant deck — scene-setting arc (aligned with slides/day-04.md).
 * Opening: policy question → pieces → workflow → what’s the point per stage,
 * then lean concept beats and lab cues. Click-paths stay on the Exercise page.
 * ANN / Kernel Density / Ripley’s K / LQ each use: US vignette → ranges → Doha image.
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
      'Pattern (ANN → Kernel Density → Ripley’s K): are schools concentrated or sparse relative to chance? One number, then a map, then many distances.',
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
    id: 'ann-us-case',
    title: 'Before ANN · 911 overload (US vignette)',
    body: [
      'Dispatch maps 911 call points and asks: is demand concentrated in a few neighbourhoods with above-average load?',
      'If yes, some areas generate repeated overload while others stay quiet.',
      'One summary number answers that before anyone draws a hotspot map.',
    ],
    notes: [
      'Teaching vignette — ops framing for ANN. Not a Qatar result; no invented US counts.',
      'Bridge: same question for Doha schools — closer together than random would produce?',
      'One number summarises the whole point set. It does not show where the clusters sit.',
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
      'Compare public and private — they need not match.',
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
    title: 'Before Kernel Density · crime hotspots (US vignette)',
    body: [
      'Police map reported incidents and ask where above-average crime piles up inside a search radius.',
      'Hot cells guide where patrols look first. Cool cells mark quieter ground.',
      'The surface shows concentration. It does not measure how far a home sits from a station.',
    ],
    notes: [
      'Teaching vignette — hotspot map as the ops question. Not a published study claim; no invented US counts.',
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
      'Not a single ratio like ANN. Students read the colour surface, not a threshold table.',
      'Needs Spatial Analyst. If a machine lacks it, skip and continue.',
    ],
  },
  {
    id: 'kd-image',
    title: 'Doha schools · where they pile up',
    body: [
      'ANN gave one summary. Kernel Density shows where.',
      'Density of schools is not access from residential land.',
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
    title: 'Before Ripley’s K · outbreak scale (US vignette)',
    body: [
      'Public health maps case points and asks: does above-average outbreak intensity hold only within a few blocks, or across the whole city?',
      'One nearest-neighbour summary cannot say that.',
      'A curve over many distances can — and that is the policy “so what.”',
    ],
    notes: [
      'Teaching vignette — multi-distance outbreak question. Not a published study claim; no invented case counts.',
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
      'Students skim the chart. They do not recite the formula.',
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
    title: 'Before LQ · disease rates by US county (vignette)',
    body: [
      'Public health asks which counties show above-average disease incidence relative to their population share.',
      'A county can look “full of cases” on a count map and still sit near the national average once you account for how many people live there.',
      'Above-average relative rate is the claim — not travel distance.',
    ],
    notes: [
      'Teaching vignette — LQ as relative rate vs a reference average. No invented county LQ figures.',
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
      'A high-LQ zone can still sit far from residential pockets — Near answers that next.',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha Municipality',
      caption: 'Supply points for the LQ maps you build in Lab C (All_LQ, Pub_LQ, Priv_LQ).',
    },
    notes: [
      'No invented zone LQ choropleth on the slide. Students symbolize All_LQ from their join.',
      'LQ is relative supply, not travel distance.',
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
