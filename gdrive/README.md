# Google Drive staging

Upload this folder tree to Google Drive as `HBKU ArcGIS CPP 2026` (or recreate the same names).

The workshop site does **not** host large packs. Paste share URLs into [`site/src/data/drive-links.json`](../site/src/data/drive-links.json), then rebuild the site.

## Layout

Each day has **start** (participants) and **solution** (instructor / after class). Under each:

- `datasets/` — layers and tables only  
- `package/` — full exercise zip contents (paths the workbook names + optional start `.aprx`)

Do not commit large binaries here. Keep READMEs and small manifests only; fill packs locally before upload.

## Sharing

- Share **start/datasets** and **start/package** with participants (view + download).  
- Keep **solution/** restricted, or share after class.  
- Prefer GeoPackage (`.gpkg`) for ArcGIS Pro vector Add Data; keep GeoJSON as optional/alternate. Avoid shapefile for census fields (names truncate).  
- Day 2 start Zone data must not include `POP_DENS` if participants derive density.
