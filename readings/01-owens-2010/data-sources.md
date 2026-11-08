# Data sources: Owens et al. 2010

**Study area:** Vermont public school neighborhoods (n = 335).  
**Paper data note:** Census 2000 + TIGER from the old ESRI Census download; Vermont GIS from VCGI; ground truth from state e911 structures.

## Can we get the data?

**Yes.** The study layers are public or have public successors. Exact 2008-2010 vintage files may differ from today's portal products; methods still teach cleanly with current Vermont + Census 2000 (or a later census) extracts.

## Direct downloads / catalogs

| Layer | Role in paper | Where to get it | Access |
|-------|---------------|-----------------|--------|
| Census tract / block group / block polygons + housing units (2000) | Density denominators and counts | [TIGER/Line](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html); housing via [data.census.gov](https://data.census.gov/) or [IPUMS NHGIS](https://www.nhgis.org/) (free registration for bulk GIS extracts) | Free. NHGIS needs account |
| Named road centerlines | 100 m road buffer | [Vermont Open Geodata Portal](https://geodata.vermont.gov/) search “E911 Road” / [E911 public GIS index](https://e911.vermont.gov/maps-and-gis-data/gis-data) | Free download |
| e911 residential structures | Ground-truth density | Same portal: current **Site/Structure Address Points (SSAP)** replaces older ESITES ([VCGI notice](https://vcgi.vermont.gov/data-release/new-e911-address-point-data-available-old-esites-layer-be-retired-september-8)) | Free download |
| Public school points | Neighborhood centers | VCGI school facilities / Agency of Education school locations (search “school” on [geodata.vermont.gov](https://geodata.vermont.gov/); REST example: VCGI K-12 facilities service) | Free |
| Orthophotos | Locational QA | Vermont imagery layers on the same portal | View/download per product terms |

Paper citations pointed to `vcgi.org` and an archived ESRI Census 2000 TIGER page. Prefer the Census Bureau and Vermont Open Geodata Portal as the stable homes now.

## Manual steps

1. Create a free NHGIS account if you want one download with 2000 block housing units + boundaries for Vermont.
2. On geodata.vermont.gov, download SSAP, road centerlines, and school points (shapefile or file geodatabase).
3. Filter SSAP to residential structure types before density counts (field names changed with the NENA schema migration).

## Redistribution for `data/`

- **OK to ship small extracts** of Census 2000 Vermont tracts/blocks + housing counts (US government public domain).
- **Prefer link-only** for statewide E911 address points and imagery (large; follow current Vermont open-data terms). A clipped teaching subset around a few schools is usually fine; keep the portal citation in `data/README.md`.

## Honest gaps

- The authors’ exact school list and 2010 e911 snapshot are not a separate published package. Rebuild from current public layers.
