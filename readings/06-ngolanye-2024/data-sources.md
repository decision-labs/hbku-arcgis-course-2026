# Data sources: Ngolanye et al. 2024

**Study area:** Nairobi City locations (neighborhood scale).  
**Paper data note:** 2019 Kenya Population and Housing Census 10% sample (KNBS), aggregated to locations; Local Moran’s I in ArcGIS. Authors point to a Zenodo deposit for datasets and analysis tables.

## Can we get the data?

**Analysis tables: yes (Zenodo).**  
**Full geocoded 10% census microdata: only through KNBS terms (not a casual open download).**  
**Published aggregates and admin reports: yes.**

## Direct downloads / catalogs

| Layer / table | Role in paper | Where to get it | Access |
|---------------|----------------|-----------------|--------|
| Author analysis datasets / result tables | Reproduce charts and Moran inputs as deposited | [doi:10.5281/zenodo.11080309](https://doi.org/10.5281/zenodo.11080309) (resolves to Zenodo record) | Free OA deposit; read license on the record |
| 2019 census reports and aggregate tables | Context, ethnicity distributions at published geographies | [KNBS 2019 census reports](https://www.knbs.or.ke/reports/kenya-census-2019/); ethnicity tables also mirrored on open data sites (e.g. openAFRICA ethnicity CSV) | Free PDFs/XLSX for published tables |
| 10% census sample (household microdata) | Paper’s raw ethnicity × location frame | KNBS microdata request / research agreement process | **Restricted / manual** |
| Nairobi location / ward / constituency boundaries | Spatial join units | Kenya open GIS portals, Humanitarian Data Exchange (HDX) admin boundaries, or county GIS; confirm “location” level matches paper | Mostly free; check license |
| Paper PDF | Methods | Springer OA + KU IR copy already in this folder | OA |

## Manual steps

1. Download the Zenodo deposit and inventory whether shapefiles or only tables are included.
2. If you need official microdata beyond the deposit, start a KNBS research data request; do not scrape restricted files.
3. For HBKU teaching, prefer a **non-ethnicity** join lab (housing, age) using Qatar census. Keep this paper as a published case study of cluster maps.

## Redistribution for `data/`

- **Maybe:** Zenodo analysis tables if the deposit license allows course redistribution; keep the DOI citation.
- **No:** raw KNBS 10% microdata in the public course repo without written KNBS permission.
- **Care:** ethnicity cluster maps can stigmatize places; teach framing and citation ethics (already noted in `gis-workflow.md`).

## Honest gaps

- Without opening the Zenodo files you cannot assume location polygons are included. Boundaries may still need a separate Kenya GIS download. KNBS sample geocodes are not open-by-default.
