import type { SchemaAcronym, SchemaField, SchemaLayer } from './schema-guide';

export const day3SchemaAcronyms: SchemaAcronym[] = [
  {
    term: 'PHCC',
    meaning: 'Primary Health Care Corporation — primary-care health centres.',
  },
  {
    term: 'HMC',
    meaning: 'Hamad Medical Corporation — hospital and secondary / tertiary facilities.',
  },
  {
    term: 'QND95',
    meaning: 'Qatar National Datum 1995 / Qatar National Grid (EPSG:2932), metres.',
  },
  {
    term: 'ORS',
    meaning: 'OpenRouteService — OSM-based routing / isochrone API (no ArcGIS Network Analyst needed).',
  },
  {
    term: 'Isochrone',
    meaning: 'Polygon of places reachable within a set travel time on the road network.',
  },
];

const facilityFields: SchemaField[] = [
  { name: 'HC_NAME', meaning: 'Facility name (English).', lab: true },
  { name: 'A_HC_NAME', meaning: 'Facility name (Arabic), when present.' },
  { name: 'Facility_T', meaning: 'On the combined layer: PHCC or HMC label.', lab: true },
  { name: 'HC_KEY', meaning: 'Facility identifier from the source service.' },
  { name: 'HC_CODE', meaning: 'Facility code (mainly on PHCC / combined).' },
  { name: 'HC_SHORT_N', meaning: 'Short name (shapefile-truncated).' },
  { name: 'X / Y', meaning: 'Point coordinates in the layer CRS.' },
  { name: 'ZONE_', meaning: 'Zone-related code from source (shapefile-truncated).' },
  { name: 'STREET / PIN / BUILDING_N', meaning: 'Address / parcel fields when present.' },
];

const blockFields: SchemaField[] = [
  { name: 'Population', meaning: 'Census 2020 population count for the block.', lab: true },
  { name: 'ZONENO2020', meaning: 'Zone number linking the block to a 2020 zone.' },
  { name: 'AREA_SQKM', meaning: 'Block area in square kilometres.' },
  { name: 'BLK_NO / BLK_CODE', meaning: 'Block identifiers.' },
  { name: 'MUNI_EN / ZONE_EN / DIST_EN', meaning: 'Municipality, zone, and district names (English).' },
  { name: 'TOTAL_BLDG', meaning: 'Building count on the block.' },
  { name: 'HHD_TOT', meaning: 'Total households (other HHD_* fields split household types).' },
];

const zoneFields: SchemaField[] = [
  { name: 'ZONE_NO', meaning: 'Zone number. Orientation only on Day 3.', lab: true },
  { name: 'Area_SqKM', meaning: 'Zone area in square kilometres.' },
  {
    name: 'MUNICIPAL_ / MUNICIPALI',
    meaning: 'Municipality code / English name (shapefile-truncated). Do not join on these.',
  },
];

export const day3SchemaLayers: SchemaLayer[] = [
  {
    title: 'Combined facilities (required for the lab)',
    path: 'Data\\facilities\\healthcare-facilities.shp',
    summary:
      'Classroom merge of PHCC + HMC into one point layer (42 features, QND95). Use this file for Add Data and for the 5 km buffer. Also ships as healthcare-facilities.gpkg.',
    fields: facilityFields,
  },
  {
    title: 'PHCC only (optional)',
    path: 'Data\\facilities\\phcc.shp',
    summary:
      '27 Primary Health Care Corporation centres from the official GIS Qatar layer. Optional: inspect or symbolise primary care separately. Not required for the buffer.',
    fields: [
      { name: 'HC_NAME', meaning: 'Health centre name.', lab: true },
      { name: 'HC_KEY / HC_CODE', meaning: 'Source identifiers.' },
    ],
  },
  {
    title: 'HMC only (optional)',
    path: 'Data\\facilities\\hmc.shp',
    summary:
      '15 Hamad Medical Corporation hospitals and specialty sites. Optional: inspect or symbolise hospitals separately. Not required for the buffer. Attribute table is thinner than PHCC.',
    fields: [
      { name: 'HC_NAME', meaning: 'Facility name.', lab: true },
      { name: 'HC_KEY', meaning: 'Source identifier.' },
      { name: 'X / Y', meaning: 'Point coordinates.' },
    ],
  },
  {
    title: 'Census blocks',
    path: 'Data\\blocks\\census-blocks-2020.shp',
    summary: '6,704 polygons. Census 2020. Population sums to 2,846,118 in this pack.',
    fields: blockFields,
  },
  {
    title: 'Zones (optional context)',
    path: 'Data\\zones\\zone-2020.shp',
    summary: '91 polygons in QND95. Context only for Day 3; not required for the buffer.',
    fields: zoneFields,
  },
  {
    title: 'Stretch: PHCC + HMC multi-ring drive isochrones (optional)',
    path: 'Data\\isochrones\\healthcare-drive-isochrones.shp',
    summary:
      'Optional stretch only — not required for the Day 3 PDF. Multi-ring drive-time polygons from all 42 mapped PHCC + HMC points (OpenRouteService driving-car; ranges 5 / 10 / 15 / 30 / 60 minutes → [300, 600, 900, 1800, 3600] seconds), reprojected to QND95. Add Data in ArcGIS Pro from the shapefile. Compare with the 5 km Euclidean buffer; do not replace it. Also ships healthcare-drive-isochrones-union.shp and optional .gpkg copies. Older local copies may still include healthcare-15min-drive-isochrones.shp (15-minute ring only).',
    fields: [
      { name: 'HC_NAME / HC_KEY', meaning: 'Facility identity carried from healthcare-facilities.shp.' },
      { name: 'Facility_T', meaning: 'PHCC or HMC classroom label on each polygon.', lab: true },
      { name: 'value', meaning: 'Travel-time range in seconds (300 / 600 / 900 / 1800 / 3600).' },
      { name: 'minutes', meaning: 'Same range in minutes (5 / 10 / 15 / 30 / 60) — use for symbology.' },
    ],
  },
];

export const day3SchemaNotes: string[] = [
  'Why the combined file: the lab asks for one 5 km buffer around all mapped facilities. Buffering healthcare-facilities.shp once is simpler than buffering PHCC and HMC and then merging the results.',
  'Necessary for the exercise: healthcare-facilities.shp (or the .gpkg) plus the census blocks. phcc.shp and hmc.shp are optional extras.',
  'Agency totals for teaching: 27 PHCC + 15 HMC = 42. Facility_T on the combined layer is a classroom label and may not match those separate-file counts one-for-one.',
  'Lab fields are marked lab. You mainly need facility points plus Population on blocks.',
  '5 km is straight-line map distance in QND95 metres.',
  'For travel-time access, see the optional stretch isochrones layer or the live ORS section on the exercise page.',
  'These 42 facilities may not include every public or private clinic in Qatar.',
  'Shapefile names truncate long source fields (for example HC_SHORT_N, ZONE_, MUNICIPALI).',
  'Stretch isochrones: optional multi-ring drive-time polygons from all 42 mapped PHCC + HMC facilities (OpenRouteService; 5 / 10 / 15 / 30 / 60 minutes). Compare with the 5 km buffer. ORS uses static OSM speeds. Regenerate with scripts/fetch-hmc-isochrones-ors.py and an ORS free key, or try QGIS / ArcGIS Online services.',
];