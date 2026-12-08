#!/usr/bin/env python3
"""Precompute 15-minute driving isochrones for Day 3 HMC hospitals via OpenRouteService.

Requires ORS_API_KEY in the environment. Never commit the key.

Example:
  export ORS_API_KEY=...
  python scripts/fetch-hmc-isochrones-ors.py
  python scripts/fetch-hmc-isochrones-ors.py --limit 1   # smoke one hospital
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import geopandas as gpd
import requests
from shapely.geometry import mapping, shape
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_HMC = ROOT / "gdrive/day-03/start/datasets/facilities/hmc.shp"
DEFAULT_OUT = ROOT / "gdrive/day-03/start/datasets/isochrones"
ORS_URL = "https://api.heigit.org/openrouteservice/v2/isochrones/driving-car"
RANGE_SECONDS = 900
BATCH_SIZE = 5  # ORS free tier typically caps locations per request
QND95 = "EPSG:2932"
WGS84 = "EPSG:4326"

PER_STEM = "hmc-15min-drive-isochrones"
UNION_STEM = "hmc-15min-drive-isochrones-union"


def write_shapefile(gdf: gpd.GeoDataFrame, shp_path: Path) -> None:
    """Write one shapefile with UTF-8 .cpg for ArcGIS Pro."""
    stem = shp_path.stem
    for ext in (".shp", ".shx", ".dbf", ".prj", ".cpg", ".sbn", ".sbx"):
        sidecar = shp_path.parent / f"{stem}{ext}"
        if sidecar.exists():
            sidecar.unlink()
    gdf.to_file(shp_path, driver="ESRI Shapefile", encoding="UTF-8")
    (shp_path.parent / f"{stem}.cpg").write_text("UTF-8\n", encoding="ascii")


def copy_shapefile_tree(src_shp: Path, dest_dir: Path) -> None:
    stem = src_shp.stem
    for ext in (".shp", ".shx", ".dbf", ".prj", ".cpg"):
        side = src_shp.parent / f"{stem}{ext}"
        if side.exists():
            (dest_dir / side.name).write_bytes(side.read_bytes())


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--hmc", type=Path, default=DEFAULT_HMC, help="Path to hmc.shp")
    p.add_argument("--out-dir", type=Path, default=DEFAULT_OUT, help="Output directory")
    p.add_argument("--limit", type=int, default=0, help="Only first N hospitals (smoke)")
    p.add_argument("--sleep", type=float, default=1.5, help="Seconds between ORS batches")
    p.add_argument(
        "--also-package",
        action="store_true",
        help="Also copy outputs into start/package/Day-03/Data/isochrones/",
    )
    return p.parse_args()


def require_key() -> str:
    key = os.environ.get("ORS_API_KEY", "").strip()
    if not key:
        print("Set ORS_API_KEY in the environment (do not commit it).", file=sys.stderr)
        sys.exit(1)
    return key


def fetch_batch(session: requests.Session, key: str, locations: list[list[float]]) -> dict:
    headers = {
        "Authorization": key,
        "Content-Type": "application/json; charset=utf-8",
        "Accept": "application/json, application/geo+json, application/gpx+xml, img/png; charset=utf-8",
    }
    body = {
        "locations": locations,
        "range": [RANGE_SECONDS],
        "range_type": "time",
        "attributes": ["area"],
    }
    resp = session.post(ORS_URL, headers=headers, json=body, timeout=120)
    if resp.status_code == 429:
        time.sleep(5)
        resp = session.post(ORS_URL, headers=headers, json=body, timeout=120)
    if not resp.ok:
        raise RuntimeError(f"ORS {resp.status_code}: {resp.text[:500]}")
    return resp.json()


def main() -> int:
    args = parse_args()
    key = require_key()
    if not args.hmc.exists():
        print(f"Missing HMC shapefile: {args.hmc}", file=sys.stderr)
        return 1

    gdf = gpd.read_file(args.hmc)
    if gdf.crs is None:
        gdf = gdf.set_crs(QND95)
    gdf_wgs = gdf.to_crs(WGS84)
    if args.limit and args.limit > 0:
        gdf_wgs = gdf_wgs.iloc[: args.limit].copy()
        gdf = gdf.iloc[: args.limit].copy()

    rows: list[dict] = []
    skipped: list[dict] = []
    session = requests.Session()

    records = list(gdf_wgs.itertuples(index=True))
    for start in range(0, len(records), BATCH_SIZE):
        batch = records[start : start + BATCH_SIZE]
        locations = [[float(r.geometry.x), float(r.geometry.y)] for r in batch]
        print(f"ORS batch {start // BATCH_SIZE + 1}: {len(locations)} location(s)…")
        try:
            payload = fetch_batch(session, key, locations)
        except Exception as exc:  # noqa: BLE001 — surface and continue for smoke docs
            for r in batch:
                skipped.append({"HC_KEY": getattr(r, "HC_KEY", None), "error": str(exc)})
            print(f"  batch failed: {exc}", file=sys.stderr)
            time.sleep(args.sleep)
            continue

        features = payload.get("features") or []
        # ORS returns one feature per location×range; order matches request locations.
        for i, feat in enumerate(features):
            if i >= len(batch):
                break
            r = batch[i]
            geom = shape(feat["geometry"])
            props = feat.get("properties") or {}
            rows.append(
                {
                    "HC_KEY": getattr(r, "HC_KEY", None),
                    "HC_NAME": getattr(r, "HC_NAME", None),
                    "value": props.get("value", RANGE_SECONDS),
                    "center_lon": locations[i][0],
                    "center_lat": locations[i][1],
                    "geometry": geom,
                }
            )
        if start + BATCH_SIZE < len(records):
            time.sleep(args.sleep)

    if not rows:
        print("No isochrones returned.", file=sys.stderr)
        if skipped:
            print(json.dumps(skipped, indent=2), file=sys.stderr)
        return 2

    out = gpd.GeoDataFrame(rows, geometry="geometry", crs=WGS84).to_crs(QND95)
    args.out_dir.mkdir(parents=True, exist_ok=True)
    per_path = args.out_dir / f"{PER_STEM}.gpkg"
    union_path = args.out_dir / f"{UNION_STEM}.gpkg"
    per_shp = args.out_dir / f"{PER_STEM}.shp"
    union_shp = args.out_dir / f"{UNION_STEM}.shp"
    out.to_file(per_path, layer="hmc_15min_drive", driver="GPKG")
    write_shapefile(out, per_shp)

    union_geom = unary_union(list(out.geometry))
    union_gdf = gpd.GeoDataFrame(
        [
            {
                "label": "HMC 15-minute drive (union)",
                "range_seconds": RANGE_SECONDS,
                "facility_count": len(out),
                "geometry": union_geom,
            }
        ],
        geometry="geometry",
        crs=QND95,
    )
    union_gdf.to_file(union_path, layer="hmc_15min_drive_union", driver="GPKG")
    write_shapefile(union_gdf, union_shp)

    # WGS84 GeoJSON for the course site stretch widget / maps.
    site_geojson = ROOT / "site/public/data/day-03/hmc-15min-drive-isochrones.geojson"
    site_geojson.parent.mkdir(parents=True, exist_ok=True)
    out_wgs = out.to_crs(WGS84)
    site_geojson.write_text(out_wgs.to_json(), encoding="utf-8")

    hmc_wgs_path = ROOT / "site/public/data/day-03/hmc-hospitals.geojson"
    gdf_wgs_export = gdf_wgs[["HC_KEY", "HC_NAME", "geometry"]].copy()
    hmc_wgs_path.write_text(gdf_wgs_export.to_json(), encoding="utf-8")

    captured_at = datetime.now(timezone.utc).isoformat()
    meta = {
        "title": "HMC 15-minute driving isochrones (OpenRouteService)",
        "optional_stretch": True,
        "service": ORS_URL,
        "profile": "driving-car",
        "range_type": "time",
        "range_seconds": RANGE_SECONDS,
        "origins": "hmc.shp (Hamad Medical Corporation)",
        "origin_count_requested": len(gdf_wgs),
        "origin_count_returned": len(out),
        "coordinate_system_pack": "QND95 (EPSG:2932)",
        "coordinate_system_api": "WGS84 lon/lat",
        "outputs": {
            "per_facility_shp": per_shp.name,
            "union_shp": union_shp.name,
            "per_facility_gpkg": per_path.name,
            "union_gpkg": union_path.name,
        },
        "caveats": [
            "Optional stretch only; Day 3 required lab stays the 5 km Euclidean buffer.",
            "ORS uses static OpenStreetMap road speeds; not live traffic, beds, or appointments.",
            "Compare with the 5 km buffer; do not treat as a drop-in replacement.",
            "No ArcGIS Network Analyst license required to regenerate.",
            "ArcGIS Pro: Add Data from the .shp files; GeoPackage copies are optional backup.",
        ],
        "skipped": skipped,
        "captured_at_utc": captured_at,
    }
    (args.out_dir / "capture-meta.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")

    if args.also_package:
        pkg = ROOT / "gdrive/day-03/start/package/Day-03/Data/isochrones"
        pkg.mkdir(parents=True, exist_ok=True)
        copy_shapefile_tree(per_shp, pkg)
        copy_shapefile_tree(union_shp, pkg)
        for src in (per_path, union_path, args.out_dir / "capture-meta.json"):
            (pkg / src.name).write_bytes(src.read_bytes())
        print(f"Also wrote package copy → {pkg}")

    print(f"Wrote {per_shp} ({len(out)} features)")
    print(f"Wrote {per_path}")
    print(f"Wrote {union_shp}")
    print(f"Wrote {union_path}")
    print(f"Wrote {args.out_dir / 'capture-meta.json'}")
    print(f"Wrote {site_geojson}")
    print(f"Wrote {hmc_wgs_path}")
    if skipped:
        print(f"Skipped {len(skipped)} batch error(s); see capture-meta.json", file=sys.stderr)
    return 0


if __name__ == "__main__":
    # Keep mapping import available for type checkers / future debug dumps.
    _ = mapping
    raise SystemExit(main())
