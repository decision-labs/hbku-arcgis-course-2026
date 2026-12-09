#!/usr/bin/env python3
"""Rebuild Day 2 start/solution datasets after Lab A data fixes.

Start: zones clean; economic counts only (no *_Pct); CSV counts only.
Solution: economic with *_Pct; zone-2020-with-jobs.geojson joined reference.
"""
from __future__ import annotations

import json
import shutil
from pathlib import Path

import geopandas as gpd
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
GD = ROOT / "gdrive" / "day-02"
GD01 = ROOT / "gdrive" / "day-01"

DAY01_LAYER_DIRS = ("blocks", "points")

ECON_DIR_NAME = "Population_by_Major_Economic_Sectors_by_Zone_2020"
ECON_SHP = f"{ECON_DIR_NAME}.shp"

COUNT_COLS = [
    "OBJECTID",
    "ZONE_NO",
    "MUNICIPAL_",
    "Muni_Name",
    "Government",
    "GovEst",
    "Mixed",
    "Private",
    "Diplomatic",
    "NonProfit",
    "Household",
    "Total_Econ",
]

PCT_COLS = [
    "Prvt_Pct",
    "Govt_Pct",
    "GovEst_Pct",
    "Mixed_Pct",
    "Diplo_Pct",
    "NonPrt_Pct",
    "Hsehld_Pct",
]

CSV_COUNT_COLS = [
    "OBJECTID",
    "ZONE_NO",
    "MUNICIPAL_CODE",
    "MUNICIPALITY_NAME_EN",
    "Government",
    "GovEst",
    "Mixed",
    "Private",
    "Diplomatic",
    "NonProfit",
    "Household",
    "Total_Econ",
]

SOURCE_ECON = (
    GD
    / "start"
    / "package"
    / "Day-02"
    / "Data"
    / "economic"
    / ECON_DIR_NAME
    / ECON_SHP
)


def rename_econ_columns(gdf: gpd.GeoDataFrame) -> gpd.GeoDataFrame:
    out = gdf.copy()
    rename = {}
    if "Governme_1" in out.columns:
        rename["Governme_1"] = "GovEst"
    if "Non_Profit" in out.columns:
        rename["Non_Profit"] = "NonProfit"
    if rename:
        out = out.rename(columns=rename)
    return out


def add_pct_fields(df: pd.DataFrame) -> pd.DataFrame:
    out = df.copy()
    pairs = [
        ("Private", "Prvt_Pct"),
        ("Government", "Govt_Pct"),
        ("GovEst", "GovEst_Pct"),
        ("Mixed", "Mixed_Pct"),
        ("Diplomatic", "Diplo_Pct"),
        ("NonProfit", "NonPrt_Pct"),
        ("Household", "Hsehld_Pct"),
    ]
    denom = out["Total_Econ"].astype(float)
    for num_col, pct_col in pairs:
        num = out[num_col].astype(float)
        out[pct_col] = np.where(denom > 0, (num / denom) * 100.0, np.nan)
    return out


def write_economic_shp(gdf: gpd.GeoDataFrame, dest_dir: Path) -> None:
    dest_dir = dest_dir / ECON_DIR_NAME
    if dest_dir.exists():
        shutil.rmtree(dest_dir)
    dest_dir.mkdir(parents=True, exist_ok=True)
    gdf.to_file(dest_dir / ECON_SHP)


def write_csv(df: pd.DataFrame, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(path, index=False)


def sync_day01_layer_dir(layer: str) -> None:
    """Copy Day 1 blocks or points into Day 2 start pack (datasets + package Data/)."""
    src = GD01 / "start" / "datasets" / layer
    if not src.is_dir():
        raise FileNotFoundError(f"missing Day 1 layer folder: {src}")
    dests = [
        GD / "start" / "datasets" / layer,
        GD / "start" / "package" / "Day-02" / "Data" / layer,
    ]
    for dest in dests:
        if dest.exists():
            shutil.rmtree(dest)
        shutil.copytree(src, dest, ignore=shutil.ignore_patterns(".DS_Store"))


def sync_poi_solution_layer() -> None:
    """Copy Day 1 POI-by-zone answer layer into Day 2 solution datasets."""
    src = GD01 / "solution" / "datasets" / "poi-by-zone"
    if not src.is_dir():
        raise FileNotFoundError(f"missing Day 1 POI solution: {src}")
    dests = [
        GD / "solution" / "datasets" / "poi-by-zone",
        GD / "solution" / "package" / "Day-02" / "Data" / "poi-by-zone",
    ]
    for dest in dests:
        if dest.exists():
            shutil.rmtree(dest)
        shutil.copytree(src, dest, ignore=shutil.ignore_patterns(".DS_Store", "*.xml"))


def build_qatari_hhd_solution(zones_shp: Path) -> gpd.GeoDataFrame:
    """Aggregate block household fields to zones (instructor reference)."""
    blocks = gpd.read_file(GD01 / "start" / "datasets" / "blocks" / "census-blocks-2020.shp")
    zones = gpd.read_file(zones_shp)
    agg = (
        blocks.groupby("ZONENO2020", as_index=False)[["HHD_QATARI", "HHD_TOT"]]
        .sum()
        .rename(columns={"ZONENO2020": "ZONE_NO", "HHD_QATARI": "HHD_QATARI", "HHD_TOT": "HHD_TOT"})
    )
    denom = agg["HHD_TOT"].astype(float)
    agg["Qatari_Hhd_Pct"] = np.where(denom > 0, (agg["HHD_QATARI"].astype(float) / denom) * 100.0, np.nan)
    joined = zones.merge(agg, on="ZONE_NO", how="left")
    assert len(joined) == 91
    return joined


def sync_zones_shp(src: Path, dest: Path) -> None:
    """Copy clean zone shapefile sidecars."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    for ext in (".shp", ".shx", ".dbf", ".prj", ".cpg", ".sbn", ".sbx"):
        f = src.with_suffix(ext)
        if f.exists():
            shutil.copy2(f, dest.with_suffix(ext))


def main() -> None:
    raw = gpd.read_file(SOURCE_ECON)
    raw = rename_econ_columns(raw)

    # Economic counts only (rename applied; drop pre-shipped *_Pct)
    econ_start = raw.drop(columns=[c for c in PCT_COLS if c in raw.columns], errors="ignore")
    keep = [c for c in COUNT_COLS if c in econ_start.columns] + ["geometry"]
    econ_start = econ_start[keep]

    econ_solution = add_pct_fields(econ_start.drop(columns=["geometry"]))
    econ_solution = gpd.GeoDataFrame(
        econ_solution.join(econ_start[["geometry"]]),
        crs=econ_start.crs,
    )
    sol_keep = [c for c in COUNT_COLS if c in econ_solution.columns] + PCT_COLS + ["geometry"]
    econ_solution = econ_solution[sol_keep]

    # CSV: start = counts; solution = counts + pct
    csv_start = econ_start.drop(columns=["geometry"]).copy()
    csv_start = csv_start.rename(
        columns={"MUNICIPAL_": "MUNICIPAL_CODE", "Muni_Name": "MUNICIPALITY_NAME_EN"}
    )
    csv_start = csv_start[CSV_COUNT_COLS]

    csv_solution = add_pct_fields(csv_start)
    csv_solution = csv_solution[CSV_COUNT_COLS + PCT_COLS]

    zones_src = GD / "start" / "datasets" / "zones" / "zone-2020.shp"

    start_econ_dirs = [
        GD / "start" / "datasets" / "economic",
        GD / "start" / "package" / "Day-02" / "Data" / "economic",
    ]
    sol_econ_dirs = [
        GD / "solution" / "datasets" / "economic",
        GD / "solution" / "package" / "Day-02" / "Data" / "economic",
        GD / "solution" / "package" / "Day-02" / "Data" / "02_Economic_Data",
    ]

    for d in start_econ_dirs:
        write_economic_shp(econ_start, d)
    for d in sol_econ_dirs:
        write_economic_shp(econ_solution, d)

    start_csv_paths = [
        GD / "start" / "datasets" / "tables" / "jobs-by-zone-2020.csv",
        GD / "start" / "package" / "Day-02" / "Data" / "tables" / "jobs-by-zone-2020.csv",
    ]
    sol_csv_paths = [
        GD / "solution" / "datasets" / "tables" / "jobs-by-zone-2020.csv",
        GD / "solution" / "package" / "Day-02" / "Data" / "tables" / "jobs-by-zone-2020.csv",
    ]
    for p in start_csv_paths:
        write_csv(csv_start, p)
    for p in sol_csv_paths:
        write_csv(csv_solution, p)

    # Joined reference: QND95 zones + economic attributes + pct
    zones = gpd.read_file(zones_src)
    attrs = econ_solution.drop(columns=["geometry"]).copy()
    attrs = attrs.rename(
        columns={"MUNICIPAL_": "MUNICIPAL_CODE", "Muni_Name": "MUNICIPALITY_NAME_EN"}
    )
    attrs = attrs.rename(columns={"Shape__Are": "Shape__Area", "Shape__Len": "Shape__Length"})
    if "Shape__Are" in zones.columns:
        zones_out = zones.rename(
            columns={
                "MUNICIPAL_": "MUNICIPAL_CODE",
                "MUNICIPALI": "MUNICIPALITY_NAME_EN",
                "Shape__Are": "Shape__Area",
                "Shape__Len": "Shape__Length",
            }
        )
    else:
        zones_out = zones.copy()

    joined = zones_out.drop(columns=[c for c in attrs.columns if c in zones_out.columns and c != "ZONE_NO"], errors="ignore")
    joined = joined.merge(attrs.drop(columns=["OBJECTID"], errors="ignore"), on="ZONE_NO", how="left")

    old_wj = GD / "solution" / "datasets" / "zones" / "zone-2020-with-jobs.geojson"
    if old_wj.exists():
        old = gpd.read_file(old_wj)
        if "Density_2020" in old.columns:
            joined = joined.merge(old[["ZONE_NO", "Density_2020"]], on="ZONE_NO", how="left")

    econ_attr_cols = [
        "Government",
        "GovEst",
        "Mixed",
        "Private",
        "Diplomatic",
        "NonProfit",
        "Household",
        "Total_Econ",
    ] + PCT_COLS
    for c in econ_attr_cols:
        assert c in joined.columns, f"missing {c} on joined layer"

    wj_paths = [
        GD / "solution" / "datasets" / "zones" / "zone-2020-with-jobs.geojson",
        GD
        / "solution"
        / "package"
        / "Day-02"
        / "Exercise-02"
        / "zone-2020-with-jobs.geojson",
    ]
    for p in wj_paths:
        p.parent.mkdir(parents=True, exist_ok=True)
        joined.to_file(p, driver="GeoJSON")

    # capture-meta: counts-only start CSV
    meta_path = GD / "start" / "datasets" / "tables" / "capture-meta.json"
    if meta_path.exists():
        meta = json.loads(meta_path.read_text())
        meta["notes"] = [
            n
            for n in meta.get("notes", [])
            if "percentage fields used in class" not in n
        ]
        meta["notes"].append(
            "Classroom CSV is 91 rows on ZONE_NO with sector counts only; students Calculate Field for *_Pct."
        )
        meta_path.write_text(json.dumps(meta, indent=2) + "\n")

    for layer in DAY01_LAYER_DIRS:
        sync_day01_layer_dir(layer)

    sync_poi_solution_layer()
    hhd_ref = build_qatari_hhd_solution(zones_src)
    hhd_paths = [
        GD / "solution" / "datasets" / "zones" / "zone-2020-qatari-hhd-pct.geojson",
        GD
        / "solution"
        / "package"
        / "Day-02"
        / "Exercise-02"
        / "zone-2020-qatari-hhd-pct.geojson",
    ]
    for p in hhd_paths:
        p.parent.mkdir(parents=True, exist_ok=True)
        hhd_ref.to_file(p, driver="GeoJSON")

    # Spot-check zone 57
    z57 = econ_start[econ_start["ZONE_NO"] == 57].iloc[0]
    pct_on_start = [c for c in PCT_COLS if c in econ_start.columns]
    assert not pct_on_start, f"start econ still has pct: {pct_on_start}"
    z57s = econ_solution[econ_solution["ZONE_NO"] == 57].iloc[0]
    assert abs(z57s["Prvt_Pct"] - 99.3) < 0.1

    print("OK: rebuilt Day 2 datasets")
    print(f"  start econ fields: {[c for c in econ_start.columns if c != 'geometry']}")
    print(f"  start csv cols: {list(csv_start.columns)}")
    print(f"  solution joined fields (sample): Total_Econ, Prvt_Pct present")


if __name__ == "__main__":
    main()