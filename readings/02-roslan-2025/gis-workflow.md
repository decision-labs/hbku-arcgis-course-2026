# GIS workflow: Roslan et al. 2025

**Citation:** Roslan N, Hedayati Marzbali M, Abdullah A, Maghsoodi Tilaki MJ. GIS analysis of neighbourhood environment determinants that influence walkability in Penang, Malaysia. *Planning Malaysia.* 2025;23(35). https://doi.org/10.21837/pm.v23i35.1675

**Access:** OA PDF in this folder. See `ACCESS.md`.

## Research question

How do residential density, road-intersection (street connectivity), and mixed land use differ between two Penang neighbourhoods (Pulau Tikus and Tanjung Tokong), and what does that imply for walkability to community facilities?

## GIS flow

```mermaid
flowchart TB
  areas[Neighbourhood units NA1-NA3]
  landuse[Penang land-use map]
  roads[Road network]
  facilities[Community facility points]
  gtv[Aerial / Google / OSM ground truth]

  gtv --> landuse
  areas --> buffer[400 m walk buffer]
  landuse --> density[Thematic residential density]
  buffer --> density
  roads --> intersections[Count 3-4 way intersections]
  buffer --> intersections
  facilities --> mixed[Select facilities in buffer]
  landuse --> housingMix[Map housing types]
  buffer --> mixed
  buffer --> housingMix

  density --> compare[Compare Pulau Tikus vs Tanjung Tokong]
  intersections --> compare
  mixed --> compare
  housingMix --> compare
  compare --> claim[Walkability planning claim]
```

## Data layers

| Layer | Role |
|-------|------|
| Neighbourhood unit polygons (NA1-NA3 per area; Green Neighbourhood Guidelines sizes) | Analysis units |
| Penang land-use map (Geospatial Information Management Unit, Penang) | Density, facilities, housing types (`Gunatanah`, infrastructure attributes) |
| Road network / intersection points (3-4 way) | Connectivity count |
| Community facilities: shops, parks, primary/secondary schools, places of worship, bus stops | Mixed-use destinations |
| Aerial photos, Google Maps, OpenStreetMap | Ground-truth verification (GTV) of land-use labels |

Walk thresholds cited: about 400 m to local facilities; about 800 m to town centre; few people walk more than 2 km.

## Steps (GIS)

1. **Define study areas.** Pulau Tikus (124 ha) and Tanjung Tokong (150 ha); split each into three neighbourhood units (NA1-NA3).
2. **Update land use.** Ground-truth land-use attributes with photos and OSM before analysis.
3. **Buffer.** Generate **400 m buffers** from neighbourhood boundaries (or as the neighbourhood analysis frame) as the starting geography for counts (Table 2 in the paper).
4. **Residential density (thematic).** Map housing density classes inside the buffer: low (1-8 u/acre), medium (9-24), medium-high (25-50), high (51-75). Compare composition across NAs.
5. **Road intersections (thematic).** Count 3-4-way intersections inside each buffer; compare totals (e.g. Tanjung Tokong 193 vs fewer in Pulau Tikus).
6. **Mixed land use (thematic).**  
   - Non-residential: select community facilities inside the 400 m walk distance; tally types present.  
   - Residential mix: map housing types (bungalow, terrace, semi-D, apartment, flat) inside the buffer.
7. **Interpret.** Link higher density and more intersections to more walking routes; link facility richness and housing mix to walkability narratives for each neighbourhood.

## Outputs

- Thematic maps of density, intersections, and mixed use for both neighbourhoods (Figures 2-5 in the paper).
- Comparative counts (facilities within 400 m; intersection totals; density class mix).
- Planning claim that higher density and connectivity support walkability; Pulau Tikus stronger on amenity access, Tanjung Tokong stronger on high-rise / housing diversity.

## Policy claim

Neighbourhood design that raises residential density, intersection density, and land-use mix supports walkable access to daily facilities. Planners can use simple GIS buffers and thematic maps to diagnose which determinant is weak in a given place.

## Teaching day fit

**Days 4-5.**

- Day 4: buffer + select-by-location + thematic mapping.
- Day 5 optional access track: schools / metro / facilities within a walking distance (swap 400 m for a Qatar-appropriate distance).

## Caveats

- Observational GIS comparison; limited causal test of “who walks more” from GIS alone (paper links patterns to walkability literature).
- 400 m circle/buffer logic may ignore barriers (highways, walls, heat).
- Density classes follow Malaysian planning categories; do not paste them onto Qatar without local standards.
- Two neighbourhoods only; treat as a teaching template, not a national result.
