import type { Slide } from './day1-slides';

export const day3Slides: Slide[] = [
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
      caption: 'Mapped PHCC and HMC healthcare facilities used in the Day 3 exercise.',
    },
    notes: [
      'The layer is Healthcare_Facilities. The outlines are Zone2020.',
      'Red points are HMC. Blue points are PHCC.',
      'The points concentrate around Doha.',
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
    title: 'On the map page',
    body: [
      'Title',
      'Legend',
      'Source: Qatar Census 2020, National Planning Council',
      'The 5 km distance is straight-line',
    ],
    notes: [
      'The title names the outside blocks, Qatar, and 2020.',
      'If the legend still says Population, label it people.',
      'Write the source as: Source: Qatar Census 2020, National Planning Council.',
      'The straight-line line is part of the page.',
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
