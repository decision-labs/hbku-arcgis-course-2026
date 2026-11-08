# GIS workflow: Owens et al. 2010

**Citation:** Owens PM, Titus-Ernstoff L, Gibson L, Beach ML, Beauregard S, Dalton MA. Smart density: a more accurate method of measuring rural residential density for health-related research. *Int J Health Geogr.* 2010;9:8. https://doi.org/10.1186/1476-072X-9-8

**Access:** Open access. See `ACCESS.md`.

## Research question

Do standard US Census geographic units (tract, block group, block) give a usable measure of residential density around rural schools, or do GIS buffers around the school (with census housing counts inside them) match true structure locations better?

## GIS flow

```mermaid
flowchart TB
  schools[School points]
  census[Census 2000 tracts / BG / blocks + housing]
  roads[Named road centerlines]
  e911[e911 residential structures]

  schools --> zoneDensity[Intersect school with census units]
  census --> zoneDensity
  zoneDensity --> outA[Tract / BG / block density]

  schools --> circle[1 km circle buffer]
  circle --> prorate[Select / pro-rate housing in blocks]
  census --> prorate
  prorate --> outB[Circle density]

  roads --> roadBuf[100 m road buffer]
  circle --> intersect[Intersect circle with road buffer]
  roadBuf --> intersect
  intersect --> outC[Circle ∩ road density]
  e911 --> truth[Count structures in same footprint]
  intersect --> truth
  truth --> outD[e911 truth density]

  outA --> compare[Regress / map vs e911]
  outB --> compare
  outC --> compare
  outD --> compare
```

## Data layers

| Layer | Role |
|-------|------|
| Vermont public school points (n = 335) | Neighborhood centers |
| US Census 2000 TIGER polygons: tract, block group, block | Standard density denominators |
| Census housing-unit counts | Numerator for density (units/acre) |
| Named road centerlines | Basis for 100 m road buffer |
| Vermont e911 residential structure points | Ground-truth density |
| Orthophotos (sample checks) | Locational QA |

Software noted: ArcGIS 9.2.

## Steps (GIS)

1. **Locate schools.** Load school points; check a 10% sample against orthophotos.
2. **Census-only density.** Intersect each school with its tract, block group, and block. Density = housing units ÷ land acres of that unit.
3. **1 km circle buffer.** Buffer each school at 1 km. Select census blocks wholly or partly inside the circle. Count full housing units for wholly contained blocks; **pro-rate** housing units for partial blocks by share of block area inside the circle. Density = those units ÷ acres of the circle.
4. **Road-network refine.** Buffer named road centerlines at 100 m (exclude limited-access and unnamed roads). **Intersect** that road buffer with the 1 km circle so undeveloped land drops out of the denominator. Recalculate density on the intersected area.
5. **e911 truth.** Intersect residential structures with the same 1 km × road-buffer footprint. Apply a 2.5 multi-family unit coefficient where needed. Density = estimated units ÷ developed acres.
6. **Validate.** Log-scale scatterplots and regressions of each method vs e911; map paired neighborhoods where census ranks disagree with e911.

## Outputs

- Five density surfaces/tables per school (tract, block group, block, 1 km circle, 1 km ∩ road buffer).
- R² about 0.61-0.66 for census methods vs about 0.90 for GIS buffers; closest fit is circle ∩ road buffer.
- Comparative maps of six school pairs where census block-group density looks similar but e911 density diverges.

## Policy claim

If you measure rural “neighborhood density” with census polygons alone, you can underestimate density and scramble which places look denser. That can warp links between density and health behaviors, and can misallocate services. Uniform GIS neighborhoods (circle + road buffer) with census counts inside them track real settlement better.

## Teaching day fit

**Days 3-4** (primary Day 4).

- Day 3: zone choice and rates (modifiable areal unit problem without naming it as jargon first).
- Day 4: Buffer, intersect, pro-rate join logic.

Qatar bridge: same idea when Census 2020 zones mix dense blocks with empty desert inside one polygon.

## Caveats

- Vermont e911 ground truth is rare; most places cannot validate the same way.
- Multi-family unit coefficient (2.5) is field-based; wrong for high-rise stock.
- Straight-line 1 km circle, not network distance.
- Rural US setting; urban continuous fabric behaves differently (authors say census can work better there).
