import type { SchemaAcronym, SchemaField, SchemaLayer } from './schema-guide';

export const day2SchemaAcronyms: SchemaAcronym[] = [
  {
    term: 'ZONE_NO',
    meaning: 'Census zone number. The Day 2 join key on both the zone layer and the jobs table.',
  },
  {
    term: 'QND95',
    meaning: 'Qatar National Datum 1995 / Qatar National Grid (EPSG:2932), metres.',
  },
];

const zoneFields: SchemaField[] = [
  { name: 'ZONE_NO', meaning: 'Zone number. Join key.', lab: true },
  { name: 'Area_SqKM', meaning: 'Zone area in square kilometres.' },
  {
    name: 'MUNICIPAL_ / MUNICIPALI',
    meaning: 'Municipality code / English name (shapefile-truncated). Do not join on these.',
  },
];

const jobsFields: SchemaField[] = [
  { name: 'ZONE_NO', meaning: 'Zone number. Must match the zone layer.', lab: true },
  { name: 'Total_Econ', meaning: 'Count of economic activity / employment by zone. Size question.', lab: true },
  { name: 'Private', meaning: 'Private-sector count (still a count, not a share).' },
  {
    name: 'Prvt_Pct',
    meaning: 'Private-sector share, percent. Final hypothesis map field.',
    lab: true,
  },
  { name: 'Govt_Pct / GovEst_Pct', meaning: 'Government / government-establishment shares, percent.' },
  { name: 'Mixed_Pct / Diplo_Pct / NonPrt_Pct / Hsehld_Pct', meaning: 'Other sector shares, percent. Not required today.' },
];

export const day2SchemaLayers: SchemaLayer[] = [
  {
    title: 'Zones',
    path: 'Data\\zones\\zone-2020.shp',
    summary: '91 polygons in QND95. Also available as .gpkg / .geojson in the pack.',
    fields: zoneFields,
  },
  {
    title: 'Jobs table',
    path: 'Data\\tables\\jobs-by-zone-2020.csv',
    summary: '91 rows. One row per zone for the attribute join.',
    fields: jobsFields,
  },
];

export const day2SchemaNotes: string[] = [
  'Join ZONE_NO to ZONE_NO. Do not join on municipality name fields.',
  'After the join, the layer should still show 91 zones. Check Total_Econ, Private, and Prvt_Pct.',
  'Count answers size. Share answers composition. The final map is Prvt_Pct.',
];
