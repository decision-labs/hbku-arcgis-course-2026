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
      caption: 'Keep the course site open for slides, exercise, and data.',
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
      '1. Short concepts: schools, residential points, and nearest distance',
      '2. Lab A: add the layers, read the zone table, inspect the distance field',
      '3. Short concepts: thresholds, zone means, and weak comparisons',
      '4. Lab B: export one school-access layout and write three short bullets',
    ],
    notes: [
      'Keep the click-paths on the Exercise page.',
      'The public-facing output is one map page and three plain-language statements.',
    ],
  },
  {
    id: 'policy-question',
    title: 'Today’s policy question',
    body: [
      'Which Doha zones have longer straight-line distance to the nearest mapped school?',
      'How should we read high zone means when the number of residential points differs sharply?',
    ],
    notes: [
      'This keeps the day about interpretation, not only about the NEAR_DIST field name.',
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
      'Schools: `Data\\\\schools\\\\doha-public-schools.shp` and `Data\\\\schools\\\\doha-private-schools.shp`',
      'Optional combined layer: `Data\\\\schools\\\\doha-schools.shp`',
      'Zones: `Data\\\\zones\\\\doha-zones.shp` and `Data\\\\zones\\\\doha-municipality.shp`',
      'Access layer: `Data\\\\zones\\\\doha-zones-school-access.shp`',
      'Key field: `NEAR_DIST` in metres',
    ],
    notes: [
      'The start pack is intentionally lean and opens with a blank project.',
      'Students do not need to rebuild the whole analysis chain to make the page.',
    ],
  },
  {
    id: 'lab-a',
    title: 'Lab A — your turn',
    emphasis: 'title',
    body: [
      'Open the Day 4 Exercise page.',
      'Add the schools and the zone-access layer.',
      'Read Zone 50, Zone 57, and Zone 58 in the table.',
      'Stop when the map and the table both make sense.',
    ],
    notes: [
      'Walk the room and make sure people are reading the zone-access layer, not only the school points.',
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
    id: 'map-page',
    title: 'What must be on the page',
    body: [
      'Title',
      'Legend in metres',
      'Source: Qatar GISnet, GIS Center, Ministry of Municipality. Residential land use: Ministry of Municipality.',
      'The distance is a straight line',
    ],
    notes: [
      'The title names mean nearest-school distance and Doha.',
      'If the legend still says NEAR_DIST, label it in plain English.',
      'Do not add a census source. This case does not cite one.',
    ],
  },
  {
    id: 'lab-b',
    title: 'Lab B — your turn',
    emphasis: 'title',
    body: [
      'Symbolize `NEAR_DIST`.',
      'Export one A4 layout PDF.',
      'Write three bullets: pattern, limit, and why point counts matter for zone comparisons.',
    ],
    notes: [
      'Close by reminding them that a zone mean with one point is not the same kind of evidence as a zone mean with 3,320 points.',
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
