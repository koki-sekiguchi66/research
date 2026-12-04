#!/usr/bin/env python3
"""
spring8_texture_weighted_fraction.py
SPring-8 その場XRD（MYTHEN 1次元検出器・単一方位角）の積分強度から、
3つの規約でマルテンサイト分率 f_α' を計算する。

  A  あなたの選択   : γ{111,200,220,311} / α'{110,211}、等重み（Teatime 式）
  B  研究室規約     : γ{111,200,311} / α'{110,211,200}、α'200 は強度 0 で分母に算入
  C  推奨（方位求積）: A と同じ反射を、方位空間で各反射族が代表する立体角（ボロノイ面積）で重み付け

  f = [Σw_α (I/R)_α / Σw_α] / ( [Σw_α (I/R)_α / Σw_α] + [Σw_γ (I/R)_γ / Σw_γ] )

C の根拠: 一軸引張の集合組織は引張軸まわりの繊維状で、MYTHEN の散乱ベクトルは引張軸にほぼ平行。
このとき (I/R)_hkl は引張軸の逆極点図の hkl 方位での値に比例し、相の体積はその方位平均に比例する。
各反射族の全等価極（±）を単位球上に置き、一様乱数点を最近接極へ割り当てた面積比を重みとする
（Dickson, J. Appl. Cryst. 2 (1969) 176 の集合組織補正と同じ考え方の離散近似）。
C の不確かさの目安として、反射を 1 本ずつ除いて重みを計算し直した 6 通りの最小・最大（LOO）も出力する。

入力: NUM（または num）と I_fcc111, I_fcc200, I_fcc220, I_fcc311, I_bcc110, I_bcc211 列を持つ CSV / XLSX
      - XLSX で --sheet を省略すると全シートから I_* 列を集めて num で結合する
        （XRD AutoFit Studio の `（試料名）output.xlsx` のピーク別シートをそのまま読める。
         同じ反射が複数シートにあれば先に見つかったシートを使い、警告を出す）
      - 1 枚にまとめた表なら --sheet で指定（例: Seki_age_2_DIMT_Conv4_Data.xlsx の Data_Full）
使い方:
  python scripts/spring8_texture_weighted_fraction.py sample_output.xlsx --out f_conventions.csv
  python scripts/spring8_texture_weighted_fraction.py data.xlsx --sheet Data_Full --out f_conventions.csv
  python scripts/spring8_texture_weighted_fraction.py --weights-only
詳細・採用値・注意点は docs/09_spring8_xrd_and_autofit.md §4.3 を参照。
"""

import argparse
import itertools
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np

from spring8_r_calculator import calc_r_value

GAMMA = {"fcc111": (1, 1, 1), "fcc200": (2, 0, 0), "fcc220": (2, 2, 0), "fcc311": (3, 1, 1)}
ALPHA = {"bcc110": (1, 1, 0), "bcc211": (2, 1, 1), "bcc200": (2, 0, 0)}


def _poles(hkl: Tuple[int, int, int]) -> np.ndarray:
    out = set()
    for perm in itertools.permutations(hkl):
        for sign in itertools.product([1, -1], repeat=3):
            out.add(tuple(a * b for a, b in zip(perm, sign)))
    v = np.array(sorted(out), dtype=float)
    return v / np.linalg.norm(v, axis=1)[:, None]


def voronoi_weights(families: Dict[str, Tuple[int, int, int]], n: int = 3_000_000, seed: int = 20261202) -> Dict[str, float]:
    """各反射族が代表する立体角の比（全族の和 = 1）。反射が 1 本なら重み 1。"""
    names = list(families)
    if len(names) == 1:
        return {names[0]: 1.0}
    rng = np.random.default_rng(seed)
    x = rng.normal(size=(n, 3))
    x /= np.linalg.norm(x, axis=1)[:, None]
    poles, label = [], []
    for i, name in enumerate(names):
        p = _poles(families[name])
        poles.append(p)
        label += [i] * len(p)
    poles_arr, label_arr = np.vstack(poles), np.array(label)
    nearest = np.argmax(np.abs(x @ poles_arr.T), axis=1)  # ±は同じ極（反転対称）
    w = np.bincount(label_arr[nearest], minlength=len(names)) / n
    return {name: float(wi) for name, wi in zip(names, w)}


def conventions() -> Dict[str, Dict[str, float]]:
    """規約ごとの重み表（存在しない反射は重み 0）。"""
    conv = {
        "A_user": {"fcc111": 1, "fcc200": 1, "fcc220": 1, "fcc311": 1, "bcc110": 1, "bcc211": 1},
        "B_lab": {"fcc111": 1, "fcc200": 1, "fcc311": 1, "bcc110": 1, "bcc211": 1, "bcc200": 1},
        "C_recommended": {**voronoi_weights(GAMMA), **voronoi_weights({k: ALPHA[k] for k in ("bcc110", "bcc211")})},
    }
    for drop in list(GAMMA) + ["bcc110", "bcc211"]:
        g = {k: v for k, v in GAMMA.items() if k != drop}
        a = {k: ALPHA[k] for k in ("bcc110", "bcc211") if k != drop}
        conv[f"C_drop_{drop}"] = {**voronoi_weights(g), **voronoi_weights(a)}
    return conv


def r_table(lam: float, a_fcc: float, a_bcc: float, b_iso: float, x_ni: float) -> Dict[str, float]:
    comp = {"Fe": 1.0 - x_ni, "Ni": x_ni}
    r = {k: calc_r_value("FCC", hkl, a_fcc, lam, b_iso, comp)[0] for k, hkl in GAMMA.items()}
    r.update({k: calc_r_value("BCC", hkl, a_bcc, lam, b_iso, comp)[0] for k, hkl in ALPHA.items()})
    return r


def fraction(n_over_r: Dict[str, np.ndarray], weights: Dict[str, float]) -> np.ndarray:
    def phase_mean(keys: List[str]) -> np.ndarray:
        ks = [k for k in keys if weights.get(k, 0) > 0]
        wsum = sum(weights[k] for k in ks)
        return sum(weights[k] * n_over_r[k] for k in ks) / wsum

    a = phase_mean(list(ALPHA))
    g = phase_mean(list(GAMMA))
    with np.errstate(invalid="ignore", divide="ignore"):
        return np.where(a + g > 0, a / (a + g), 0.0)


NEEDED = [f"I_{k}" for k in list(GAMMA) + ["bcc110", "bcc211"]]


def _clean(df):
    df = df.copy()
    df.columns = [str(c).split("\n")[0].strip() for c in df.columns]
    num = next((c for c in df.columns if c.upper().startswith("NUM")), None)
    return df.rename(columns={num: "NUM"}) if num else None


def load_table(path: Path, sheet):
    import pandas as pd

    if path.suffix.lower() not in (".xlsx", ".xlsm"):
        return _clean(pd.read_csv(path))
    if sheet is not None:
        return _clean(pd.read_excel(path, sheet_name=sheet))
    merged = None
    for name, raw in pd.read_excel(path, sheet_name=None).items():
        df = _clean(raw)
        if df is None:
            continue
        cols = [c for c in NEEDED if c in df.columns]
        if merged is not None:
            dup = [c for c in cols if c in merged.columns]
            for c in dup:
                print(f"warning: {c} はシート '{name}' にもあります（先のシートの値を使用）")
            cols = [c for c in cols if c not in dup]
        if not cols:
            continue
        part = df[["NUM"] + cols]
        merged = part if merged is None else merged.merge(part, on="NUM", how="outer")
    missing = [c for c in NEEDED if merged is None or c not in merged.columns]
    if missing:
        raise SystemExit(f"必要な列がありません: {missing}")
    return merged.sort_values("NUM").reset_index(drop=True)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("data", nargs="?", help="CSV / XLSX（NUM と I_* 列）")
    ap.add_argument("--sheet", default=None, help="XLSX のシート名（省略時は全シートを num で結合）")
    ap.add_argument("--out", default="f_conventions.csv")
    ap.add_argument("--wavelength", type=float, default=0.413278)
    ap.add_argument("--a-fcc", type=float, default=3.5882, help="a_γ [Å]（時効材 その場開始前）")
    ap.add_argument("--a-bcc", type=float, default=2.887, help="a_α' [Å]（422–450 s の α'110/211 位置の平均）")
    ap.add_argument("--b-iso", type=float, default=0.35)
    ap.add_argument("--x-ni", type=float, default=0.232, help="Ni の置換サイト分率（Fe-24Ni-0.5C-0.8V mass%）")
    ap.add_argument("--weights-only", action="store_true")
    args = ap.parse_args()

    conv = conventions()
    if args.weights_only or not args.data:
        for name, w in conv.items():
            print(name, {k: round(v, 4) for k, v in w.items()})
        return

    import pandas as pd

    path = Path(args.data)
    df = load_table(path, args.sheet)
    num_col = "NUM"
    r = r_table(args.wavelength, args.a_fcc, args.a_bcc, args.b_iso, args.x_ni)
    nr = {k: df[f"I_{k}"].to_numpy(float) / r[k] for k in list(GAMMA) + ["bcc110", "bcc211"]}
    nr["bcc200"] = np.zeros(len(df))  # 研究室規約: α'200 は強度 0
    out = pd.DataFrame({"NUM": df[num_col]})
    for name in ("A_user", "B_lab", "C_recommended"):
        out[f"f_{name}"] = fraction(nr, conv[name])
    loo = np.vstack([fraction(nr, w) for n, w in conv.items() if n.startswith("C_drop_")])
    out["f_C_LOO_min"], out["f_C_LOO_max"] = loo.min(axis=0), loo.max(axis=0)
    out.to_csv(args.out, index=False)
    print(f"R: { {k: round(v, 2) for k, v in r.items()} }")
    print(f"saved: {args.out} ({len(out)} rows)")


if __name__ == "__main__":
    main()
