import type { SchemaAcronym, SchemaField, SchemaLayer } from './schema-guide';

export const day2SchemaAcronyms: SchemaAcronym[] = [
  {
    term: 'ZONE_NO',
    meaning: 'Census zone number. The Day 2 join key on zones and the economic-sector layer.',
  },
  {
    term: 'ZONENO2020',
    meaning: 'Zone number on Day 1 census blocks. Join to zones ZONE_NO when building Tot_Pop.',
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
  {
    name: 'Tot_Pop',
    meaning: 'Total population by zone. Not in the start pack. Build from census blocks for the scatter.',
    lab: true,
  },
];

const economicFields: SchemaField[] = [
  { name: 'ZONE_NO', meaning: 'Zone number. Must match the zone layer.', lab: true },
  {
    name: 'Total_Econ',
    meaning: 'Economically active people in the zone (2020). Size question.',
    lab: true,
  },
  {
    name: 'Private',
    meaning: 'Economically active people in the private sector (a count).',
  },
  {
    name: 'Government / GovEst / Mixed / Diplomatic / NonProfit / Household',
    meaning: 'Economically active people in each sector. Start pack has counts only.',
  },
  {
    name: 'Prvt_Pct',
    meaning: 'Private-sector share, percent. You Calculate Field this (and the other *_Pct fields). Final map field.',
    lab: true,
  },
  {
    name: 'Govt_Pct / GovEst_Pct / Mixed_Pct / Diplo_Pct / NonPrt_Pct / Hsehld_Pct',
    meaning: 'Other sector shares. Calculate Field each after adding the fields.',
  },
];

export const day2SchemaLayers: SchemaLayer[] = [
  {
    title: 'Zones',
    path: 'Data\\zones\\zone-2020.shp',
    summary: '91 polygons in QND95. No prebuilt Tot_Pop.',
    fields: zoneFields,
  },
  {
    title: 'Economic sectors by zone',
    path: 'Data\\economic\\Population_by_Major_Economic_Sectors_by_Zone_2020\\Population_by_Major_Economic_Sectors_by_Zone_2020.shp',
    summary:
      '91 polygons. Counts of economically active people by sector (2020). Counts only at start; calculate *_Pct before mapping shares.',
    fields: economicFields,
  },
];

export const day2SchemaNotes: string[] = [
  'Join ZONE_NO to ZONE_NO for economic attributes. Do not join on municipality name fields.',
  'After Join Field, the zone layer should still show 91 features. Check Total_Econ, Private, and Prvt_Pct.',
  'These counts are economically active people. Count answers size. Share answers composition. The final layout map is Prvt_Pct.',
  'For the scatter, add Day 1 census-blocks, Summary Statistics (SUM Population by ZONENO2020), Join Field onto zones as Tot_Pop.',
];
