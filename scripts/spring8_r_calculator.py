#!/usr/bin/env python3
"""
spring8_r_calculator.py
SPring-8 BL13XU (既定 30 keV, λ = 0.413278 Å) 透過XRD解析用の
厳密 International Tables 9係数 Cromer–Mann 理論相対強度 R_hkl および回折角 2θ 計算ツール。

単位系: 必ず Å 単位系（s = sinθ / λ [Å^-1], v = a^3 [Å^3]）で統一。
詳細理論・ピーク選択規約・同族反射比診断は docs/09_spring8_xrd_and_autofit.md §4 を参照。
"""

import argparse
import math
from typing import Dict, Tuple

# International Tables for Crystallography Vol. C — Cromer-Mann coefficients (s in Å^-1)
CM_PARAMS: Dict[str, Tuple[list, list, float]] = {
    "Fe": ([11.7695, 7.3573, 3.5222, 2.3045], [4.7611, 0.3072, 15.3535, 76.8805], 1.0369),
    "Ni": ([12.8376, 7.2920, 4.4438, 2.3800], [3.8785, 0.2565, 12.1763, 66.3421], 1.0341),
    "C":  ([2.3100, 1.0200, 1.5886, 0.8650],  [20.8439, 10.2075, 0.5687, 51.6512], 0.2156),
    "V":  ([10.2971, 7.3511, 2.0703, 2.0571], [6.8657, 0.4385, 26.8938, 102.478], 1.2199),
}

MULTIPLICITY = {
    "FCC": {(1, 1, 1): 8, (2, 0, 0): 6, (2, 2, 0): 12, (3, 1, 1): 24, (2, 2, 2): 8},
    "BCC": {(1, 1, 0): 12, (2, 0, 0): 6, (2, 1, 1): 24, (2, 2, 0): 12, (3, 2, 1): 48},
    "VC":  {(1, 1, 1): 8, (2, 0, 0): 6, (2, 2, 0): 12, (3, 1, 1): 24, (2, 2, 2): 8, (4, 0, 0): 6, (3, 3, 1): 24, (4, 2, 0): 24},
}


def f_atom(elem: str, s_inv_angstrom: float) -> float:
    a_list, b_list, c = CM_PARAMS[elem]
    return sum(a * math.exp(-b * (s_inv_angstrom ** 2)) for a, b in zip(a_list, b_list)) + c


def calc_r_value(
    phase: str,
    hkl: Tuple[int, int, int],
    a_angstrom: float,
    lam_angstrom: float = 0.413278,
    b_iso: float = 0.35,
    comp_at: Dict[str, float] = None,
) -> Tuple[float, float, float]:
    if comp_at is None:
        comp_at = {"Fe": 0.76, "Ni": 0.24}

    d = a_angstrom / math.sqrt(sum(x * x for x in hkl))
    sin_th = lam_angstrom / (2.0 * d)
    th = math.asin(sin_th)
    s = sin_th / lam_angstrom  # [Å^-1]

    if phase in ("FCC", "BCC"):
        f_eff = sum(x * f_atom(el, s) for el, x in comp_at.items())
        n_atoms = 4 if phase == "FCC" else 2
        f2 = (n_atoms * f_eff) ** 2
    elif phase == "VC":
        # NaCl (B1) structure: all-odd -> 4(f_V - f_C), all-even -> 4(f_V + f_C)
        fv = f_atom("V", s)
        fc = f_atom("C", s)
        if all(idx % 2 == 1 for idx in hkl):
            f2 = (4.0 * (fv - fc)) ** 2
        else:
            f2 = (4.0 * (fv + fc)) ** 2
    else:
        raise ValueError(f"Unsupported phase: {phase}")

    p = MULTIPLICITY[phase][hkl]
    lp = (1.0 + math.cos(2.0 * th) ** 2) / (2.0 * (sin_th ** 2) * math.cos(th))
    dw = math.exp(-2.0 * b_iso * (s ** 2))
    v2 = (a_angstrom ** 3) ** 2
    r_val = (f2 * p * lp / v2) * dw
    return r_val, math.degrees(2.0 * th), d


def main() -> None:
    parser = argparse.ArgumentParser(description="SPring-8 BL13XU Cromer-Mann R_hkl calculator")
    parser.add_argument("--wavelength", type=float, default=0.413278, help="X-ray wavelength [Å]")
    parser.add_argument("--a-fcc", type=float, default=3.5882, help="FCC lattice parameter a_γ [Å]")
    parser.add_argument("--a-bcc", type=float, default=2.8660, help="BCC effective lattice parameter a_α' [Å]")
    parser.add_argument("--a-vc", type=float, default=4.1540, help="VC lattice parameter a_VC [Å] (Baker: 4.154 Å)")
    parser.add_argument("--b-iso", type=float, default=0.35, help="Isotropic Debye-Waller factor B [Å^2]")
    args = parser.parse_args()

    print(f"λ = {args.wavelength:.6f} Å, B_iso = {args.b_iso:.2f} Å^2")
    for phase, a_val in [("FCC", args.a_fcc), ("BCC", args.a_bcc), ("VC", args.a_vc)]:
        print(f"\n=== {phase} (a = {a_val:.4f} Å) ===")
        print(f"{'hkl':<10} {'2θ [deg]':>10} {'d [Å]':>10} {'R_hkl [Å^-6]':>16}")
        for hkl in MULTIPLICITY[phase]:
            r_val, two_th, d_val = calc_r_value(
                phase, hkl, a_val, lam_angstrom=args.wavelength, b_iso=args.b_iso
            )
            hkl_str = f"{hkl[0]}{hkl[1]}{hkl[2]}"
            print(f"{hkl_str:<10} {two_th:>10.4f} {d_val:>10.4f} {r_val:>16.6f}")


if __name__ == "__main__":
    main()
