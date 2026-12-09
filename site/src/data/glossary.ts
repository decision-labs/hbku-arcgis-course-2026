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
    title: 'Foundations',
    entries: [
      {
        term: 'Attribute table',
        definition:
          'An attribute table is the spreadsheet behind a map layer. Each row is one feature, and each column holds a fact such as population or a zone identifier. Reading the table is how you check what a map is really showing.',
      },
      {
        term: 'Basemap',
        definition:
          'A basemap is background context such as streets or imagery. It helps readers place the evidence layer in familiar geography.',
      },
      {
        term: 'CRS / coordinate system',
        definition:
          'A coordinate reference system (CRS) defines how map positions are stored and measured. Distances and areas are only trustworthy when layers share a suitable CRS for the job. This course uses QND95 for distance work in Qatar.',
      },
      {
        term: 'Count vs rate (or density)',
        definition:
          'A count is how many people, jobs, or facilities sit in a place. A rate or density divides that count by a base such as population or area. When zones differ in size or population, rates support fairer comparisons across places.',
      },
      {
        term: 'Join (attribute)',
        definition:
          'An attribute join attaches columns from a table to map features that share a key field. The match runs on that identifier, so the geometries do not need to be rebuilt.',
      },
      {
        term: 'Layout',
        definition:
          'A layout is the page you export for a memo or briefing. It holds the map frame plus legend, title, north arrow, scale bar, and a source note so a reader can trust the figure.',
      },
      {
        term: 'QND95',
        definition:
          'QND95 is Qatar National Datum 1995 on the Qatar National Grid (EPSG:2932). Distances on this grid are in metres, which makes it a practical choice for buffers and nearest-distance work in Qatar.',
      },
      {
        term: 'Thematic map',
        definition:
          'A thematic map shows one measured story with symbology, such as population by zone. Start from a policy question, and let the map answer that question.',
      },
      {
        term: 'Vector vs raster',
        definition:
          'Vector data stores points, lines, and polygons with an attribute table. Raster data stores a grid of cells, as in elevation or imagery. Most maps in this course use vector zones and points.',
      },
      {
        term: 'Zone / ZONE_NO',
        definition:
          'A zone is a census or planning polygon used as the map unit. ZONE_NO is the zone number that joins population and other tables to those polygons.',
      },
    ],
  },
  {
    id: 'access-overlay',
    title: 'Access and overlay',
    entries: [
      {
        term: 'Buffer',
        definition:
          'A buffer is a ring of fixed distance around a feature. It answers who or what falls inside a chosen straight-line threshold. Road travel time is a separate kind of reach measure.',
      },
      {
        term: 'Erase / Pairwise Erase',
        definition:
          'Erase removes the area of one layer from another. After you erase a service area from a study area, the leftover polygons show places that sit outside the chosen threshold.',
      },
      {
        term: 'Isochrone',
        definition:
          'An isochrone is a polygon of places reachable within a set travel time on the road network. It describes reach by time rather than by a fixed straight-line distance.',
      },
      {
        term: 'Overlay',
        definition:
          'Overlay combines layers by location through tools such as intersect, erase, union, or spatial join. The result lets you ask who or what falls inside or outside a service area.',
      },
    ],
  },
  {
    id: 'spatial-stats',
    title: 'Spatial stats',
    entries: [
      {
        term: 'ANN (Average Nearest Neighbor)',
        definition:
          'Average Nearest Neighbor summarizes whether a whole set of points tends to cluster or disperse. A ratio under 1 usually points to clustering. The statistic is one global number for that set, so it does not show where clusters sit on the map.',
      },
      {
        term: 'Kernel Density',
        definition:
          'Kernel Density builds a surface that shows where points pile up inside a search radius. Hotter cells mean more facilities nearby. The surface describes concentration of facilities, which is a different claim from how far homes sit from the nearest site.',
      },
      {
        term: 'Location Quotient (LQ)',
        definition:
          'A location quotient compares supply per person in a zone with a wider reference average. It answers relative supply questions rather than travel-distance questions.',
      },
      {
        term: 'LQ > 1',
        definition:
          'An LQ above 1 means the zone has relatively more supply per people than the reference average. An LQ below 1 means relatively less. Raw facility counts can mislead when populations differ across zones.',
      },
      {
        term: 'Ripley’s K',
        definition:
          'Ripley’s K asks whether clustering or dispersion holds across many distances. When observed K sits above the confidence envelope at a distance, the points look clustered at that scale.',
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
          'A definition query hides features that fail a condition without deleting them from the layer. Use it when you want the map to keep only rows that meet an analytical filter.',
      },
      {
        term: 'Feature To Point',
        definition:
          'Feature To Point turns each polygon into one point, usually placed inside the polygon. Those points stand in for the polygons when a tool needs point inputs.',
      },
      {
        term: 'Graduated Colors',
        definition:
          'Graduated colors symbolize a numeric field with a colour ramp by class. Darker or lighter shades track higher or lower values, depending on the ramp you choose.',
      },
      {
        term: 'Join vs Spatial Join',
        definition:
          'An attribute join matches features on a shared identifier. A spatial join matches features on location, such as inside, nearest, or intersecting.',
      },
      {
        term: 'Near / NEAR_DIST',
        definition:
          'Near writes the straight-line distance from each input feature to the nearest feature in another layer. NEAR_DIST stores that distance in metres when the map is on QND95. Road or walking distance is a separate measure.',
      },
      {
        term: 'Spatial Join',
        definition:
          'A spatial join transfers attributes, counts, or averages based on where features sit relative to each other. Common policy uses include counting facilities per zone and averaging nearest distance by zone.',
      },
    ],
  },
  {
    id: 'data-fields',
    title: 'Data and fields',
    entries: [
      {
        term: 'Join_Count',
        definition:
          'Join_Count is a field Spatial Join adds to show how many join features matched each target. When you average access by zone, that count is the sample size behind the mean. A high mean built on one location is thinner evidence than the same mean built on thousands.',
      },
      {
        term: 'Res_Share',
        definition:
          'Res_Share is the residential land-use share inside a zone among the land-use classes you selected. A residential-share filter keeps zones that are mostly residential on that basis, so a small housing pocket is less likely to pull a largely non-residential zone onto an access map.',
      },
      {
        term: 'RULEID',
        definition:
          'RULEID is an integer land-use class code in the course land-use layer. Residential classes use specific codes in the pack; keep those codes as given rather than inventing labels for other values.',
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
