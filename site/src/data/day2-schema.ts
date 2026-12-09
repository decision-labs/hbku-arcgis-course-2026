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
    meaning: 'Municipality code / English name (shapefile-truncated). Don\'t use these as join keys.',
  },
  {
    name: 'Tot_Pop',
    meaning: 'Total population by zone. Build from census blocks (Summary Statistics + Join Field) for the scatter.',
    lab: true,
  },
  {
    name: 'Qatari_Hhd_Pct',
    meaning:
      'Share of households headed by a Qatari national, percent by zone. You build this in Lab D from block HHD_QATARI and HHD_TOT. Label it household share in percent on maps and in writing.',
    lab: true,
  },
  {
    name: 'Join_Count / POI_Dens_km2',
    meaning: 'POI points falling in each zone (Spatial Join) and optional points per km² using Area_SqKM. Lab E.',
    lab: true,
  },
];

const blockFields: SchemaField[] = [
  { name: 'ZONENO2020', meaning: 'Zone number on each block polygon. Case field for zone totals.', lab: true },
  { name: 'Population', meaning: 'People in the block (Lab C scatter aggregate).', lab: true },
  {
    name: 'HHD_QATARI',
    meaning: 'Households headed by a Qatari national in the block (count). Sum to zone in Lab D.',
    lab: true,
  },
  {
    name: 'HHD_TOT',
    meaning: 'Total households in the block. Denominator for Qatari household share.',
    lab: true,
  },
  { name: 'HHD_NQ', meaning: 'Non-Qatari-headed households (context only; Lab D uses Qatari share).' },
];

const poiFields: SchemaField[] = [
  { name: 'fclass', meaning: 'OSM feature class (shop, cafe, school, etc.). Explore after the join count map.' },
  { name: 'name', meaning: 'Place name when OSM has one (often blank).' },
  { name: 'Join_Count', meaning: 'How many POI points fell inside the zone (Spatial Join output).', lab: true },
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
  {
    title: 'Census blocks 2020',
    path: 'Data\\blocks\\census-blocks-2020.shp',
    summary: '6,704 block polygons (QND95). Population and household fields; aggregate to zones for Tot_Pop and Lab D.',
    fields: blockFields,
  },
  {
    title: 'OSM points',
    path: 'Data\\points\\points.shp',
    summary: '~5,950 POI points (QND95). Spatial Join to zones in Lab E.',
    fields: poiFields,
  },
];

export const day2SchemaNotes: string[] = [
  'Join ZONE_NO to ZONE_NO for economic attributes. Don\'t use municipality name fields.',
  'After Join Field, the zone layer should still show 91 features. Check Total_Econ, Private, and Prvt_Pct.',
  'These counts are economically active people. Count answers size. Share answers composition. The final layout map is Prvt_Pct.',
  'Census blocks and OSM points ship in the Day 2 start pack (same files as Day 1). Path: Data\\blocks\\ and Data\\points\\.',
  'Lab D: SUM HHD_QATARI and HHD_TOT by ZONENO2020, join to zones, Calculate Field Qatari_Hhd_Pct. Label maps as household share.',
  'Lab E: Spatial Join points into zones; map Join_Count (optional POI_Dens_km2). Compare to Total_Econ or Prvt_Pct from Lab A. OSM coverage is incomplete. Treat counts as a partial map of amenities and use them for spatial pattern.',
];
