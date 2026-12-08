import { chatLabel, courseUrl, shortCourseUrl, teachingAssistantName } from './site';

export type Slide = {
  id: string;
  title: string;
  body?: string[];
  pre?: string;
  quote?: { text: string; attribution?: string; example?: string };
  image?: { src: string; alt: string; caption?: string };
  notes?: string[];
  /** Big title scale even when body/image would block auto-hero layout */
  emphasis?: 'title';
};

/**
 * Day 1 participant deck.
 * Coarse pacing: morning concepts → Lab A (Ex 1–6) → lunch → short map claims → Lab B.
 * Exercise click-paths stay on the Exercise page.
 */
export const day1Slides: Slide[] = [
  // --- Opening + day plan ---
  {
    id: 'title',
    title: 'Maps that answer a question',
    body: [
      'GIS, spatial thinking, and geographic data for public-policy research.',
      'HBKU College of Public Policy · Decision Labs',
    ],
    image: {
      src: 'slides/day-01/qatar-municipalities.png',
      alt: 'Qatar municipalities',
      caption: 'Municipalities as a first look at geography in Qatar.',
    },
    notes: [
      'Welcome. Hold ArcGIS Pro for the first concept block.',
      'Today: morning concepts → Lab A → lunch → short concepts on projections, QND95, formats, layout, and count vs density → Lab B.',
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
      'Put this up early and let people scan it before the first lab.',
      'Mention the short link and say Hassan is available on the course chat.',
    ],
  },
  {
    id: 'instructor',
    title: 'Your instructor',
    body: [
      'Eng. Shoaib Burq',
      'CTO, Decision Labs',
      'Geospatial software engineer',
      'Creator of Geobase',
      'University of Melbourne, Geomatic Engineering',
    ],
    notes: [
      'Short bio only. Shoaib is CTO at Decision Labs and creator of Geobase.',
      'On the Maven page, he is described as a geospatial software engineer with 15+ years building production geospatial systems, including open-source PostGIS tooling and humanitarian mapping.',
      'Keep the framing simple: this workshop is about using spatial evidence to answer policy questions clearly.',
    ],
  },
  {
    id: 'day-flow',
    title: 'Today’s flow',
    emphasis: 'title',
    body: [
      '1. Morning concepts: why place, laws, GIS, ArcGIS Pro, geometry',
      '2. Lab A: open ArcGIS Pro, add layers, read the table (Exercises 1–6)',
      '3. Lunch',
      '4. Short concepts: QND95, layout, count vs density',
      '5. Lab B: one population map and a page you can export',
    ],
    notes: [
      'Say the shape of the day. We start with the morning concept block, then open ArcGIS Pro together for Lab A before lunch.',
      'After lunch, a short concept block on projections, QND95, formats, layout, and count vs density leads into the deliverable map.',
      'Steps live on the Exercise page.',
    ],
  },
  {
    id: 'numbers-table',
    title: 'The numbers as a table',
    body: ['Sample rows from the zone layer.'],
    image: {
      src: 'slides/day-01/zone-table-sample.svg',
      alt: 'Sample rows from the Qatar zone attribute table',
      caption:
        'Sample rows from the Qatar Census 2020 zone layer: ZONE_NO, population, area, density.',
    },
    notes: [
      'This is the same kind of information we will map later: zone code, total population, area, density.',
      'These are real fields from the Qatar Census 2020 zone layer, shown as a small sample.',
      'You can read each row clearly, but you still cannot see where the zones sit relative to each other.',
    ],
  },
  {
    id: 'numbers-map',
    title: 'The numbers on a map',
    body: ['Pattern appears immediately.'],
    image: {
      src: 'slides/day-01/population-density.jpeg',
      alt: 'Population density of Qatar by zone, 2020',
      caption: 'People per km² by zone, 2020. Source: Qatar Census 2020.',
    },
    notes: [
      'Now put those values back onto geography. The units are still people per square kilometre, but the question changes.',
      'Your eye starts to see concentration, contrast, and adjacency.',
      'That is the jump from rows to spatial evidence.',
    ],
  },
  {
    id: 'cannot-answer',
    title: 'What you cannot answer without geography',
    body: [
      'Where do jobs cluster inside the country.',
      'Which zones sit next to which.',
      'Who lives within a 15-minute drive of a clinic.',
      'Whether my chances of having my bike stolen are influenced by where I live.',
    ],
    notes: [
      'These need location, distance, or unevenness across space.',
      'Read the list slowly.',
    ],
  },
  {
    id: 'spatial-thinking',
    title: 'Spatial thinking',
    body: [
      'Where things sit, how far apart, and how they cluster or spread.',
      'What sits near them, and what changed between places or years.',
    ],
    image: {
      src: 'slides/day-01/switzerland-client-workforce-cluster-map.webp',
      alt: 'Clients, employees, and population in Switzerland, graduated symbols on one map',
      caption:
        'Clients (red), employees (green), population (gray). Source: Spatial Nexus.',
    },
    notes: [
      'Habits of mind, not software features.',
      'Switzerland example is not our Qatar case.',
    ],
  },
  {
    id: 'laws-bridge',
    title: 'Laws of geography',
    emphasis: 'title',
    body: ['First: nearness. Second: unevenness. Third: dependence.'],
    notes: [
      'Bridge only. Next three slides take each law.',
    ],
  },
  {
    id: 'tobler',
    title: "Tobler's First Law of Geography",
    emphasis: 'title',
    quote: {
      text: 'Everything is related to everything else, but near things are more related than distant things.',
      attribution: 'Waldo Tobler, 1970',
    },
    notes: [
      'Neighbouring places tend to look more alike than places far apart.',
      'Nearness itself is a research variable.',
    ],
  },
  {
    id: 'places-differ',
    title: 'Second Law of Geography',
    emphasis: 'title',
    quote: {
      text: 'Places differ, so a pattern that fits one part of Qatar may fail elsewhere.',
      example:
        'Example: housing pressure can be high in central Doha and much lower in outer zones.',
    },
    image: {
      src: 'slides/day-01/population-density.jpeg',
      alt: 'Uneven population density across Qatar zones',
      caption: 'Unevenness across space. Source: Qatar Census 2020.',
    },
    notes: [
      'Say it plainly, then give the example.',
      'Point at dark and pale zones.',
      'Housing pressure can be high in central Doha and much lower in outer zones.',
    ],
  },
  {
    id: 'not-independent',
    title: 'Third Law of Geography',
    emphasis: 'title',
    quote: {
      text: 'Nearby zones often share conditions, so observations close together are not independent.',
      example:
        'Example: a zone with high housing pressure often sits beside zones with high housing pressure too.',
    },
    notes: [
      'Say it plainly, then give the example.',
      "If one zone has high housing pressure, nearby zones may too.",
      "We skip Moran's I in this workshop.",
    ],
  },
  {
    id: 'spatial-autocorrelation',
    title: 'Spatial autocorrelation',
    emphasis: 'title',
    body: ['Nearby values tend to be similar.'],
    image: {
      src: 'slides/day-01/spatial-autocorrelation.png',
      alt: 'Clustered, patchy, and random spatial patterns with Moran scatterplots',
      caption:
        'Source: Blas Benito, spatialRF talk (https://blasbenito.github.io/spatialRF_talk/).',
    },
    notes: [
      'Visual follow-up to the Third Law. Skip the statistic labels.',
      'Ask whether high density sits beside high density on a Qatar zone map.',
    ],
  },
  {
    id: 'laws-reflection',
    title: 'Five minutes with the laws',
    body: [
      'Write it down. Five minutes. One example per law from your work or life.',
      'To spark ideas (write your own):',
      '1. Nearness: house prices usually look like the houses next door.',
      '2. Places differ: conclusions based on density in Doha may fail in a northern town like Al Khor.',
      '3. Dependence: high-crime neighbourhoods often sit next to other high-crime neighbourhoods.',
      'Optional: share one example with the room.',
    ],
    notes: [
      'Silent writing. These prompts are there to spark ideas, not to copy.',
      'Volunteers only for share.',
    ],
  },
  {
    id: 'geo-variables',
    title: 'Geographic variables',
    body: [
      'Location. Distance. Density.',
      'Neighbourhood. Adjacency. Exposure.',
    ],
    notes: [
      'These words come back all week.',
    ],
  },
  {
    id: 'geo-principle',
    title: 'Geography turns into a policy question',
    body: [
      'Spatial dependence: Are high-density zones clustered with their neighbours?',
      'Spatial heterogeneity: Which zones differ in density or housing?',
      'Comparable places: Which zones are alike enough that a comparison is fair?',
    ],
    notes: [
      'Translate each idea into a question a ministry memo could ask.',
    ],
  },
  {
    id: 'questions-map-takes',
    title: 'Questions a map can take',
    body: [
      'Where are people concentrated?',
      'Which areas sit close to a public facility?',
      'Where is housing pressure concentrated?',
      'Which zones changed the most?',
    ],
    image: {
      src: 'slides/day-01-v2/population-change-2010-2015.png',
      alt: 'Example population change map',
      caption: 'Example change map (external student project). Our census pack is separate.',
    },
    notes: [
      'Do not quote class breaks from memory. Caption says external example.',
    ],
  },
  {
    id: 'question-picks-method',
    title: 'A question picks a method',
    body: [
      'Where are people concentrated? → colour the zones.',
      'Are neighbouring zones alike? → look for clusters.',
      'How do zones differ? → compare one column.',
      'What is close to a facility? → a buffer.',
      'What changed? → two years side by side.',
    ],
    notes: [
      'Name the method before opening a tool.',
    ],
  },
  {
    id: 'hypothesis-bridge',
    title: 'A hypothesis that needs geography',
    body: [
      'State a research hypothesis that requires geospatial data and analysis techniques, and check it.',
      'Worked example: Qatar census zones, where people lived in 2020, and whether that pattern is uneven across space.',
    ],
    notes: [
      'Software clicks stay on the Exercise page.',
    ],
  },

  // --- GIS + ArcGIS Pro + geometry (still morning concepts) ---
  {
    id: 'what-is-gis',
    title: 'What is GIS?',
    body: [
      'A Geographic Information System collects, stores, manages, analyses, visualises, and communicates data linked to location.',
      'It is a place on the Earth, and the facts about that place. Hardware, software, data, people, and methods all count.',
    ],
    notes: [
      'Location plus facts. People and methods matter as much as software.',
    ],
  },
  {
    id: 'place-and-facts',
    title: 'A place and the facts about it',
    body: [
      'Location: where is it?',
      'Attributes: population, housing, labour force, a name.',
      'Relationships: what sits near it?',
    ],
    image: {
      src: 'slides/day-01-v2/place-and-facts.png',
      alt: 'Diagram of a zone outline linked to an attribute table',
      caption: 'Outline = place. Table = facts.',
    },
    notes: [
      'Trace outline → table → what is near this zone?',
    ],
  },
  {
    id: 'software',
    title: 'ArcGIS Pro this week',
    body: [
      'Labs run in ArcGIS Pro.',
      'The concepts transfer to QGIS and other GIS software.',
      'This week: add a layer, read its table, colour the map, make a layout.',
    ],
    notes: [
      'ArcGIS Pro is specific; map habits are portable.',
    ],
  },
  {
    id: 'pro-window',
    title: 'The ArcGIS Pro window',
    body: [
      'Ribbon: Map, Insert, Analysis, View.',
      'Contents: layer list; check box on/off; order is draw order.',
      'Map: pan and zoom.',
      'Catalog: project, folders, datasets.',
    ],
    image: {
      src: 'slides/day-01-v2/arcgis-pro-interface.jpg',
      alt: 'ArcGIS Pro interface with Contents, map, and Catalog',
      caption: 'Tutorial map in the screenshot; panes are the same for Qatar.',
    },
    notes: [
      'Point at each pane. Launch steps are on the Exercise page.',
    ],
  },
  {
    id: 'pro-more',
    title: 'Table, symbology, status bar',
    body: [
      'Attribute table: rows for the selected layer.',
      'Symbology: field and colours.',
      'Status bar: scale and coordinates.',
      'Geoprocessing: analysis tools (same side of the window as Catalog).',
    ],
    notes: [
      'Lab A starts after the geometry block.',
    ],
  },
  {
    id: 'where-and-what',
    title: 'Where, and what',
    body: [
      'Spatial data: location and shape.',
      'Attribute data: description: population, housing, employment, name, area, density.',
      'A census zone is the polygon; the table holds the zone number and related fields.',
    ],
    image: {
      src: 'slides/day-01-v2/census-zones-attribute-table.png',
      alt: 'Census zones on the map with attribute table open',
      caption: 'Click a row, the polygon highlights, and the other way round.',
    },
    notes: [
      'They will do this in Lab A.',
    ],
  },
  {
    id: 'geometry',
    title: 'Point, line, polygon',
    body: [
      'Point: school, hospital, monitoring station.',
      'Line: road, coastline, pipeline.',
      'Polygon: census zone, municipality, park.',
    ],
    image: {
      src: 'slides/day-01-v2/vector-point-line-polygon.jpg',
      alt: 'Point, line, and polygon geometry examples',
    },
    notes: [
      'Lab A loads all three.',
    ],
  },
  {
    id: 'point-area-qatar',
    title: 'Points and areas in Qatar',
    body: [
      'Education facilities as points.',
      'Census zones as areas.',
      'Population for this course is recorded on areas (blocks and zones).',
    ],
    image: {
      src: 'slides/day-01/point-and-area.png',
      alt: 'Education facilities and zones',
      caption: 'Source: Qatar Atlas.',
    },
    notes: [
      'Population lives on areas in this course.',
    ],
  },
  {
    id: 'lines-roads',
    title: 'Lines: roads',
    body: [
      'A line layer stores routes and networks.',
      'Distance along a road differs from a straight-line buffer. We come back to that later in the week.',
    ],
    image: {
      src: 'slides/day-01-v2/roads-qatar.png',
      alt: 'Road network over Qatar',
      caption: 'OpenStreetMap roads. Source: OSM; Qatar Atlas boundaries.',
    },
    notes: [
      'No network analysis today. Roads appear in Lab A.',
    ],
  },
  {
    id: 'vector-model',
    title: 'Vector data model',
    body: [
      'Discrete geometries: points, lines, polygons.',
      'Each feature has a location and can link to a row of attributes.',
      'Best when boundaries and exact locations matter.',
    ],
    notes: [
      'Census zones are the main vector layers this week.',
    ],
  },
  {
    id: 'raster-model',
    title: 'Raster data model',
    body: [
      'A grid of cells or pixels.',
      'Each cell stores one value: elevation, temperature, a count, a satellite band.',
      'Best for continuous surfaces and imagery.',
    ],
    image: {
      src: 'slides/day-01/raster-satellite-imagery-explainer.jpg',
      alt: 'Raster data model explainer showing pixels, cell values, and a terrain surface',
      caption: 'Raster data model explainer from the original Day 1 workshop deck.',
    },
    notes: [
      'Exercise 6 opens Data\\dem\\output_hh.tif.',
    ],
  },
  {
    id: 'vector-vs-raster',
    title: 'Vector or raster',
    body: [
      'Vector: features with a table; sharp boundaries.',
      'Raster: a grid of values; continuous fields and images.',
      'Choose the model that matches the question.',
    ],
    image: {
      src: 'slides/day-01-v2/satellite-doha.png',
      alt: 'Satellite image of Doha as a raster example',
      caption: 'A satellite image is a raster. Source: ESA.',
    },
    notes: [
      'Zones = vector. Satellite = raster.',
    ],
  },
  {
    id: 'shape-column',
    title: 'A shape and a column',
    body: [
      'A zone is a shape on the map and a row in a table.',
      'Colouring the map colours a column in that row.',
      'If the number is wrong, the colour is wrong.',
    ],
    image: {
      src: 'slides/day-01/shape-and-column.png',
      alt: 'Zone with attribute table',
      caption: 'Zone 76. Source: Qatar Atlas Zone2020.',
    },
    notes: [
      'Lab B uses this on population or density.',
    ],
  },
  {
    id: 'census-blocks-file',
    title: 'Census blocks',
    body: [
      'File: `census-blocks-2020.geojson`',
      'Finer layer for population count in the course pack.',
    ],
    image: {
      src: 'slides/day-01/population-distribution-by-zone-2020.jpg',
      alt: 'Population distribution map used here as a geography cue for the census blocks file',
      caption:
        'No dedicated blocks preview image is currently in this folder; keep the file name visible and stress that blocks are the finer census layer.',
    },
    notes: [
      'Keep the file name visible.',
      'This folder does not currently have a dedicated blocks map image, so use the map as a geography cue while stressing that blocks are the finer census layer.',
    ],
  },
  {
    id: 'census-zones-file',
    title: 'Census zones',
    body: [
      'File: `census-zones-2020.geojson`',
      'Larger reporting units for density, layouts, and joins.',
    ],
    image: {
      src: 'slides/day-01/population-density-by-zone-2020.jpg',
      alt: 'Population density by zone in Qatar',
      caption: 'Zones are the main reporting layer for maps and joins in the course.',
    },
    notes: [
      'This is the easier reporting layer to read on a map.',
      'It is the layer we open first in Lab A and the layer we join to tomorrow.',
    ],
  },
  {
    id: 'blocks-zones',
    title: '6,704 blocks and 91 zones',
    body: [
      'Both layers are the 2020 census.',
      'Population count is on the blocks.',
      'Zones are larger units. Density and area live there in many packs.',
    ],
    notes: [
      'Lab A opens zones first. Lab B: say which layer to colour.',
    ],
  },
  {
    id: 'data-model',
    title: 'Our data model',
    body: [
      '`census-zones-2020.geojson` is the main layer for Day 1.',
      '`census-blocks-2020.geojson` gives the finer population units.',
      'Join rule: blocks `ZONENO2020` → zones `ZONE_NO`.',
      "Tomorrow's jobs CSV also joins on `ZONE_NO`.",
    ],
    notes: [
      'Keep this slide lean: two file roles and one join rule.',
      'Name the blocks-to-zones key out loud: `ZONENO2020` to `ZONE_NO`.',
      "Preview tomorrow's jobs CSV on the same zone code. Do not join on names.",
    ],
  },
  {
    id: 'data-model-diagram',
    title: 'Data model',
    pre: `+----------------------------------+      ZONENO2020 -> ZONE_NO      +----------------------------------+
| Census blocks                    | ------------------------------> | Census zones                     |
| file: census-blocks-2020.geojson |                                 | file: census-zones-2020.geojson |
| folder: Data\\blocks             |                                 | folder: Data\\zones             |
| key: ZONENO2020                  |                                 | key: ZONE_NO                    |
| field: Population                |                                 | main map layer                  |
+----------------------------------+                                 +----------------------------------+
                                                                           ^
                                                                           |
                                                                           | join on ZONE_NO
                                                                           |
                                                              +----------------------------------+
                                                              | Jobs CSV (Day 2)                |
                                                              | file: jobs-by-zone-2020.csv     |
                                                              | folder: Data\\tables            |
                                                              | one row per zone                |
                                                              | key: ZONE_NO                    |
                                                              +----------------------------------+

Support: points.geojson, Roads.shp, output_hh.tif.`,
    notes: [
      'Read this as a simple zone-centered model, not a workflow chart.',
      "Keep zones in the center. Point left for blocks and right for tomorrow's jobs CSV.",
      'Support layers stay in the one-line footnote because they are context, not the main join logic.',
    ],
  },

  // --- Lab A ---
  {
    id: 'lab-a',
    title: 'Lab A — your turn',
    emphasis: 'title',
    body: [
      'Open the Day 1 Exercise page. Do Exercises 1–6.',
      '1. New project and the ArcGIS Pro window',
      '2. Navigate Qatar on a basemap',
      '3. Add census zones',
      '4. Open the attribute table',
      '5. Add points and roads',
      '6. Add the DEM raster',
      'About one hour. Then lunch.',
    ],
    notes: [
      'Send them to /day-1/exercise/. Walk the room.',
      'Stop for lunch. Short concepts resume before Lab B.',
    ],
  },

  // --- After lunch: map claims ---
  {
    id: 'projections-change-shape',
    title: 'Projections change shape',
    body: [
      'A flat map is a choice, not a copy of the globe.',
      'Every projection stretches distance, area, or shape somewhere.',
      'Qatar census layers use a local grid tuned to this country.',
    ],
    image: {
      src: 'slides/day-01/map-projection-with-a-face.png',
      alt: 'World map shown in multiple map projections, each with a simple face to show how shapes stretch',
      caption:
        'Source: Elements of map projection with applications to map and chart construction (1921). Via FlowingData: https://flowingdata.com/2014/01/13/map-projections-illustrated-with-a-face/',
    },
    notes: [
      'Welcome back. Short concept block before Lab B.',
      'Bridge to QND95.',
    ],
  },
  {
    id: 'geographic-coordinates',
    title: 'Geographic coordinates',
    body: [
      'Latitude and longitude locate places with angular values in degrees.',
      'They are good for global reference and sharing locations.',
      'Degrees are not the same as local ground distance.',
    ],
    image: {
      src: 'slides/day-01/geographic-coordinate-system.jpg',
      alt: 'Illustration of a geographic coordinate system with latitude and longitude on a globe',
      caption:
        'Source: Kalmix, "Beyond WGS84: Geographic Coordinate Systems".',
    },
    notes: [
      'Use this image first to ground latitude and longitude as degrees, not metres.',
      'Keep it simple: geographic coordinates are good for locating places, but not for expressing local distance directly.',
      'Full source: https://www.kalmixtech.com/blogs/blog/beyond-wgs84-geographic-coordinate-systems',
    ],
  },
  {
    id: 'qnd95-local-metres',
    title: 'QND95 / local metres',
    body: [
      'QND95 is the local projected grid used in this course.',
      'Its units are metres, so distance and buffers behave the way we expect.',
      'A 5 km buffer is 5,000 metres on QND95.',
    ],
    image: {
      src: 'slides/day-01/qatar-surface-map-qnd-context.jpg',
      alt: 'Surface geological map of Qatar with projected grid lines',
      caption: 'Source: ResearchGate figure after Jacques Leblanc (2008).',
    },
    notes: [
      'Now move from degrees to the Qatar working grid.',
      'Point to the grid and say this is why local projected systems matter for a practical class: when we buffer, measure, or compare distance, the map units are metres.',
      'Full figure page: https://www.researchgate.net/figure/Surface-geological-map-of-Qatar-Centre-for-GIS-Unofficial-southern-border-See-legend_fig1_280042253',
    ],
  },
  {
    id: 'formats',
    title: 'Common GIS data formats',
    body: [
      'Shapefile: older; field names truncated to 10 characters.',
      'File geodatabase: Esri folder of layers.',
      'GeoJSON: text; keeps longer field names.',
      'CSV / Excel: tables to join when a key matches.',
      'GeoTIFF: raster imagery or surfaces.',
    ],
    image: {
      src: 'slides/day-01-v2/shapefile-arcmap.jpg',
      alt: 'Example shapefile layers in a GIS',
      caption: 'Shapefiles are common, and they chop long field names.',
    },
    notes: [
      'Pack uses GeoJSON for zones and GeoTIFF for the DEM.',
    ],
  },
  {
    id: 'later-this-week',
    title: 'Later this week',
    body: [
      'Join a table when the key matches (for example ZONE_NO).',
      'Spatial join: match by location, not only by key.',
      'Watch CRS, keys, and dates before you treat two layers as comparable.',
      'Scale and resolution change how far you should push a claim.',
    ],
    notes: [
      'Preview only. Tomorrow we join. Name the traps today.',
    ],
  },
  {
    id: 'layout',
    title: 'On the map page',
    body: [
      'Title',
      'Legend in words',
      'Year: 2020',
      'Source: Qatar Census 2020, National Planning Council',
    ],
    notes: [
      'Lab B deliverable checklist.',
    ],
  },
  {
    id: 'count-density',
    title: 'Count and density',
    body: [
      'Total people in a zone ≠ people per square kilometre.',
      'A large zone can hold many people and still look pale on density.',
      'Both can support different versions of the same hypothesis.',
    ],
    image: {
      src: 'slides/day-01/population-distribution-by-zone-2020.jpg',
      alt: 'Population count by zone',
      caption: 'Compare with the density map on the opening slides.',
    },
    notes: [
      'Same country, two readings. Day 3 goes deeper on rates vs counts.',
    ],
  },

  // --- Lab B + close ---
  {
    id: 'lab-b',
    title: 'Lab B — your turn',
    emphasis: 'title',
    body: [
      'Exercise page: Afternoon lab: one population map.',
      'Colour population on blocks, or density on zones',
      'New layout: title, legend in words, year, source',
      'Export PDF',
      'Done when the page is clear and ready to share.',
    ],
    notes: [
      'Send them to the afternoon lab section. Stretch: Exercises 9–10.',
    ],
  },
  {
    id: 'close',
    title: 'Close',
    body: [
      'Today: why place matters, open ArcGIS Pro, one Qatar population page',
      'Tomorrow: join a table to zones and map one clean indicator',
    ],
    notes: [
      'One-breath recap. Pack up when the PDF is saved.',
    ],
  },
];
