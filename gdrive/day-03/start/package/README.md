# Day 3 — start package

Participant folder for the healthcare 5 km buffer lab. Unzip anywhere; keep the root
folder named **Day-03**.

Site link key: `day03StartPackage`

## Layout

```
Day-03/
  START-HERE.txt
  Data/
    facilities/healthcare-facilities.shp (+ sidecars; also .gpkg)
    facilities/phcc.shp
    facilities/hmc.shp
    blocks/census-blocks-2020.shp (+ sidecars)
    zones/zone-2020.shp (+ sidecars)
    isochrones/healthcare-15min-drive-isochrones.shp (+ sidecars; .gpkg optional backup)
```

## How to start

1. Read `Day-03/START-HERE.txt`.
2. Open ArcGIS Pro → new blank map project.
3. Add `Data\facilities\healthcare-facilities.shp`.
4. Add `Data\blocks\census-blocks-2020.shp`.
5. Follow the Day 3 exercise page for buffer / outside / layout.

## Intentionally excluded

- Finished `.aprx` and `D:` path assumptions
- Pre-built outside/clip layers (those ship in the **solution** pack)

## Notes

- Combined facilities layer has **42** points (27 PHCC + 15 HMC).
- Geometry CRS for facilities/blocks/zones in this pack is **QND95 (EPSG:2932)** where exported from the course Healthcare geodatabase / Day 1–2 packs.
- Reshma's archive labeled this case **Day-04**; the course site uses **Day 3** for healthcare.
