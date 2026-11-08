# Data sources: Roslan et al. 2025

**Study area:** Pulau Tikus and Tanjung Tokong, Penang Island, Malaysia.  
**Paper data note:** Penang land-use maps from the Geospatial Information Management Unit, Penang; attributes updated with aerial photos, Google Maps, and OpenStreetMap.

## Can we get the data?

**Partly.** The authors’ cleaned neighbourhood units and updated land-use attributes are not a published open package. State portals and OSM can approximate roads, facilities, and older land use for teaching, but they are not a bit-for-bit replica of the paper.

## Direct downloads / catalogs

| Layer | Role in paper | Where to get it | Access |
|-------|---------------|-----------------|--------|
| Official land-use / `Gunatanah` style map | Density, housing types, facilities | Agency source named in paper: Geospatial Information Management Unit, Penang. National catalog entry for older Penang land use: [MyGDI Explorer – Land Use for State of Penang](https://mygdix.mygeoportal.gov.my/records/50068464-8e72-4f57-9dd3-401ff6b17db0) (vintage ~2003/2004) | Often **manual / agency request** or portal login; older MyGDI product is not the paper’s live map |
| Penang open geospatial | Roads, schools, bus stops, worship, clinics, admin boundaries | [Penang GeoHub](https://pegis.penang.gov.my/) (open data apps) and [GEOSEBAR catalogue](https://geosebar.penang.gov.my/catalogue?type=Data) | Public browse; download per item (some pages Malay-only) |
| Roads / POIs / buildings | Connectivity and mixed-use proxies | [OpenStreetMap](https://www.openstreetmap.org/) export for Penang Island (Geofabrik Asia or Overpass) | Free with ODbL attribution |
| Neighbourhood unit polygons (NA1–NA3) | Analysis frames | Not published separately; paper follows Malaysia Green Neighbourhood Guidelines sizes | Digitize from paper figures only for teaching sketches, or redraw from guidelines |

## Manual steps

1. Open Penang GeoHub / GEOSEBAR and download statewide roads plus facility points (schools, bus stops, etc.).
2. Request current land-use from the Geospatial Information Management Unit / JPBD Penang if you need official `Gunatanah` polygons for research replication.
3. For a class lab without agency data, use OSM land-use/building tags inside two hand-drawn neighbourhood polygons.

## Redistribution for `data/`

- **Link-only** for Penang state land-use products until the agency license is clear.
- **OK** for small OSM extracts with attribution (ODbL share-alike). Do not strip OSM attribution.

## Honest gaps

- No DOI deposit of the study geodatabase was found. Exact facility tallies in the paper come from the agency map after ground-truth edits.
