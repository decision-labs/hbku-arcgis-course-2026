# GIS workflow: Ngolanye et al. 2024

**Citation:** Ngolanye NA, Kisovi L, Kibutu T, Muiruri P. Mapping the spatial patterns of ethnic segregation and its implications to urban policy in Nairobi city. *Computational Urban Science.* 2024;4:41. https://doi.org/10.1007/s43762-024-00154-w

**Access:** OA PDF in this folder. See `ACCESS.md`.

## Research question

Where and how strongly are Nairobi’s five largest ethnic groups (Kikuyu, Luhya, Kisii, Luo, Kamba) residentially segregated at the location level, and which clusters should urban policy target?

## GIS flow

```mermaid
flowchart TB
  census[KNBS 2019 10% sample ethnicity]
  locations[Nairobi location polygons]

  census --> join[Aggregate / join counts to locations]
  locations --> join
  join --> shares[Group shares by location]
  shares --> id[Index of Dissimilarity]
  shares --> moran[Local Moran cluster-outlier]
  id --> tables[Segregation tables]
  moran --> maps[HH / LL / HL / LH maps]
  tables --> policy[Target locations for inclusive policy]
  maps --> policy
```

## Data layers

| Layer | Role |
|-------|------|
| 2019 Kenya Population and Housing Census 10% sample (KNBS), geocoded / attributed to locations | Ethnicity counts (346,793 people in the five groups from 435,388 households in the sample frame) |
| Nairobi location (neighborhood) boundaries | Spatial units (chosen to limit MAUP relative to coarser units) |
| City / constituency / ward context layers | Study-area framing (17 constituencies, 85 wards noted) |

Software: STATA 16.1 and Geo-segregation Analyzer for Index of Dissimilarity (ID); ArcGIS 10.8 Spatial Statistics for Anselin Local Moran’s I.

## Steps (GIS / spatial stats)

1. **Assemble ethnicity by location.** Aggregate five-group counts to location polygons (join census sample attributes to boundaries).
2. **Index of Dissimilarity.** Compute ID for group pairs / multi-group evenness at city and location scales (equation as in paper; STATA + Geo-segregation Analyzer).
3. **Local Moran’s I.** For each group’s share (or count) by location, run Cluster and Outlier Analysis (Anselin Local Moran’s I) with row standardization to reduce size bias.
4. **Classify clusters.** Map High-High, Low-Low, High-Low, Low-High, and insignificant locations (p < 0.01 or 0.05 as reported).
5. **Interpret for policy.** Mark locations with severe concentration or outlier patterns for targeted inclusion and resource allocation.

## Outputs

- ID tables showing strength of segregation among the five groups.
- Local Moran maps (Fig. 3a-e) for Kamba, Luo, Kisii, Kikuyu, Luhya.
- Policy discussion: use cluster maps to target interventions where socio-spatial divide is sharpest.

## Policy claim

Nairobi shows clear ethnic spatial clustering. Dissimilarity scores plus Local Moran maps give planners concrete locations for inclusive urban policy and fairer service allocation.

## Teaching day fit

**Days 3-4.**

- Day 3: join census attributes to zones; map a share (rate), not only raw counts.
- Day 4 optional / instructor stretch: hot spot or cluster-outlier idea (only if Spatial Analyst / Spatial Statistics is available and class pace allows).
- Keep ethnicity as a published case study; for Qatar labs stay with demographic or housing indicators HBKU approves.

## Caveats

- 10% census sample; small locations can be noisy.
- ID and Moran results change with unit size (MAUP); location-level choice is a design decision.
- Segregation maps can stigmatize places if presented without care; teach citation ethics and responsible framing.
- Causal drivers (history, housing markets, colonial planning) need qualitative context beyond the GIS output.
