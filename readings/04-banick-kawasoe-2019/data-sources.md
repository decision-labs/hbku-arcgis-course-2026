# Data sources: Banick & Kawasoe 2019

**Study area:** Nepal (national cost-distance / travel-time model).  
**Paper data note:** Inputs from SRTM, OSM + Department of Roads / RAI, ICIMOD land cover, WorldPop, and ministry facility lists. Outputs “freely available” on Nepal GeoNode; code/toolboxes also mentioned on GitHub.

## Can we get the data?

**Inputs: largely yes (open).**  
**Published travel-time rasters: intended yes, but the GeoNode home often fails.** As of this check, [https://geonepal.info/](https://geonepal.info/) returned a gateway error. Treat output rasters as “catalog may be down; ask authors / World Bank” until a live mirror appears.

## Direct downloads / catalogs

| Layer | Role in paper | Where to get it | Access |
|-------|---------------|-----------------|--------|
| DEM (~30 m SRTM) | Slope, surface distance | USGS EarthExplorer / NASA SRTM products covering Nepal tiles listed in the paper | Free registration common |
| Roads (SRN, DRCN, urban, OSM paths) | On-road speeds | [OpenStreetMap](https://www.openstreetmap.org/) Nepal extract; government roads via DoR / World Bank Rural Access project products where released | OSM free (ODbL). Official roads may need ministry / project portals |
| Land cover Nepal 2010 | Off-road walking speeds | ICIMOD “Land cover of Nepal 2010” ([ICIMOD](https://www.icimod.org/) data catalog / RDS) | Free registration often required |
| WorldPop 2015 | Population weights / QA | [WorldPop](https://www.worldpop.org/) Nepal population density | Free with citation |
| Facilities (DHQ, banks, medical, …) | Cost-distance destinations | Paper Table 2: Survey Department; Nepal Rastra Bank; Ministry of Health (not one open zip) | **Manual / institutional** |
| HRVS survey | Validation times | World Bank Household Risk and Vulnerability Survey microdata | Restricted survey access process |
| Model outputs (travel-time rasters, shapefiles) | Ready-made accessibility surfaces | Paper: [Nepal GeoNode](https://geonepal.info/); contact authors if offline. Paper DOI: [10.1596/1813-9450-8966](https://doi.org/10.1596/1813-9450-8966) (CC BY 3.0 IGO text) | Open intent; portal reliability poor |

## Manual steps

1. Try geonepal.info catalog search for Banick / remoteness / travel time. If 502, email corresponding World Bank authors or search World Bank Development Data / GitHub for mirrored toolboxes.
2. For a teaching demo, rebuild a **tiny** cost surface on a few districts with SRTM + OSM only; do not promise national Nepal replication in a 5-day ArcGIS intro.

## Redistribution for `data/`

- **OK (with citation):** small OSM clips, WorldPop subset, SRTM tiles if USGS/NASA terms allow redistribution of derivatives.
- **Link-only / too heavy:** national 30 m travel-time stacks.
- **Do not ship** HRVS microdata or ministry facility lists obtained under research-only agreements.

## Honest gaps

- Facility point compilations and monsoon road-condition ratings are not a single open DOI. GeoNode publication was promised; live download is not guaranteed today.
