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
    title: 'Healthcare facilities',
    path: 'Data\\facilities\\healthcare-facilities.shp',
    summary:
      '42 points in QND95. Separate files: phcc.shp (27) and hmc.shp (15). Combined layer also ships as healthcare-facilities.gpkg.',
    fields: facilityFields,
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
];

export const day3SchemaNotes: string[] = [
  'Lab fields are marked lab. You mainly need facility points plus Population on blocks.',
  'Agency totals for teaching: 27 PHCC + 15 HMC = 42 mapped facilities. Facility_T on the combined layer is a classroom label and may not match those separate-file counts one-for-one.',
  '5 km is straight-line map distance in QND95 metres, not road distance or travel time.',
  'These 42 facilities may not include every public or private clinic in Qatar.',
  'Shapefile names truncate long source fields (for example HC_SHORT_N, ZONE_, MUNICIPALI).',
];
