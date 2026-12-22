"""公称応力–公称ひずみ（ストローク基準）から、真応力・加工硬化率を求めるスクリプト

入力は scripts/tensile_remove_jig_slip.py の出力（2列：公称ひずみ、公称応力[MPa]）。

使い方:
    python scripts/tensile_work_hardening.py 入力.csv [出力.csv] [--half-window 0.02] [--no-compliance]

処理（二重平滑化はしない）:
    1. 弾性直線部（150〜400 MPa）の見かけの傾き E_app から原点を合わせる。
    2. 装置のたわみを e - s(1/E_app - 1/E) で差し引く（E = 190 GPa、--no-compliance で省略）。
    3. 最大荷重点までを真応力・真ひずみに直し、真ひずみ 0.001 間隔で平均する。
    4. 半幅 0.02 の直線当てはめの傾きを θ = dσ/dε とする。
    5. θ の最小点（ε = 0.04〜0.18）、最大点、θ/σ の最小値を表示する。
"""
import argparse
import csv
import math

E_GPA = 190.0
STEP = 0.001


def load(path):
    e, s = [], []
    with open(path, encoding="utf-8-sig") as f:
        for row in csv.reader(f):
            try:
                e.append(float(row[0]))
                s.append(float(row[1]))
            except (ValueError, IndexError):
                pass
    return e, s


def slope(xs, ys):
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    b = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
    return b, my - b * mx


def work_hardening(e, s, half_window=0.02, compliance=True):
    fit = [(x, y) for x, y in zip(e, s) if 150 < y < 400 and x < 0.05]
    e_app, icpt = slope(*zip(*fit))
    e0 = -icpt / e_app
    k = (1 / e_app - 1 / (E_GPA * 1000)) if compliance else 0.0
    n = s.index(max(s)) + 1
    ec = [x - e0 - y * k for x, y in zip(e[:n], s[:n])]
    bins = {}
    for x, y in zip(ec, s[:n]):
        if x > 0.002:
            bins.setdefault(int(math.log(1 + x) / STEP), []).append(y * (1 + x))
    grid = [((i + 0.5) * STEP, sum(v) / len(v)) for i, v in sorted(bins.items())]
    w = round(half_window / STEP)
    out = []
    for i in range(w, len(grid) - w):
        seg = grid[i - w:i + w + 1]
        out.append((grid[i][0], grid[i][1], slope(*zip(*seg))[0]))
    return e_app, out, (math.log(1 + ec[-1]), s[n - 1] * (1 + ec[-1]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst", nargs="?")
    ap.add_argument("--half-window", type=float, default=0.02)
    ap.add_argument("--no-compliance", action="store_true")
    a = ap.parse_args()
    e_app, rows, (ef, sf) = work_hardening(*load(a.src), a.half_window, not a.no_compliance)
    lo = min((r for r in rows if 0.04 < r[0] < 0.18), key=lambda r: r[2])
    hi = max((r for r in rows if r[0] > lo[0]), key=lambda r: r[2])
    print(f"見かけの弾性率 {e_app / 1000:.1f} GPa")
    print(f"θ最小 {lo[2]:.0f} MPa（ε = {lo[0]:.3f}, σ = {lo[1]:.0f} MPa）")
    print(f"θ最大 {hi[2]:.0f} MPa（ε = {hi[0]:.3f}, σ = {hi[1]:.0f} MPa）")
    print(f"θ/σ の最小値 {min(r[2] / r[1] for r in rows):.2f}（1未満ならConsidère条件に到達）")
    print(f"最大荷重点 ε = {ef:.3f}, σ = {sf:.0f} MPa")
    if a.dst:
        with open(a.dst, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["True strain", "True stress", "Work-hardening rate"])
            w.writerow(["-", "MPa", "MPa"])
            w.writerows([f"{x:.4f}", f"{y:.1f}", f"{t:.0f}"] for x, y, t in rows)


if __name__ == "__main__":
    main()
