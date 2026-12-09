import type { Slide } from './day1-slides';
import { chatLabel, courseUrl, shortCourseUrl, teachingAssistantName } from './site';

export const day3Slides: Slide[] = [
  {
    id: 'title',
    title: 'Who is outside 5 km of healthcare',
    body: [
      'Day 3: straight-line distance, population coverage, and one readable map page.',
      'HBKU College of Public Policy · Decision Labs',
    ],
    image: {
      src: 'slides/day-03/facilities.jpg',
      alt: 'Mapped PHCC and HMC healthcare facilities in Qatar',
      caption: 'Mapped PHCC and HMC facilities used in the Day 3 case.',
    },
    notes: [
      'Today the question is not whether a facility exists somewhere in the country.',
      'The question is who sits outside 5 km of the mapped facilities.',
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
      caption: 'Keep the course site open for slides, exercise, and data.',
    },
    notes: [
      'Use this as the quick reset before the first lab block.',
    ],
  },
  {
    id: 'day-flow',
    title: 'Today’s flow',
    emphasis: 'title',
    body: [
      '1. Short concepts: mapped facilities, straight-line distance, and block totals',
      '2. Lab A: add the layers, build the 5 km buffer, make the outside layer',
      '3. Short concepts: what the coverage figures say, and what they do not say',
      '4. Lab B: export one outside-5-km layout and write three short bullets',
    ],
    notes: [
      'The click-paths stay on the Exercise page.',
      'The public-facing output is one map page, not a list of tools.',
    ],
  },
  {
    id: 'policy-question',
    title: 'Today’s policy question',
    body: [
      'Which census blocks sit outside 5 km of a mapped PHCC or HMC facility?',
      'How much of the population is inside that distance, and how much is outside?',
    ],
    notes: [
      'Keep the question tied to people and place, not to the tool names.',
    ],
  },
  {
    id: 'facilities',
    title: '27 PHCC health centres and 15 HMC facilities',
    body: [
      '42 mapped facilities. Red is HMC. Blue is PHCC.',
      'These 42 facilities may not include every public or private clinic in Qatar.',
    ],
    image: {
      src: 'slides/day-03/facilities.jpg',
      alt: 'Mapped PHCC and HMC healthcare facilities in Qatar',
      caption: 'The mapped points concentrate around Doha.',
    },
    notes: [
      'The layer is Healthcare_Facilities. The outlines are Zone2020.',
      'Red points are HMC. Blue points are PHCC.',
      'These 42 facilities may not include every public or private clinic in Qatar.',
    ],
  },
  {
    id: 'five-km',
    title: '5,000 metres',
    body: [
      'The buffer is straight-line distance on the map.',
      'Road distance, travel time, beds, and capacity are separate measures.',
    ],
    notes: [
      'A 5 km buffer on this map is a circle of 5,000 metres.',
      'The distance is a straight line from each mapped facility.',
      'Road distance is separate. Travel time is separate. Beds and capacity are separate.',
    ],
  },
  {
    id: 'layers',
    title: "Today's layers",
    body: [
      'Facilities: `Data\\\\facilities\\\\healthcare-facilities.shp`',
      'Blocks: `Data\\\\blocks\\\\census-blocks-2020.shp`',
      'Optional context: `Data\\\\zones\\\\zone-2020.shp`',
      'Projection: QND95 (`EPSG:2932`), where distance is in metres',
    ],
    notes: [
      'Keep the file paths short and mechanical.',
      'The start pack is a blank-project pack, not a solved ArcGIS Pro project.',
    ],
  },
  {
    id: 'lab-a',
    title: 'Lab A — your turn',
    emphasis: 'title',
    body: [
      'Open the Day 3 Exercise page.',
      'Add facilities and census blocks.',
      'Build a 5 km buffer and an outside-blocks layer.',
      'Stop when your map is ready for interpretation.',
    ],
    notes: [
      'Walk the room and stop people if they map the original blocks instead of the outside layer.',
    ],
  },
  {
    id: 'area-weighted',
    title: 'Area-weighted from census blocks',
    body: [
      'A block split by the circle adds population in proportion to its area.',
      'The figures are from Census 2020.',
    ],
    notes: [
      'Pop_5km is the share of a block inside the circle. Pop_Outside is the share outside.',
      'The totals on the next slide are those sums.',
      'The figures are already in the project.',
    ],
  },
  {
    id: 'totals',
    title: '2,846,118 people',
    body: [
      'Within 5 km: 2,254,665 (79.2%).',
      'Outside 5 km: 591,453 (20.8%).',
    ],
    notes: [
      'The total is the Census 2020 population in this estimate.',
      '79.2% is inside the straight-line buffer. 20.8% is outside it.',
      'The next two maps show those two groups of blocks.',
    ],
  },
  {
    id: 'inside-buffer',
    title: 'Inside the buffer',
    body: [
      'Census blocks clipped to 5 km, coloured by Pop_5km.',
      '2,254,665 people.',
    ],
    image: {
      src: 'slides/day-03/within-5km.jpg',
      alt: 'Census blocks inside 5 km of a mapped healthcare facility',
      caption: 'Within 5 km of the mapped facilities: 2,254,665 people.',
    },
    notes: [
      'The circles are the 5 km buffers. The points are Healthcare_Facilities.',
      'Pop_5km is the area-weighted population inside the circle.',
      'The legend title on this export is Pop_5km.',
      'Read a class from the legend before you quote a colour.',
    ],
  },
  {
    id: 'outside-buffer',
    title: 'Outside the buffer',
    body: [
      'Census blocks outside 5 km, coloured by Population.',
      'The area-weighted total outside is 591,453 people.',
    ],
    image: {
      src: 'slides/day-03/outside-5km.jpg',
      alt: 'Census blocks outside 5 km of a mapped healthcare facility',
      caption: 'Outside 5 km of the mapped facilities: 591,453 people.',
    },
    notes: [
      'The layer is CensusBlocks_Outside_5km. The points are Healthcare_Facilities.',
      'This export colours the Population field. Pop_Outside is the area-weighted share on the same blocks.',
      '591,453 is the summary total. The legend classes are Population on each block.',
      'Read a class from the legend before you quote a colour.',
    ],
  },
  {
    id: 'nearest-neighbour',
    title: 'Nearest neighbour ratio 0.86',
    body: [
      'z = -1.74. p = 0.082.',
      'The ratio is a tendency toward clustering. The result is not significant at the 5% level.',
    ],
    notes: [
      'The case result is the ratio, the z-score, and the p-value together.',
      'p = 0.082, so the clustering is not significant at the 5% level.',
      'Leave Average Nearest Neighbor closed. The result is already on this slide.',
    ],
  },
  {
    id: 'r-squared',
    title: 'R^2 = 0.0525',
    body: [
      'Population density and distance to the nearest mapped facility.',
      'The relationship is weak.',
      'The chart label reads R2 = 0.05.',
    ],
    image: {
      src: 'slides/day-03/density-distance.png',
      alt: 'Scatter plot of population density versus distance to nearest healthcare facility',
      caption: 'Relationship between POP_DENS and NEAR_DIST: weak.',
    },
    notes: [
      'The chart title is Relationship between POP_DENS and NEAR_DIST.',
      'POP_DENS is people per square kilometre. NEAR_DIST is straight-line metres to the nearest mapped facility.',
      'The chart rounds the result to R2 = 0.05. The reported figure is 0.0525.',
      'Leave the Near tool and the regression closed.',
    ],
  },
  {
    id: 'map-page',
    title: 'What must be on the page',
    body: [
      'Title',
      'Legend',
      'Source: Qatar Census 2020, National Planning Council',
      'The 5 km distance is straight-line',
    ],
    notes: [
      'The title names the outside blocks, Qatar, and 2020.',
      'If the legend still says Population, label it people.',
      'Write the source exactly as shown.',
      'The straight-line note belongs on the page, not only in your talk.',
    ],
  },
  {
    id: 'lab-b',
    title: 'Lab B — your turn',
    emphasis: 'title',
    body: [
      'Symbolize the outside layer.',
      'Export one A4 layout PDF.',
      'Write three short findings: pattern on the map, one limit of the data or method, one follow-up check (optional stretch: multi-ring drive-time isochrones at 5–60 minutes).',
    ],
    notes: [
      'Close by reminding them that the map should be readable by someone who missed the class.',
    ],
  },
  {
    id: 'inside-outside-check',
    title: 'Inside and outside',
    body: [
      'Which map is inside the 5 km buffer, and which is outside?',
      'Left: inside, coloured by Pop_5km.',
      'Right: outside, total 591,453 people.',
    ],
    notes: [
      'In this pair, the left map is inside the buffer. The colour is Pop_5km. The total is 2,254,665 people.',
      'The right map is outside. The colour is Population. The area-weighted total is 591,453 people.',
      'Let them say which pattern is which. Then point at a coloured block on the right-hand map, away from the circles.',
    ],
  },
];
