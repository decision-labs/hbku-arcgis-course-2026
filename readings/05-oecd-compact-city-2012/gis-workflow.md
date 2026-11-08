# GIS workflow: OECD Compact City Policies 2012

**Citation:** OECD. *Compact City Policies: A Comparative Assessment.* OECD Green Growth Studies. Paris: OECD Publishing; 2012. https://doi.org/10.1787/9789264167865-en

**Access:** OA PDF in this folder. See `ACCESS.md`.

## Research question

What is a “compact city” for comparative policy, which spatial indicators can measure it across OECD metro areas, and which policy instruments cities use to pursue density, proximity, and access?

This is a policy assessment report with GIS-backed indicators, not a single ArcGIS case study.

## GIS flow

```mermaid
flowchart TB
  metro[OECD metro / admin boundaries]
  builtup[Built-up / urban land mask]
  population[Population counts]
  transit[Transit networks / stations]
  services[Local services and homes]

  metro --> extent[Define urban extent]
  builtup --> extent
  extent --> density[Population on urban land]
  population --> density
  extent --> proximity[Containment / density gradient / commute]
  transit --> access[Share near transit; modal share]
  population --> access
  services --> match[Match homes to local services]
  density --> compare[Compare metros + link to policy instruments]
  proximity --> compare
  access --> compare
  match --> compare
```

## Data layers (indicator construction)

| Layer / input | Role |
|---------------|------|
| Administrative / metropolitan boundaries | Reporting geography |
| Built-up / urban land (satellite-derived; Angel et al. Atlas of Urban Expansion and related GIS pixel methods) | Denominator for density on urban land |
| Population (UN / national sources; 24-hour average population where used) | Numerator for density |
| Transport networks / stations | Share of population near transit; modal share inputs |
| Local services and housing locations (case metros, e.g. Melbourne, Vancouver) | Match of homes to services |
| Commute distance / modal share statistics | Proximity and accessibility performance |

Chapter 3 defines core compact-city indicators and applies them to large OECD metros. Table 3.4 lists sources for population density on urban land.

## Steps (spatial measurement, high level)

1. **Define the metro / urban extent.** Use OECD metro definitions and built-up land masks (GIS on built-up pixels inside admin boundaries).
2. **Density indicators.** Population ÷ urban land (and population ÷ total land) to show intensity of use of developed land.
3. **Proximity / containment signals.** Urban land share, density gradients from the core, commute distances.
4. **Accessibility indicators.** Modal share of public transport; population living near stations/network; matching of local services to homes (mapped for selected metros).
5. **Compare metros.** Rank and chart indicators; pair with survey of compact-city policies and case studies (Melbourne, Paris, Toyama, Vancouver, and others in later chapters).
6. **Policy link.** Connect indicator gaps to instruments: urban growth boundaries, transit-oriented densification, retrofit of existing fabric, mixed use.

## Outputs

- Core indicator set (Table 3.2) and metro comparisons (density maps, gradients, transit proximity figures).
- Survey of national/local compact-city instruments.
- Strategy chapters on goals, dense proximate development, retrofit, diversity/QoL, and governance.

## Policy claim

Compactness means dense and proximate development, linked by public transport, with accessible local services and jobs. Measuring density on urban land (with GIS built-up extents) and access to transit/services gives cities a shared language for green-growth urban policy.

## Teaching day fit

**Day 1 (concepts), light touch later.**

- Open the week with three words students will map: density, proximity, access.
- Do not assign the whole PDF. Assign Chapter 1 definitions + skim of Chapter 3 indicator list.
- Days 3-5 labs operationalize pieces (rate maps; facility buffers) without needing OECD data.

## Caveats

- OECD metro indicators are comparative and coarse; they are not a substitute for Qatar zone-level analysis.
- Built-up masks and “24-hour population” choices change density scores.
- Compactness can raise land prices and exclude people if equity tools are absent; the report discusses trade-offs but class time should name them.
- 2012 data; use for framing, then update numbers with current local layers.
