# GIS workflow: Hashem 2015

**Citation:** Hashem N. Assessing spatial equality of urban green spaces provision: a case study of Greater Doha in Qatar. *Local Environment.* 2015;20(3):386-399. https://doi.org/10.1080/13549839.2013.855182

**Access:** Paywalled. Workflow reconstructed from the published abstract and article metadata only. Refine after library PDF access. See `ACCESS.md`.

## Research question

Are public parks in Greater Doha adequate and evenly distributed relative to population by administrative zone, and where could vacant land close the gap to adopted park standards?

## GIS flow

```mermaid
flowchart TB
  zones[Admin zone polygons]
  pop[Population by zone]
  parks[Public park polygons]
  vacant[Vacant / land-cover parcels]
  standard[Park standard ha per 1000]

  zones --> join[Join population to zones]
  pop --> join
  parks --> area[Sum park hectares by zone]
  join --> rate[ha per 1000 people]
  area --> rate
  standard --> flag[Flag zones below standard]
  rate --> flag
  flag --> map[Choropleth of provision]
  vacant --> overlay[Select vacant parcels in deficient zones]
  flag --> overlay
  overlay --> shortlist[Candidate park sites]
```

## Data layers (from abstract / keywords)

| Layer (expected) | Role |
|------------------|------|
| Administrative zones of Greater Doha | Reporting units |
| Population by zone | Denominator for provision ratio |
| Public park / urban green space polygons | Numerator (area) |
| Remote-sensing derived land cover / vacant parcels | Candidate sites to add parks |
| Adopted park standard (ha per 1,000 people) | Benchmark |

Exact sensor year, CRS, and park inventory source need confirmation from the full PDF.

## Steps (GIS) - reconstructed

1. **Map parks and population.** Assemble public-park polygons and population by zone (join table to zone polygons).
2. **Compute provision ratio.** For each zone: park hectares ÷ (population / 1000) → ha per 1,000 people.
3. **Compare to standard.** Flag zones below the adopted parks standard; report the observed range (abstract: 0-0.03, mid values around 0.43-0.48, highs 0.92-0.99; mean about 0.37 ha/1,000).
4. **Spatial distribution.** Map the ratio (choropleth) to show inequality across zones.
5. **Remediation search.** Identify vacant parcels (remote sensing / land inventory) inside deficient zones that meet minimum area and distribution criteria for new parks.
6. **Policy output.** Quantify deficit and shortlist candidate parcels per zone.

Likely tools: attribute join, field calculation (rate), classify/symbolize, overlay or select vacant parcels within deficient zones. Confirm clip/intersect details in the PDF.

## Outputs

- Zone-level park provision ratios and map of under-provision.
- Average about 0.37 ha per 1,000 population; most zones below standard (per abstract).
- Candidate vacant parcels to raise provision toward the standard.

## Policy claim

Greater Doha’s public parks are insufficient relative to population in most administrative zones. Planners can use GIS rates (area per 1,000 people) plus vacant-land overlay to target new green space where the deficit is largest.

## Teaching day fit

**Days 3-5** (strongest local fit of this reading set).

- Day 3: rates vs raw park area; legend as a policy claim.
- Day 4: overlay deficient zones with vacant land / land use.
- Day 5: briefing map for “where to add parks.”

## Caveats

- Full methods unread (paywall). Treat layer names and tool sequence as provisional.
- “Equality” here is spatial provision vs population, not full equity (income, nationality, gender, disability access).
- Standards and zone boundaries age; refresh with current Census / Municipality layers for class use.
- Remote-sensing vacant land can miss ownership and planning constraints.
