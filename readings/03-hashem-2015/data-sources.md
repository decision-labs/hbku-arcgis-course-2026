# Data sources: Hashem 2015

**Study area:** Greater Doha, Qatar.  
**Paper data note:** Public parks vs population by administrative zone; vacant parcels from remote sensing. Full methods are behind a Taylor & Francis paywall; Ingenta lists **no supplementary data**.

## Can we get the data?

**Author’s study stack: no public deposit found.**  
**Modern teaching proxies: yes**, from Qatar open portals and map services (different year and definitions than 2015).

## Direct downloads / catalogs

| Layer | Role in paper | Where to get it | Access |
|-------|---------------|-----------------|--------|
| Population by zone | Rate denominator | [data.gov.qa – population, area, density by zone](https://www.data.gov.qa/explore/dataset/population-area-and-population-density-per-square-kilometers-by-zone/); Census 2020 maps in [Qatar Atlas (NPC/PSA)](https://gis.psa.gov.qa/QatarAtlas/index) | Open data portal download / interactive atlas |
| Zone polygons | Reporting units | [gisqatar Zones FeatureServer](https://services.gisqatar.org.qa/server/rest/services/Vector/Zones/FeatureServer/0) | Query/export via ArcGIS REST (check use terms) |
| Park / green polygons | Provision numerator | [Park_etc_Polygon layer](https://services.gisqatar.org.qa/server/rest/services/Vector/Qatar_StreetMap_Hybrid_E/MapServer/21) (`GFCODE` includes `TGARPARK`) | REST query; not the author’s 2015 inventory |
| Vacant land / land cover | Candidate park sites | Qatar Atlas land use / land cover themes; remote-sensing products named in related Hashem work (not bundled with this article) | Portal view; full raster stacks may need research access |
| Adopted park standard (ha / 1,000) | Benchmark | Stated in the article; confirm from full PDF via HBKU library | Paywalled article |

## Manual steps

1. Get library access to the PDF before claiming exact standards or zone names from the paper.
2. Download zone population CSV from data.gov.qa; join to zone polygons from the Zones service.
3. Query park polygons (`TGARPARK`) from the gisqatar layer; compute ha per 1,000 by zone for a **modern** lab, labeled as a remake rather than a replication.

## Redistribution for `data/`

- Treat Qatar REST and open-data products as **link-only** until each dataset’s license allows shipping copies in a course zip.
- Do not scrape and republish the paywalled PDF or any restricted census microdata.

## Honest gaps

- No author geodatabase, DOI, or supplement. Exact 2015 park inventory and vacant-parcel layer are proprietary / unpublished. Use current open layers for class demos and cite them separately from Hashem’s results.
