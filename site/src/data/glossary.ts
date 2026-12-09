/** Plain-English glossary for the whole intensive. Policy-student audience. */

export type GlossaryEntry = {
  term: string;
  definition: string;
};

export type GlossaryGroup = {
  id: string;
  title: string;
  entries: GlossaryEntry[];
};

export const glossaryGroups: GlossaryGroup[] = [
  {
    id: 'foundations',
    title: 'Foundations (Days 1–2)',
    entries: [
      {
        term: 'Attribute table',
        definition:
          'The spreadsheet behind a map layer: one row per feature, columns for facts (population, ZONE_NO, sector counts). Reading the table is how you check what a map is really showing.',
      },
      {
        term: 'Basemap',
        definition:
          'Background context (streets, imagery). It orients the eye. It is not usually the evidence layer you analyse.',
      },
      {
        term: 'CRS / coordinate system',
        definition:
          'How map positions are stored and measured. Wrong CRS makes distances and areas wrong. This course uses QND95 for distance work.',
      },
      {
        term: 'Count vs rate (or density)',
        definition:
          'A count is how many (people, jobs, schools). A rate divides by a base (per person, per km²). Counts favour large or populous zones; rates answer “relative to what?” Prefer rates when comparing zones of different size or population.',
      },
      {
        term: 'Join (attribute)',
        definition:
          'Attaches columns from a table to features that share a key field (for example ZONE_NO). No geometry match required. Day 2 joins census / sector tables to zones.',
      },
      {
        term: 'Layout',
        definition:
          'A page for export: map frame, legend, title, north arrow, scale, and source note. A map for a memo needs a readable layout, not only a colourful layer.',
      },
      {
        term: 'QND95',
        definition:
          'Qatar National Datum 1995 / Qatar National Grid (EPSG:2932). Distances on this grid are in metres. Confirm the map is on QND95 before trusting buffers or NEAR_DIST.',
      },
      {
        term: 'Thematic map',
        definition:
          'A map that shows one measured story with symbology (for example population by zone). Start from a policy question; the map should answer it.',
      },
      {
        term: 'Vector vs raster',
        definition:
          'Vector = points, lines, polygons with an attribute table. Raster = a grid of cells (elevation, imagery). Most of this course is vector zones and points.',
      },
      {
        term: 'Zone / ZONE_NO',
        definition:
          'Census / planning polygon used as the map unit. ZONE_NO is the zone number — the join key for population, sector shares, LQ, Res_Share, and access tables.',
      },
    ],
  },
  {
    id: 'access-overlay',
    title: 'Access and overlay (Day 3)',
    entries: [
      {
        term: 'Buffer',
        definition:
          'A ring of fixed distance around a feature (Day 3: 5 km around healthcare facilities). Straight-line buffer ≠ road travel time.',
      },
      {
        term: 'Erase / Pairwise Erase',
        definition:
          'Removes the area of one layer from another. Day 3 uses it to show places outside the 5 km healthcare buffer — who sits farther from care on that screen.',
      },
      {
        term: 'Isochrone',
        definition:
          'A polygon of places reachable within a set travel time on the road network (Day 3 optional stretch: multi-ring 5 / 10 / 15 / 30 / 60 minute drive bands). Different from a fixed-distance buffer.',
      },
      {
        term: 'Overlay',
        definition:
          'Combining layers by location (intersect, erase, union, spatial join) so you can ask who or what falls inside / outside a service area.',
      },
    ],
  },
  {
    id: 'spatial-stats',
    title: 'Spatial stats (Day 4)',
    entries: [
      {
        term: 'ANN (Average Nearest Neighbor)',
        definition:
          'One summary for a set of points: are they closer together than random placement would produce? Ratio under 1 usually means clustered. It does not show where clusters sit on the map.',
      },
      {
        term: 'Kernel Density',
        definition:
          'A surface that shows where points pile up inside a search radius (Day 4 uses 1,000 m). Hotter cells mean more schools nearby. Needs Spatial Analyst. Density of schools is not the same as how far homes are.',
      },
      {
        term: 'Location Quotient (LQ)',
        definition:
          'Compares schools per person in a zone to the Doha-wide average used in the lab. Relative supply, not travel distance.',
      },
      {
        term: 'LQ > 1',
        definition:
          'The zone has relatively more schools per people than the city average used here. LQ < 1 means relatively fewer. Raw school counts mislead when populations differ.',
      },
      {
        term: 'Ripley’s K',
        definition:
          'Asks whether clustering (or dispersion) holds across many distances, not only nearest-neighbour scale. Observed K above the confidence envelope at a distance means clustered at that scale.',
      },
    ],
  },
  {
    id: 'map-tools',
    title: 'Map tools',
    entries: [
      {
        term: 'Definition Query',
        definition:
          'A filter that hides features that fail a condition without deleting them. Day 4 keeps the access map to Res_Share > 0.30.',
      },
      {
        term: 'Feature To Point',
        definition:
          'Turns each polygon into one point (usually inside the polygon). Day 4 uses it on residential land use. Points stand in for polygons; they are not households.',
      },
      {
        term: 'Graduated Colors',
        definition:
          'Symbolises numeric fields with a colour ramp by class (for example population, Prvt_Pct, All_LQ, or mean NEAR_DIST). Darker or lighter means higher or lower values, depending on the ramp.',
      },
      {
        term: 'Join vs Spatial Join',
        definition:
          'Attribute join matches on a shared ID. Spatial Join matches on location (inside, nearest, intersecting). Day 4 uses both.',
      },
      {
        term: 'Near / NEAR_DIST',
        definition:
          'Near writes the straight-line distance from each input feature to the nearest feature in another layer. NEAR_DIST is that distance in metres on QND95. Road or walking distance is a separate measure.',
      },
      {
        term: 'Spatial Join',
        definition:
          'Transfers attributes (and counts or averages) based on where features sit relative to each other. Day 4 uses it for school counts per zone and for mean NEAR_DIST by zone.',
      },
    ],
  },
  {
    id: 'data-fields',
    title: 'Data and fields (Day 4 access map)',
    entries: [
      {
        term: 'Join_Count',
        definition:
          'Field Spatial Join adds: how many join features matched each target. For zone mean access, it is the sample size behind the mean. A high mean on 1 point is thinner evidence than the same mean on thousands.',
      },
      {
        term: 'Res_Share',
        definition:
          'Residential land-use area ÷ (residential + other selected land-use area) inside the zone. Not zone polygon area. Class keep rule: Res_Share > 0.30.',
      },
      {
        term: 'RULEID',
        definition:
          'Integer land-use class code in the Day 4 GDB. Residential after municipal clip is RULEID IN (1, 2). Do not invent labels for other codes.',
      },
    ],
  },
];

export function glossaryTermCount(groups: GlossaryGroup[] = glossaryGroups): number {
  return groups.reduce((n, g) => n + g.entries.length, 0);
}

/** @deprecated Prefer glossaryGroups / glossaryTermCount */
export const day4GlossaryGroups = glossaryGroups;
/** @deprecated Prefer glossaryTermCount */
export const day4GlossaryTermCount = glossaryTermCount;
