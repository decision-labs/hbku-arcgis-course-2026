import type { Slide } from './day1-slides';
import { chatLabel, courseUrl, shortCourseUrl, teachingAssistantName } from './site';

/**
 * Day 4 participant deck (optional schools extension).
 * Site Day 4 = schools. Reshma's archive labeled the same case Day-03.
 */
export const day4Slides: Slide[] = [
  {
    id: 'title',
    title: 'Schools and mean nearest distance',
    body: [
      'Day 4 optional extension: Doha schools and straight-line access.',
      'HBKU College of Public Policy · Decision Labs',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools mapped in Doha Municipality',
      caption: '65 public schools (red) and 76 private schools (blue) in Doha Municipality.',
    },
    notes: [
      'This is the optional schools overlay after the healthcare day.',
      'Reshma’s zip called this case Day-03. On the course site it is Day 4.',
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
    notes: ['Use this as a quick reset before the schools map.'],
  },
  {
    id: 'schools',
    title: '65 public schools and 76 private schools',
    body: [
      '141 schools in Doha Municipality. Red is public. Blue is private.',
      'School points are Qatar GISnet POIs from the GIS Center, Ministry of Municipality.',
    ],
    image: {
      src: 'slides/day-04/public-private-schools-doha.jpg',
      alt: 'Public and private schools in Doha',
      caption: 'Public schools in red. Private schools in blue. Outlines are Doha zones.',
    },
    notes: [
      'Do not count dots off the picture. Use the case counts: 65 and 76.',
      'The study area is Doha Municipality, 57 zones, on QND95.',
    ],
  },
  {
    id: 'residential-points',
    title: '35,221 residential points',
    body: [
      'Each point comes from a residential land-use polygon.',
      'The points approximate residential locations. They are not households.',
    ],
    notes: [
      'Feature To Point already ran. Leave it closed.',
      'Students do not rebuild these points in class.',
    ],
  },
  {
    id: 'straight-line',
    title: 'Straight line, in metres',
    body: [
      'NEAR_DIST is planar distance on QND95.',
      '400 m is the analytical threshold in this case, not a national standard.',
    ],
    notes: [
      'Road distance and walking distance are separate measures.',
      'The Near tool already ran. Leave it closed.',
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
      '16,913 points (48.02%) sit within 400 m.',
      '18,308 points (51.98%) sit beyond 400 m.',
    ],
  },
  {
    id: 'zone-means',
    title: 'Mean distance by zone',
    body: [
      'Field NEAR_DIST on doha-zones-school-access.',
      'Zone means run from 234.93 m to 10,941.88 m.',
    ],
    image: {
      src: 'slides/day-04/mean-nearest-school-distance-doha.jpg',
      alt: 'Mean nearest-school distance by Doha zone',
      caption: 'Darker means a longer mean straight-line distance to the nearest school.',
    },
    notes: [
      'Median of zone means: 428.88 m. Mean of zone means: 858.36 m.',
      'Read ZONE_NO in the table before you name a dark polygon.',
    ],
  },
  {
    id: 'zone-50',
    title: 'Zone 50 has 3,320 points',
    body: [
      'NEAR_DIST there is 1,522.53 m.',
      'Zone 57: 10,941.88 m, 1 point. Zone 58: NEAR_DIST is null.',
    ],
    notes: [
      'A mean from 1 point is a weak comparison with a mean from 3,320 points.',
      'Null is empty. It is not zero metres.',
    ],
  },
  {
    id: 'limits',
    title: 'What this map does not say',
    body: [
      'It does not measure road or walking distance.',
      'It does not include school capacity or seats.',
      'The residential points are not households.',
    ],
    notes: [
      'Keep the honesty note short. Then send them to the layout.',
    ],
  },
  {
    id: 'layout',
    title: 'On the map page',
    body: [
      'Title, legend in metres, and a line that the distance is a straight line.',
      'Source: Qatar GISnet, GIS Center, Ministry of Municipality. Residential land use: Ministry of Municipality.',
    ],
    notes: [
      'If the legend still says NEAR_DIST, rename it to mean distance to the nearest school (m).',
      'Do not add a census source. This case does not cite one.',
    ],
  },
  {
    id: 'pair',
    title: 'Schools and mean distance',
    body: [
      'Which map shows the schools, and which shows mean nearest-school distance?',
    ],
    image: {
      src: 'slides/day-04/mean-nearest-school-distance-doha.jpg',
      alt: 'Mean nearest-school distance by zone',
      caption: 'Ask which dark zone has 3,320 points. The answer is Zone 50 after they read the table.',
    },
    notes: [
      'Left/schools map: red public, blue private.',
      'Right/distance map: darkest class 4,243.16 m to 10,941.88 m.',
    ],
  },
];
