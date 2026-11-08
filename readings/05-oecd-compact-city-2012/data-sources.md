# Data sources: OECD Compact City Policies 2012

**Study area:** Comparative OECD metropolitan areas (policy report, not one city geodatabase).  
**Paper data note:** Chapter 3 indicators mix UN population, Angel et al. Atlas of Urban Expansion built-up measures, transport and local case data.

## Can we get the data?

**Yes for the main spatial ingredients and tables.** There is no single “OECD Compact City 2012 GIS pack” that reproduces every figure. Use Atlas downloads + OECD metro publications for teaching density / proximity / access vocabulary.

## Direct downloads / catalogs

| Layer / table | Role in report | Where to get it | Access |
|---------------|----------------|-----------------|--------|
| Built-up / urban land metrics | Density on urban land | [Atlas of Urban Expansion – data](http://www.atlasofurbanexpansion.org/data) (Areas and Densities CSV/XLSX; per-city GIS packages). Lincoln Institute book/portal lineage | Free tables and many city GIS downloads |
| Historical urban extents | Expansion story | [Atlas historical data](http://www.atlasofurbanexpansion.org/historical-data) | Free |
| Population / urbanization | Numerators | UN World Urbanization Prospects (report cites 2009 revision; use current WUP for updates) | Free |
| Compact-city indicator discussion | Framing | OECD report DOI [10.1787/9789264167865-en](https://doi.org/10.1787/9789264167865-en); Chapter 3 also as [Measuring the performance of a compact city](https://doi.org/10.1787/9789264167865-8-en) | OA PDF already in this folder |
| Metro case maps (Melbourne, Vancouver, …) | Access / services match | Source notes inside report chapters; often national stats + local GIS, not republished as one zip | Case-by-case |

## Manual steps

1. Download Atlas “Areas and Densities” tables for a few metros students know.
2. Skim OECD Chapter 3 indicator list; do **not** assign the whole PDF.
3. For Qatar labs, keep OECD as vocabulary only; build density/access with local census and facility layers.

## Redistribution for `data/`

- **OK:** small Atlas CSV/XLSX extracts with citation to Angel et al. / Lincoln Institute / Atlas site.
- **Link-only:** multi-hundred-MB city GIS zips and full satellite-derived masks.
- OECD text is OA under OECD terms already used for the PDF in-folder; do not assume all figure underlying GIS is free to mirror.

## Honest gaps

- Some transit-proximity and “match of services to homes” maps rely on local proprietary or national datasets that the book cites but does not host.
