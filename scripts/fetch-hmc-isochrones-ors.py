#!/usr/bin/env python3
"""Precompute multi-ring driving isochrones for Day 3 healthcare facilities via OpenRouteService.

Default origins: combined PHCC + HMC points in healthcare-facilities.shp (42 features).
Ranges: 5, 10, 15, 30, 60 minutes → ORS range seconds [300, 600, 900, 1800, 3600].
Requires ORS_API_KEY in the environment. Never commit the key.

Example:
  export ORS_API_KEY=...
  python scripts/fetch-hmc-isochrones-ors.py
  python scripts/fetch-hmc-isochrones-ors.py --limit 2   # smoke two facilities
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
from shapely.validation import make_valid

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_FACILITIES = ROOT / "gdrive/day-03/start/datasets/facilities/healthcare-facilities.shp"
DEFAULT_OUT = ROOT / "gdrive/day-03/start/datasets/isochrones"
ORS_URL = "https://api.heigit.org/openrouteservice/v2/isochrones/driving-car"
# Five drive-time rings: 5, 10, 15, 30, 60 minutes (ORS free tier allows ≤5 intervals).
RANGE_SECONDS = [300, 600, 900, 1800, 3600]
RANGE_MINUTES = [r // 60 for r in RANGE_SECONDS]
BATCH_SIZE = 5  # ORS free tier typically caps locations per request
QND95 = "EPSG:2932"
WGS84 = "EPSG:4326"

PER_STEM = "healthcare-drive-isochrones"
UNION_STEM = "healthcare-drive-isochrones-union"
# Legacy single-ring (15 min only) stem kept for docs / cleanup notes.
LEGACY_15MIN_STEM = "healthcare-15min-drive-isochrones"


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


def validate_geometries(gdf: gpd.GeoDataFrame) -> gpd.GeoDataFrame:
    """Repair invalid polygons where needed."""
    fixed = gdf.copy()
    invalid = ~fixed.geometry.is_valid
    if invalid.any():
        n = int(invalid.sum())
        print(f"Repairing {n} invalid geometry(ies) with make_valid…")
        fixed.loc[invalid, "geometry"] = fixed.loc[invalid, "geometry"].apply(make_valid)
    return fixed


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument(
        "--facilities",
        type=Path,
        default=DEFAULT_FACILITIES,
        help="Path to healthcare-facilities.shp (combined PHCC + HMC)",
    )
    p.add_argument("--hmc", type=Path, default=None, help="(Deprecated) alias for --facilities")
    p.add_argument("--out-dir", type=Path, default=DEFAULT_OUT, help="Output directory")
    p.add_argument("--limit", type=int, default=0, help="Only first N facilities (smoke)")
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
        "range": RANGE_SECONDS,
        "range_type": "time",
        "attributes": ["area"],
    }
    resp = session.post(ORS_URL, headers=headers, json=body, timeout=180)
    if resp.status_code == 429:
        time.sleep(5)
        resp = session.post(ORS_URL, headers=headers, json=body, timeout=180)
    if not resp.ok:
        raise RuntimeError(f"ORS {resp.status_code}: {resp.text[:500]}")
    return resp.json()


def facility_type(row) -> str | None:
    if hasattr(row, "Facility_T") and row.Facility_T:
        return str(row.Facility_T)
    return None


def main() -> int:
    args = parse_args()
    key = require_key()
    facilities_path = args.hmc if args.hmc is not None else args.facilities
    if not facilities_path.exists():
        print(f"Missing facilities shapefile: {facilities_path}", file=sys.stderr)
        return 1

    gdf = gpd.read_file(facilities_path)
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
    n_ranges = len(RANGE_SECONDS)
    for start in range(0, len(records), BATCH_SIZE):
        batch = records[start : start + BATCH_SIZE]
        locations = [[float(r.geometry.x), float(r.geometry.y)] for r in batch]
        print(
            f"ORS batch {start // BATCH_SIZE + 1}: {len(locations)} location(s) "
            f"× {n_ranges} range(s)…"
        )
        try:
            payload = fetch_batch(session, key, locations)
        except Exception as exc:  # noqa: BLE001 — surface and continue for smoke docs
            for r in batch:
                skipped.append(
                    {
                        "HC_KEY": getattr(r, "HC_KEY", None),
                        "Facility_T": facility_type(r),
                        "error": str(exc),
                    }
                )
            print(f"  batch failed: {exc}", file=sys.stderr)
            time.sleep(args.sleep)
            continue

        features = payload.get("features") or []
        # ORS returns one feature per location×range. Prefer group_index + value;
        # fall back to location-major then range order if group_index is missing.
        for feat_i, feat in enumerate(features):
            props = feat.get("properties") or {}
            group_idx = props.get("group_index")
            if group_idx is None:
                group_idx = feat_i // n_ranges
            group_idx = int(group_idx)
            if group_idx < 0 or group_idx >= len(batch):
                continue
            r = batch[group_idx]
            value = int(props.get("value", RANGE_SECONDS[feat_i % n_ranges]))
            geom = shape(feat["geometry"])
            rows.append(
                {
                    "HC_KEY": getattr(r, "HC_KEY", None),
                    "HC_NAME": getattr(r, "HC_NAME", None),
                    "Facility_T": facility_type(r),
                    "value": value,
                    "minutes": value // 60,
                    "center_lon": locations[group_idx][0],
                    "center_lat": locations[group_idx][1],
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
    out = validate_geometries(out)
    args.out_dir.mkdir(parents=True, exist_ok=True)
    per_path = args.out_dir / f"{PER_STEM}.gpkg"
    union_path = args.out_dir / f"{UNION_STEM}.gpkg"
    per_shp = args.out_dir / f"{PER_STEM}.shp"
    union_shp = args.out_dir / f"{UNION_STEM}.shp"
    out.to_file(per_path, layer="healthcare_drive_isochrones", driver="GPKG")
    write_shapefile(out, per_shp)

    # Dissolved surface for the outermost ring (60 min) — nested smaller rings sit inside.
    max_range = max(RANGE_SECONDS)
    outer = out[out["value"] == max_range]
    if outer.empty:
        outer = out
    union_geom = unary_union(list(outer.geometry))
    union_gdf = gpd.GeoDataFrame(
        [
            {
                "label": "PHCC + HMC drive reach (union, max ring)",
                "range_seconds": max_range,
                "minutes": max_range // 60,
                "facility_count": int(outer["HC_KEY"].nunique())
                if "HC_KEY" in outer.columns
                else len(outer),
                "geometry": union_geom,
            }
        ],
        geometry="geometry",
        crs=QND95,
    )
    union_gdf = validate_geometries(union_gdf)
    union_gdf.to_file(union_path, layer="healthcare_drive_isochrones_union", driver="GPKG")
    write_shapefile(union_gdf, union_shp)

    site_dir = ROOT / "site/public/data/day-03"
    site_dir.mkdir(parents=True, exist_ok=True)
    site_geojson = site_dir / f"{PER_STEM}.geojson"
    facilities_geojson = site_dir / "healthcare-facilities.geojson"
    out_wgs = out.to_crs(WGS84)
    site_geojson.write_text(out_wgs.to_json(), encoding="utf-8")
    # Keep a lean 15-minute-only GeoJSON under the legacy filename for old site links.
    legacy_geojson = site_dir / f"{LEGACY_15MIN_STEM}.geojson"
    legacy_wgs = out_wgs[out_wgs["value"] == 900].copy()
    if not legacy_wgs.empty:
        legacy_geojson.write_text(legacy_wgs.to_json(), encoding="utf-8")

    fac_cols = [c for c in ("HC_KEY", "HC_CODE", "HC_NAME", "Facility_T", "geometry") if c in gdf_wgs.columns]
    gdf_wgs_export = gdf_wgs[fac_cols].copy()
    facilities_geojson.write_text(gdf_wgs_export.to_json(), encoding="utf-8")

    captured_at = datetime.now(timezone.utc).isoformat()
    meta = {
        "title": "PHCC + HMC multi-ring driving isochrones (OpenRouteService)",
        "optional_stretch": True,
        "service": ORS_URL,
        "profile": "driving-car",
        "range_type": "time",
        "range_seconds": RANGE_SECONDS,
        "range_minutes": RANGE_MINUTES,
        "origins": "healthcare-facilities.shp (combined PHCC + HMC mapped points)",
        "origin_shapefile": facilities_path.name,
        "origin_count_requested": len(gdf_wgs),
        "origin_count_returned": int(out["HC_KEY"].nunique()) if "HC_KEY" in out.columns else len(out),
        "feature_count": len(out),
        "coordinate_system_pack": "QND95 (EPSG:2932)",
        "coordinate_system_api": "WGS84 lon/lat",
        "outputs": {
            "per_facility_shp": per_shp.name,
            "union_shp": union_shp.name,
            "per_facility_gpkg": per_path.name,
            "union_gpkg": union_path.name,
        },
        "legacy_15min_only": {
            "note": (
                f"Earlier pack builds used {LEGACY_15MIN_STEM}.shp "
                "(single 900-second ring). Prefer healthcare-drive-isochrones.*"
            ),
            "files_may_still_exist": True,
        },
        "legacy_hmc_only": {
            "note": "Earlier pack builds used hmc-15min-drive-isochrones.shp (15 HMC points only).",
            "files_may_still_exist": True,
        },
        "caveats": [
            "Optional stretch only; Day 3 required lab stays the 5 km Euclidean buffer.",
            "ORS uses static OpenStreetMap road speeds; not live traffic, beds, or appointments.",
            "Compare with the 5 km buffer; do not treat as a drop-in replacement.",
            "No ArcGIS Network Analyst license required to regenerate.",
            "ArcGIS Pro: Add Data from the .shp files; GeoPackage copies are optional backup.",
            "Facility_T on each polygon is the classroom PHCC or HMC label from the combined points layer.",
            "Symbology tip: classify or unique-value on minutes (5 / 10 / 15 / 30 / 60) for multi-ring display.",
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
        readme_src = args.out_dir / "README.md"
        if readme_src.exists():
            (pkg / "README.md").write_bytes(readme_src.read_bytes())
        print(f"Also wrote package copy → {pkg}")

    print(f"Wrote {per_shp} ({len(out)} features; ranges {RANGE_MINUTES} min)")
    print(f"Wrote {per_path}")
    print(f"Wrote {union_shp}")
    print(f"Wrote {union_path}")
    print(f"Wrote {args.out_dir / 'capture-meta.json'}")
    print(f"Wrote {site_geojson}")
    print(f"Wrote {legacy_geojson} (legacy filename mirror)")
    print(f"Wrote {facilities_geojson}")
    if skipped:
        print(f"Skipped {len(skipped)} batch error(s); see capture-meta.json", file=sys.stderr)
    return 0


if __name__ == "__main__":
    # Keep mapping import available for type checkers / future debug dumps.
    _ = mapping
    raise SystemExit(main())
