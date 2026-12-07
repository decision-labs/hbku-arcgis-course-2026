export type Slide = {
  id: string;
  title: string;
  body?: string[];
  quote?: { text: string; attribution?: string };
  image?: { src: string; alt: string; caption?: string };
  notes?: string[];
  /** Big title scale even when body/image would block auto-hero layout */
  emphasis?: 'title';
};

/**
 * Day 1 participant deck.
 * Opening arc is locked; body follows pptx + Deckset v1/v2 after the gap pass
 * (notes/day-01-pptx-gap-pass.md). Exercise click-paths stay on the Exercise page.
 */
export const day1Slides: Slide[] = [
  // --- Opening arc ---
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
      'Welcome. Hold the software for a moment. Lead with why place matters for policy.',
      'This week: spatial evidence for a policy question, not a software tour.',
    ],
  },
  {
    id: 'with-without',
    title: 'The same numbers, with and without geography',
    body: [
      'Without geography: one national total, or a table of zones with no map.',
      'With geography: those same zone numbers drawn on Qatar.',
      'A table can be true and still hide where the pattern sits.',
    ],
    image: {
      src: 'slides/day-01/population-density.jpeg',
      alt: 'Population density of Qatar by zone, 2020',
      caption: 'People per km² by zone, 2020. Source: Qatar Census 2020.',
    },
    notes: [
      'Do not invent a national figure. Point at the map pattern.',
      'Ask: what would you miss if you only saw a spreadsheet of zone totals?',
    ],
  },
  {
    id: 'cannot-answer',
    title: 'What you cannot answer without geography',
    body: [
      'Where density clusters inside the country.',
      'Which zones sit next to which.',
      'Who lives within a 15-minute drive of a clinic.',
      'Whether my chances of having my bike stolen are influenced by where I live.',
    ],
    notes: [
      'These need location, distance, or unevenness across space.',
      'Read the list slowly. Each bullet is a reason GIS belongs in a policy toolkit.',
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
      'Habits of mind, not software features. Walk the bullets, then the map.',
      'Switzerland example: see overlap and clustering of clients, staff, and population centers. Not our Qatar case.',
      'Project: https://spatialnexus.org/projects/client-workforce-distribution-mapping-using-gis-switzerland/',
    ],
  },
  {
    id: 'laws-bridge',
    title: 'Laws of geography',
    emphasis: 'title',
    body: ['First: nearness. Second: unevenness. Third: dependence.'],
    notes: [
      'Bridge only. Do not teach the laws here.',
      'Next three slides: First Law (Tobler), Second Law (heterogeneity), Third Law (dependence).',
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
      'Nearness itself is a research variable: services, exposure, and spillover.',
    ],
  },
  {
    id: 'places-differ',
    title: 'Second Law of Geography',
    emphasis: 'title',
    quote: {
      text: 'Places differ. Spatial heterogeneity.',
    },
    image: {
      src: 'slides/day-01/population-density.jpeg',
      alt: 'Uneven population density across Qatar zones',
      caption: 'Unevenness across space. Source: Qatar Census 2020.',
    },
    notes: [
      'Second Law. Spatial heterogeneity (Goodchild).',
      'Point at dark and pale zones: one national story would erase that contrast.',
      'A pattern that fits central Doha may fail elsewhere.',
    ],
  },
  {
    id: 'not-independent',
    title: 'Third Law of Geography',
    emphasis: 'title',
    quote: {
      text: 'Spatial dependence. Nearby observations are not independent.',
    },
    notes: [
      'Third Law in plain English. No Moran’s I in this workshop.',
      'A table can treat each row as a separate draw. Space does not.',
      'Neighbouring zones tend to share conditions.',
      'Put a map next to the table and ask whether the pattern clusters.',
      'Policy angle: treating zones as isolated can misstate risk or need.',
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
      'Visual follow-up to the Third Law. Left: neighbours resemble each other (positive autocorrelation). Right: values look random in space.',
      'We are not teaching Moran’s I. The label is on the figure; the takeaway is the map pattern.',
      'On a Qatar zone map, ask whether high density sits beside high density.',
      'If need clusters spatially, row-by-row tables and national averages miss the story.',
    ],
  },
  {
    id: 'laws-reflection',
    title: 'Five minutes with the laws',
    body: [
      'Write it down.',
      'Five minutes. For each law, one example from your work or life.',
      'Optional: share one example with the room.',
    ],
    notes: [
      'Cue First, Second, and Third Law from the prior slides.',
      'Five minutes of silent writing. For each law, an application from real life, research, or policy work.',
      'Then ask if anyone wants to share. Volunteers only. Do not put people on the spot.',
      'Take one or two shares if offered, then move on.',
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
      'Tuesday: pattern across zones. Wednesday: layout and source note. Thursday: distance / buffer.',
      'Tell them these words will keep coming back all week.',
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
      'Pptx “Geographic principle” / v2 “Three working ideas”. After the three law slides.',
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
      'From pptx / v2. Do not quote class breaks from memory.',
      'Caption says this figure is an external example. Our census pack is separate.',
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
      'Later days deepen buffers and overlays; today is the map of the idea.',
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
      'Bridge into the week spine. Software clicks stay on the Exercise page.',
      'Invite one spoken hypothesis from the room if time allows.',
    ],
  },

  // --- What GIS is ---
  {
    id: 'what-is-gis',
    title: 'What is GIS?',
    body: [
      'A Geographic Information System collects, stores, manages, analyses, visualises, and communicates data linked to location.',
      'It is a place on the Earth, and the facts about that place.',
    ],
    notes: [
      'Pptx definition slide. Keep plain English.',
      'Emphasise: location plus facts about that place.',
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
      'Zone 76 example on the figure; population cell may be blank on that demo graphic.',
      'Trace outline → table → “what is near this zone?”',
    ],
  },
  {
    id: 'five-parts',
    title: 'Five parts of a GIS',
    body: [
      'Hardware: the computer running ArcGIS Pro.',
      'Software: ArcGIS Pro.',
      'Data: boundaries and the statistics joined to them.',
      'People: analysts, planners, policymakers.',
      'Methods: density mapping, service-access analysis.',
    ],
    image: {
      src: 'slides/day-01-v2/what-is-gis.png',
      alt: 'Five components of GIS diagram',
      caption: 'Hardware, software, data, people, methods.',
    },
    notes: [
      'Pptx components table / v2 five-parts slide.',
      'Stress people and methods. GIS is not only software.',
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
      'Pro is specific; map habits are portable. Do not tour every platform.',
      'Scope for the week: layer, table, colour, layout.',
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
      'Point at each pane. Full launch steps are on the Exercise page.',
      'Screenshot may show a tutorial map. Panes match Qatar work.',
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
      'Save the project; data files stay in folders beside it.',
      'No click-by-click here. Send them to the Exercise page for launch steps.',
    ],
  },

  // --- Spatial data ---
  {
    id: 'where-and-what',
    title: 'Where, and what',
    body: [
      'Spatial data: location and shape.',
      'Attribute data: description: population, housing, employment, name, area, density.',
      'A census zone is the polygon; the table holds the zone number and municipality.',
    ],
    image: {
      src: 'slides/day-01-v2/census-zones-attribute-table.png',
      alt: 'Census zones on the map with attribute table open',
      caption: 'Click a row, the polygon highlights, and the other way round.',
    },
    notes: [
      'Pptx / v2: ZONE_NO and municipality fields.',
      'Click a row ↔ the polygon highlights. That link is the core of thematic mapping.',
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
      'Pptx geometry slide.',
      'Match each type to a Qatar example they will see in the pack.',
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
      'Population lives on areas in this course, not on facility points.',
      'Day 5 optional extension may reuse facilities with buffers.',
    ],
  },
  {
    id: 'lines-roads',
    title: 'Lines: roads',
    body: [
      'A line layer stores routes and networks.',
      'Distance along a road is not the same as a straight-line buffer. We note that on Day 3.',
    ],
    image: {
      src: 'slides/day-01-v2/roads-qatar.png',
      alt: 'Road network over Qatar',
      caption: 'OpenStreetMap roads. Source: OSM; Qatar Atlas boundaries.',
    },
    notes: [
      'Preview only: road distance vs straight-line buffer comes later.',
      'Do not run network analysis today.',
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
      'Pptx vector model slide.',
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
      src: 'slides/day-01/raster-grid.png',
      alt: 'Raster grid counting education facilities',
      caption: '10 km cells counting education facilities. Source: Qatar Atlas.',
    },
    notes: [
      'Exercises 6 and 10 use the COP30 DEM in the start pack: Data\\dem\\output_hh.tif.',
      'Today: know what a raster is; do not dig into Image Analyst.',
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
      'Satellite image = raster example. Zones for census work = vector.',
      'One-line takeaway: match the data model to the question.',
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
      'This is the thematic-map idea in one sentence.',
      'Garbage in the field → misleading colour on the page.',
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
      'Start packs should not pre-solve fields participants must derive (see Day 2 POP_DENS feedback).',
      'Say which layer they open in today’s lab so they are not lost in Catalog.',
    ],
  },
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
      'One beat only: projections distort. The face makes it obvious without equations.',
      'Source: Elements of map projection with applications to map and chart construction (1921). Via FlowingData: https://flowingdata.com/2014/01/13/map-projections-illustrated-with-a-face/',
      'Bridge to the next slide: for buffers and metres in Qatar, we use QND95.',
    ],
  },
  {
    id: 'qnd95',
    title: 'Qatar National Grid (QND95)',
    body: [
      'Distance on QND95 is in metres.',
      'A 5 km buffer is 5,000 metres on this grid.',
      'Latitude-longitude files use a different system. Pro can draw both.',
    ],
    image: {
      src: 'slides/day-01/qnd95-metres-grid.png',
      alt: 'Geographic lat-long in degrees compared with QND95 eastings and northings in metres on Qatar census zones',
      caption:
        'Census zones on QND95 (EPSG:2932). Metres on this grid. Source: Qatar Census 2020 zone boundaries (course pack).',
    },
    notes: [
      'Metres matter when they build buffers later in the week.',
      'Point at the right panel: eastings and northings, not degrees.',
      'Do not teach projection math. Just name QND95 and metres.',
    ],
  },

  // --- Attributes, formats, scale, integration ---
  {
    id: 'attributes',
    title: 'Attribute data and tables',
    body: [
      'Each spatial feature links to a record in a table.',
      'Columns are fields: ZONE_NO, municipality name, population, density.',
      'Select a row ↔ select the shape on the map.',
    ],
    notes: [
      'Pptx attribute slide / Exercise 4 idea without click-by-click.',
      'Select row ↔ select shape. That is how they check a join later.',
    ],
  },
  {
    id: 'formats',
    title: 'Common GIS data formats',
    body: [
      'Shapefile: older; field names truncated to 10 characters.',
      'File geodatabase: Esri folder of layers.',
      'GeoJSON: text; keeps longer field names; good for exchange.',
      'CSV / Excel: tables to join when a key matches.',
      'GeoTIFF: raster imagery or surfaces.',
    ],
    image: {
      src: 'slides/day-01-v2/shapefile-arcmap.jpg',
      alt: 'Example shapefile layers in a GIS',
      caption: 'Shapefiles are common, and they chop long field names.',
    },
    notes: [
      'Tie to Day 1/2 feedback: prefer GeoJSON or GDB for census zones.',
      'Warn once about shapefile 10-character field names. It bites joins.',
    ],
  },
  {
    id: 'join-table',
    title: 'A table that can join',
    body: [
      'A CSV of indicators joins to zones when the key matches (for example ZONE_NO).',
      'Wrong key → empty joins or duplicated rows.',
      'Check the key in both tables before you colour the map.',
    ],
    image: {
      src: 'slides/day-01-v2/csv-attribute-table.jpg',
      alt: 'Example attribute table for a join',
      caption: 'Keys must match type and values.',
    },
    notes: [
      'Preview of Day 2. Keys must match type and values (ZONE_NO).',
      'Do not run the full join workflow on this slide.',
    ],
  },
  {
    id: 'spatial-join',
    title: 'Spatial join',
    body: [
      'Join by location, not only by matching keys.',
      'Which zone contains this point? Which facilities fall inside this area?',
    ],
    image: {
      src: 'slides/day-01/spatial-join-basic-idea.png',
      alt: 'Diagram of points assigned to polygons through a spatial join',
      caption:
        'Source: Python for Geospatial Data Analysis (https://pythongis.org/part2/chapter-06/nb/06-spatial-join.html).',
    },
    notes: [
      'Contrast with the prior slide: keys vs where features sit on the map.',
      'Day 4 goes deeper. Today name the idea only.',
    ],
  },
  {
    id: 'scale-extent',
    title: 'Scale, resolution, and extent',
    body: [
      'Scale: how much detail the map shows.',
      'Resolution: cell size for rasters; how fine the grid is.',
      'Extent: the geographic window you are looking at.',
      'These change what a layer can support and how far you should push a claim.',
    ],
    notes: [
      'Pptx / v2 scale slide.',
      'Policy so what: do not overclaim from a coarse grid or a zoomed-in window.',
    ],
  },
  {
    id: 'integration',
    title: 'Spatial data integration',
    body: [
      'Combine layers from different sources: boundaries, tables, facilities, imagery.',
      'Watch CRS, keys, and dates before you treat them as one answer.',
      'A policy map is the readable product: title, legend in words, year, source.',
    ],
    image: {
      src: 'slides/day-01-v2/spatial-data-integration.png',
      alt: 'Diagram of combining spatial datasets',
    },
    notes: [
      'Pptx Exercise 10 theme: DEM swap is open feedback.',
      'Keep light: CRS, keys, dates before one combined answer.',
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
      'Today’s deliverable checklist. Cite the census on every layout.',
      'Legend in words, not only a colour bar.',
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
      'Flip mentally to the density map from the opening. Same country, different story.',
      'Day 3 goes deeper on rates vs counts and classification.',
    ],
  },
  {
    id: 'exercise-pointer',
    title: 'Hands-on today',
    body: [
      'Exercise page: open the Day 1 start pack, colour population or density, export a page.',
      'Data page: Google Drive links for datasets and the full package.',
      'Feature-service demo: add a layer from a URL when that link is live.',
    ],
    notes: [
      'Do not paste Exercise 1–10 click walls here. Send them to /day-1/exercise/.',
      'End of concepts: open the Exercise page and start the lab.',
    ],
  },
];
