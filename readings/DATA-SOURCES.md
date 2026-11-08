# Data sources for the six readings

Where to find the GIS, census, road, and facility data behind each paper. Prefer open downloads. Do not pirate paywalled papers or dump restricted census microdata into this repo.

**Course rule:** put only clearly redistributable open data in `data/`. Everything else stays link-only (or HBKU-supplied under local license). Check each paper’s `data-sources.md` before copying files into the course pack.

## Quick status

| # | Paper | Underlying study data findable? | Best path | Put in `data/`? |
|---|-------|----------------------------------|-----------|-----------------|
| 1 | Owens 2010 (Vermont density) | Yes, public US + Vermont layers | Census / NHGIS + [Vermont Open Geodata](https://geodata.vermont.gov/) (E911, roads, schools) | Yes for Census TIGER + housing counts (US public domain). Yes for current VCGI/E911 if license allows redistribution; prefer link + download script for large layers |
| 2 | Roslan 2025 (Penang walkability) | Partial | Author land-use from Geospatial Information Management Unit (manual / agency). Proxies: [Penang GeoHub](https://pegis.penang.gov.my/), [GEOSEBAR](https://geosebar.penang.gov.my/catalogue?type=Data), OSM | Link-only for state land use. OSM extracts OK if attribution kept |
| 3 | Hashem 2015 (Greater Doha parks) | Author stack not published; modern Qatar open layers exist | Paper paywalled; no supplement. Teaching proxies: [data.gov.qa](https://www.data.gov.qa/), [Qatar Atlas](https://gis.psa.gov.qa/QatarAtlas/index), [gisqatar.org.qa](https://services.gisqatar.org.qa/) parks/zones services | Link-only until license of each Qatar layer is confirmed for redistribution |
| 4 | Banick & Kawasoe 2019 (Nepal access) | Inputs mostly open; paper outputs claimed on GeoNode | SRTM, OSM, ICIMOD, WorldPop + ministry facility lists. Outputs: [geonepal.info](https://geonepal.info/) (often down; try catalog search / contact authors) | Inputs: yes where open (SRTM/OSM/WorldPop). Full Nepal cost rasters: link-only; too large for class week |
| 5 | OECD Compact City 2012 | Indicator inputs public; not one packaged “OECD GIS pack” | [Atlas of Urban Expansion](http://www.atlasofurbanexpansion.org/data), UN urbanization tables, OECD metro publications | Small CSV/XLSX tables yes. Full satellite masks: link-only |
| 6 | Ngolanye 2024 (Nairobi segregation) | Author tables on Zenodo; KNBS microdata is restricted | Analysis tables: [doi:10.5281/zenodo.11080309](https://doi.org/10.5281/zenodo.11080309). Full 10% census sample: KNBS request. Aggregates: [KNBS 2019 reports](https://www.knbs.or.ke/reports/kenya-census-2019/) | Zenodo analysis tables: yes if deposit license allows. Raw KNBS 10% sample: never without KNBS terms |

Per-paper detail: `01-…/data-sources.md` through `06-…/data-sources.md`.

## Legal and teaching notes

- Store OA PDFs only as already done under `ACCESS.md`. Hashem stays abstract-only.
- Census microdata and ethnicity tables can harm people if mishandled. For HBKU labs, prefer non-sensitive indicators (housing, age structure, park rates).
- When a portal needs registration or an API key, document the portal and the ask. Do not commit keys.
