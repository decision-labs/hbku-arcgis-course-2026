# Qatar Atlas datasets (HBKU course prep)

Checked 15 Nov 2026 from public web access (no login). Seeded from Shoaib’s Data Filter / Statistical Maps screenshots, then confirmed against the live My Map page and the ArcGIS MapServer tables behind it.

**Portal:** [Qatar Atlas](https://gis.psa.gov.qa/QatarAtlas/) — National Planning Council (formerly PSA branding still appears in GIS URLs). Interactive explorer: [My Map](https://gis.psa.gov.qa/QatarAtlas/MyMap).

Related teaching brief for Reshma lives in the chief-of-staff notes (internal), not this course repo.

Local boundary shapefile zips (fetched 16 Nov 2026): [`boundaries/`](./boundaries/).

## How to reach the data

Two entry points on the same site:

1. **Statistical Maps** (top nav mega-menu) — curated thematic map pages by topic (census years, land use, facilities, and so on). Deep links look like `StatisticalSector.aspx?Left_Menu_DIV=…`. Pages for the menu sections below returned HTTP 200 with no login wall when probed.
2. **My Map → Data Filter** — pick an administrative level, a subject, then a sub-subject, then **Select Data** to draw a choropleth. This is the clearest inventory of joinable census themes for ArcGIS week.

Al Mustakshif (reports/charts by area) sits under the same Atlas family: [about-mustakshif](https://gis.psa.gov.qa/QatarAtlas/about-mustakshif).

## Statistical Maps menu (site nav)

From the live mega-menu (Nov 2026 screenshot):

| Group | Items |
|-------|--------|
| The Administrative Setup | About Qatar (New); Geographical Changes (New) |
| Physiography environment condition | General relief & Protected areas; Landuse & LandCover (New) |
| Infrastructure, Services & Facilities | Infrastructure; Facilities; Educational Services |
| Agriculture, Industry, Trade & Commerce | Economics Indicators (yearly) (New) |
| Population | Census 1986–2020 (New); Vital Indicators (yearly) |
| Settlements | Census 1986–2020 (New) |
| Housing & Household | Census 1986–2020 (New) |

These pages are good for classroom demos and narrative. For student geoprocessing, prefer My Map themes plus the downloadable boundary zips (below).

## My Map Data Filter

### Administrative levels (UI)

Seen in the Data Filter dropdown:

- Municipality
- Zone

The MapServer also exposes **Block**-level attribute tables for Population, Settlement, and Housing. Block did not appear in the Data Filter admin dropdown in the screenshots, so treat Block as backend-only until someone confirms it in the UI.

### Subjects and sub-subjects

Subjects confirmed in Data Filter screenshots and MapServer theme tables: **Population**, **Settlement**, **Housing Unit & Household**.

#### Population

| Admin (table) | Sub-subjects seen |
|---------------|-------------------|
| Zone (`AZ_POP_ZONE_V5`) | Population By Broad Age Group 2015; Gender Ratio; Population Changes 1986–2015; Population 2015; Population Density 2015; Total Population 1986–2015; Male Female Population 1986–2015; Population Below 15; Population Above 15 |
| Municipality (`AZ_POP_MUN_V5`) | % Change Population 1986–2015; Male Female Population 1986–2015 / 2015; Population Above/Below 15; Population By Age Group 2015; Population Density 2010 & **2020**; Total Population 2010 & **2020**; Total Population 1986–2015 |

Zone population themes in My Map lean **2015**. Municipality includes clearer **2020** density and total-population themes.

#### Settlement (buildings / establishments)

| Admin | Sub-subjects seen |
|-------|-------------------|
| Zone | Establishment By Status; Building By Types; Completed Building By No. Of Floors; Building By Status; Residential Building Type; Buildings Percentage Changes 1986–2015; Establishment Buildings By Type; Completed Buildings 1986–2015 |
| Municipality | Same family; labels vary slightly (e.g. Building Types, Buildings by Status 2020, Residential Building Type) |

#### Housing Unit & Household

| Admin | Sub-subjects seen |
|-------|-------------------|
| Zone | HouseHold By Current Use; HouseHold By household Size; Housing Units By Type |
| Municipality | HouseHold by HouseHold Size; HouseHolds 2010–2015; Housing Unit by Current Use; Housing Unit by Type; **Housing Unit by Type 2020**; Housing Unit Total |

Do not invent further subjects. Other Statistical Maps topics (land use, facilities, economics, relief) exist as map pages; they were not opened as Data Filter subjects in this pass.

## Backend service (for instructors)

Public MapServer: `https://gis.psa.gov.qa/server/rest/services/GIS_Apps/QatarAtlas_MyMap_V21/MapServer`

- Feature layer: `CensusMunicipality2020` (id 0)
- Theme tables: `AZ_POP_*`, `AZ_SETL_*`, `AZ_HUandHH_*` at Municipality / Zone / Block
- Spatial reference reported as **WKID 2932** (Qatar National Grid). Expect CRS friction if students mix this with WGS84 web layers.

Boundary downloads (My Map → Download tab; no login). **Verified 15 Nov 2026** with curl (HTTP 200, `application/x-zip-compressed`); **re-fetched into this repo 16 Nov 2026** under [`boundaries/`](./boundaries/). Each zip opened, passed a zip integrity check, and unpacked to a full shapefile set (`.shp` / `.dbf` / `.shx` / `.prj` / …). No auth header required. `.prj` reads Qatar National Grid / QND 1995.

| Zip (local + source URL) | Size (bytes) | Shapefile inside | DBF records |
|--------------------------|----------------|------------------|-------------|
| [`boundaries/Municipality.zip`](./boundaries/Municipality.zip) · [source](https://gis.psa.gov.qa/QatarAtlas/Downloads/Municipality.zip) | 1,563,339 | `Municipality/Municpality2020.*` (note spelling) | 8 |
| [`boundaries/Zone.zip`](./boundaries/Zone.zip) · [source](https://gis.psa.gov.qa/QatarAtlas/Downloads/Zone.zip) | 1,606,871 | `Zone/Zone2020.*` | 91 |
| [`boundaries/District.zip`](./boundaries/District.zip) · [source](https://gis.psa.gov.qa/QatarAtlas/Downloads/District.zip) | 1,789,088 | `District/District2020.*` | 781 |

Directory listing of `/QatarAtlas/Downloads/` returns 403; the three file URLs above still download.

## Downloadable / available by theme & date

Honesty rule: **confirmed downloadable** means a verified HTTP 200 zip or a MapServer GeoJSON query that returned features. **Catalog / view-only** means the theme appears in My Map Data Filter, MapServer theme tables, Statistical Maps nav, or the Layers panel, without a thematic shapefile zip on the Download tab. Years below are only values seen in filenames, menu labels, or the MapServer `Year` field. Nothing invented.

### A. Confirmed downloadable (file or API)

#### Administrative boundaries (UI Download tab + direct URLs)

My Map → Download → “Select Administrative Shape File” lists **only** these three. No thematic shapefile options on that control (checked live 15 Nov 2026).

| Theme | Date label seen | Dataset | How verified |
|-------|-----------------|---------|--------------|
| Boundaries | **2020** (filenames inside zip) | Municipality shapefile (`Municpality2020.*`) | Zip GET 200; Download dropdown |
| Boundaries | **2020** | Zone shapefile (`Zone2020.*`) | Zip GET 200; Download dropdown |
| Boundaries | **2020** | District shapefile (`District2020.*`) | Zip GET 200; Download dropdown |

URLs: `…/QatarAtlas/Downloads/{Municipality,Zone,District}.zip`.

#### MapServer geometry (API, not a zip button)

| Theme | Date label seen | Dataset | How verified |
|-------|-----------------|---------|--------------|
| Census boundaries (feature layer) | **2020** (layer name) | `CensusMunicipality2020` (MapServer layer 0) | `f=geojson` query HTTP 200 FeatureCollection |

Service: `…/QatarAtlas_MyMap_V21/MapServer`. Theme tables below are attribute catalogs that drive choropleths; they are not separate boundary zips.

### B. My Map / MapServer theme catalog (queryable tables; not zip-exportable)

Source: distinct `SubSubject_En_Alias` + `Year` from MapServer tables (15 Nov 2026). Municipality and Zone tables had rows. **Block** theme tables (`AZ_POP_BLOCK`, `AZ_SETL_BLOCK`, `AZ_HUandHH_BLOCK`) returned **0 rows** in this query pass.

Years below are **exactly** the `Year` field values (including interval tokens like `1986_2015`). Do not treat every “Census 1986–2020” menu label as a full 2020 layer for every sub-subject.

#### Population

**Municipality** (`AZ_POP_MUN_V5`)

| Date / Year field | Dataset names (sub-subjects) |
|-------------------|------------------------------|
| 1986, 1997, 2004, 2010, 2015 | Male Female Population 1986-2015; Total Population 1986-2015 |
| 2010 | Population Density 2010; Total Population 2010 |
| 2015 | % Change Population 1986-2015 (also interval years below); Male Female Population 2015; Population Above 15; Population Below 15; Population By Age Group 2015 |
| 2020 | Population Density 2020; Total Population 2020 |
| Interval tokens: 1986_1997, 1986_2015, 1997_2004, 2004_2010, 2010_2015, 2015 | % Change Population 1986 - 2015 |

**Zone** (`AZ_POP_ZONE_V5`)

| Date / Year field | Dataset names |
|-------------------|---------------|
| 1986, 1997, 2004, 2010, 2015 | Male Female Population 1986-2015 |
| 2015 | Gender Ratio; Population 2015 (two alias spellings); Population Above/Below 15; Population By Broad Age Group 2015; Population Density 2015; Total Population 1986-2015; Population Changes 1986-2015 |
| Interval tokens: 1986_1997, 1986_2015, 1997_2004, 2004_2010, 2010_2015, 2015 | Population Changes 1986-2015 |

No **2020** population sub-subjects appeared in the Zone table catalog.

#### Settlement (buildings / establishments)

**Municipality** (`AZ_SETL_MUN_V6`)

| Date / Year field | Dataset names |
|-------------------|---------------|
| 1986, 1997, 2004, 2010, 2015 | Completed Building 1986 -2015 |
| 2015 | Building Types; Completed Building by Building Status; Completed Building by Number Of Floors; Establishment Buildings By Type; Residential Buiding Type; Building Percentage Changes 1986 -2015 |
| 2020 | Buildings by Status 2020 |
| Interval tokens (incl. spaced variants): 1986_1997, 1986_2015, 1997_2004, 2004_2010, 2010_2015, 2015 | Building Percentage Changes 1986 -2015 |

**Zone** (`AZ_SETL_ZONE_V4`)

| Date / Year field | Dataset names |
|-------------------|---------------|
| 1986, 1997, 2004, 2010, 2015 | Completed Buildings 1986-2015 |
| 2015 | Building By Status; Building By Types; Completed Building By No. Of Floors; Establishment By Status; Establishment Buildings By Type; Residential Building Type; Buildings Percentage Changes 1986-2015 |
| Interval tokens: 1986_1997, 1986_2015, 1997_2004, 2004_2010, 2010_2015 | Buildings Percentage Changes 1986-2015 |

No **2020** settlement sub-subjects in the Zone table catalog.

#### Housing Unit & Household

**Municipality** (`AZ_HUandHH_MUN_V5`)

| Date / Year field | Dataset names |
|-------------------|---------------|
| 2010, 2015 | HouseHolds 2010 - 2015 |
| 2015 | HouseHold by HouseHold Size; Housing Unit by Current Use; Housing Unit by Type; Housing Unit Total |
| 2020 | Housing Unit by Type 2020 |

**Zone** (`AZ_HUandHH_ZONE_V4`)

| Date / Year field | Dataset names |
|-------------------|---------------|
| 2015 | HouseHold By Current Use; HouseHold By household Size; Housing Units By Type |

No **2020** housing sub-subjects in the Zone table catalog.

### C. Statistical Maps menu (map pages; treat as view-only unless a zip is found)

Live mega-menu labels (15 Nov 2026). These are curated map pages (`StatisticalSector.aspx…`), not the My Map Download zips. Prior HTTP probes returned 200 without login. **No thematic .zip links verified** on those pages in this pass.

| Theme group | Menu item | Date range on label |
|-------------|-----------|---------------------|
| Administrative Setup | About Qatar; Geographical Changes | (no year on label) |
| Physiography | General relief & Protected areas; Landuse & LandCover | (no year on label) |
| Infrastructure, Services & Facilities | Infrastructure; Facilities; Educational Services | (no year on label) |
| Agriculture, Industry, Trade & Commerce | Economics Indicators (yearly) | “yearly” only — specific years not inventoried here |
| Population | Census 1986–2020; Vital Indicators (yearly) | **1986–2020** on Census item; Vital = “yearly” only |
| Settlements | Census 1986–2020 | **1986–2020** |
| Housing & Household | Census 1986–2020 | **1986–2020** |

Also linked from the Atlas family: Al Mustakshif (reports/charts), Atlas Hub Site (nav item). Not treated as shapefile downloads.

### D. My Map Layers panel (reference overlays; view toggles)

Visible in the Layers tab (live): Metro / Bus / Tram (MOTC), Streets / Major Roads, Municipality, Zone, Block, Districts, Landmarks (Business, Diplomatic, Education, Finance, General Services, Government, Lodging, Medical Service, Recreation And Attractions, Religion, Sports and Youth Facilities). These are map overlays. They are **not** listed in the Download shapefile dropdown.

## Best fit for HBKU CPP ArcGIS week


Aligns with the recommended spine in the Reshma brief (**spatial inequality and demographic change**):

1. **Population** at Municipality (2020 totals/density) and Zone (2015 structure and 1986–2015 change) — rates vs counts, choropleths, time comparison.
2. **Housing Unit & Household** — housing pressure and household size; Municipality has a 2020 housing-unit-by-type theme.
3. **Settlement** — building stock and change; pairs with housing/urban-form extensions.

Keep one zone geography for the whole week. Pre-load a file geodatabase so day one is not spent fighting the Atlas UI.

## Access caveats

- **Boundary zips — verified 15 Nov 2026:** Municipality, Zone, and District download without login (HTTP 200, zip, shapefile; 8 / 91 / 781 polygons). See sizes and paths above. Re-check from the **HBKU lab network** before class in case the campus filter differs.
- **Thematic UI export — verified absent 15 Nov 2026:** My Map Download tab only lists the three boundary zips. No thematic shapefile or CSV export URL showed up in the page markup.
- **MapServer thematic path — verified 15 Nov 2026 (API only):** MapServer root JSON, layer `0` (`CensusMunicipality2020`) `f=geojson` query (~500 KB, one polygon FeatureCollection), and a theme-table `f=json` query all returned HTTP 200 without login. Useful for instructors; students still need a pre-built join or GDB for class.
- **Login:** My Map and the StatisticalSector URLs probed here loaded without a sign-in wall. One HTML “login” string hit on those pages looks like generic page chrome, not an auth gate.
- **Reuse — unverified:** Whether students can freely redistribute or publish maps from Atlas content is governed by NPC terms; treat commercial reuse as **unknown** until you read [NPC Terms of Use](https://www.npc.qa/en/aboutus/pages/TermsOfUse.aspx) (or the copyrights/disclaimer panes linked from npc.qa) and any Atlas footer notice.
- **Year mismatch:** Zone My Map population themes are often 2015; Census 2020 branding on Statistical Maps does not mean every Data Filter layer is 2020. Call the year out on every student map.
- **Label noise:** Duplicate or oddly spaced aliases appear in the UI and tables (e.g. two “Population 2015” rows). Pick one code/alias and stick to it.

## Sources used

- Screenshots: Data Filter (Population / Settlement / Housing; Municipality vs Zone); Statistical Maps mega-menu.
- Live (15 Nov 2026): My Map Download dropdown (three boundary zips only); Layers panel overlays; MapServer layer list; distinct `SubSubject_En_Alias` + `Year` on theme tables 1–9 (Block empty); layer-0 GeoJSON sample; GET + zip integrity + DBF counts on Municipality/Zone/District zips; StatisticalSector HTTP probes (Landuse, Services, Settlements, Housing, Transport, Facilities, Economics, General relief, About Qatar, Geographical changes — all 200).
