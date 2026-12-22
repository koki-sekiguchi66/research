"""修士論文の模式図・データ図を作るスクリプト（日本語版・英語版で共通、図中は英語）

使い方:
    python thesis/scripts/make_figures.py [出力フォルダ]      既定は thesis/build/figures/

できる図（PNG 400 dpi。--svg を付けるとSVGも出す）:
    fig1_3  VC析出の二つの効果（模式図）
    fig2_1  加工熱処理の工程図
    fig2_2  引張試験片の形状と採取方向（寸法は SPECIMENS で変更する）
    fig2_4  格子定数–炭素濃度の検量線
    fig3_3  溶体化材の時効硬化曲線
    fig3_9  粗大粒時効材の加工硬化率
    fig4_1  焼鈍温度と組織の三領域（模式図）
    fig4_2  溶体化材の硬さとMsの時効時間変化
    fig4_3  時効による引張挙動の変化（模式図）
SPring-8の測定配置（図2.3）は著者の資料の図を使うので、ここでは作らない。

Word版の生成（build_docx.js）は、図ブロックの <!-- image: fig2_1 幅mm --> を見て、この出力を貼り込む。
"""
import csv
import math
import os
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Arc, FancyArrowPatch, Polygon, Rectangle

HERE = os.path.dirname(os.path.abspath(__file__))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
OUT = args[0] if args else os.path.join(HERE, "..", "build", "figures")
SVG = "--svg" in sys.argv
MM = 1 / 25.4

plt.rcParams.update({
    "font.family": ["Arial", "Liberation Sans", "DejaVu Sans"], "font.size": 8, "mathtext.fontset": "custom",
    "mathtext.rm": "Liberation Sans", "mathtext.it": "Liberation Sans:italic", "mathtext.bf": "Liberation Sans:bold",
    "axes.linewidth": 0.8, "xtick.direction": "in", "ytick.direction": "in", "xtick.top": True, "ytick.right": True,
    "xtick.major.width": 0.8, "ytick.major.width": 0.8, "legend.frameon": False, "svg.fonttype": "none",
    "axes.unicode_minus": True,
})
C1, C2, C3 = "#000000", "#C8102E", "#1F4E9F"


def save(fig, name):
    os.makedirs(OUT, exist_ok=True)
    fig.savefig(os.path.join(OUT, name + ".png"), dpi=400)
    if SVG:
        fig.savefig(os.path.join(OUT, name + ".svg"))
    plt.close(fig)
    print(name)


def canvas(w_mm, h_mm):
    """1データ単位 = 1 mm の描画面"""
    fig = plt.figure(figsize=(w_mm * MM, h_mm * MM))
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, w_mm)
    ax.set_ylim(0, h_mm)
    ax.axis("off")
    return fig, ax


def arrow(ax, p, q, style="-|>", lw=0.8, color="k", ms=6):
    ax.add_patch(FancyArrowPatch(p, q, arrowstyle=style, mutation_scale=ms, lw=lw, color=color, shrinkA=0, shrinkB=0))


# ------------------------------------------------------------------ 組織の小さな模式図
def grains(ax, cx, cy, r, dots=0, coarse_dots=0, seed=0, n=3):
    """六角形の結晶粒。dots は時効で析出する微細VC、coarse_dots は焼鈍時に残るVC"""
    rng = np.random.default_rng(seed)
    h = math.sqrt(3) * r
    cells = {3: [(-0.75 * r, 0), (0.75 * r, h / 2), (0.75 * r, -h / 2)],
             7: [(0, 0), (0, h), (0, -h), (1.5 * r, h / 2), (1.5 * r, -h / 2), (-1.5 * r, h / 2), (-1.5 * r, -h / 2)]}[n]
    for dx, dy in cells:
        pts = [(cx + dx + r * math.cos(math.radians(60 * k)), cy + dy + r * math.sin(math.radians(60 * k))) for k in range(6)]
        ax.add_patch(Polygon(pts, closed=True, fc="white", ec="k", lw=0.8))
        for cnt, size, col in ((coarse_dots, 2.0, "k"), (dots, 1.0, C2)):
            for _ in range(cnt):
                a, q = rng.uniform(0, 2 * math.pi), r * 0.72 * math.sqrt(rng.uniform(0, 1))
                ax.plot(cx + dx + q * math.cos(a), cy + dy + q * math.sin(a), "o", ms=size, color=col, mec="none")


# ------------------------------------------------------------------ 図1.3
def fig1_3():
    fig, ax = canvas(150, 62)
    ax.add_patch(Rectangle((4, 23), 32, 16, fc="0.93", ec="k", lw=0.9))
    ax.text(20, 31, "VC precipitation\nduring aging", ha="center", va="center", fontsize=8.5, weight="bold")
    rows = [
        (47, C2, "Chemical effect", ["Consumption of C\nin matrix", "$M_s$ rises\n(austenite destabilized)", "DIMT promoted"]),
        (15, C3, "Mechanical effect", ["Precipitation\nstrengthening of matrix", "Flow stress rises;\ninterface motion\nis impeded", "DIMT promoted\nor suppressed ?"]),
    ]
    for y, c, head, boxes in rows:
        arrow(ax, (36, 31), (45, y), color=c, lw=1.1, ms=8)
        ax.text(46, y + 10.2, head, color=c, weight="bold", fontsize=8.5, va="center")
        for i, t in enumerate(boxes):
            x = 46 + i * 35.5
            ax.add_patch(Rectangle((x, y - 6.5), 30, 13, fc="white", ec=c, lw=0.9))
            ax.text(x + 15, y, t, ha="center", va="center", fontsize=7.4)
            if i < 2:
                arrow(ax, (x + 30, y), (x + 35.5, y), color=c, lw=0.9)
    save(fig, "fig1_3")


# ------------------------------------------------------------------ 図2.1
T_RT, T_TOP = 25, 1300


def process(ax, y0, h, steps, title):
    """steps: ("hold", 温度のリスト, 幅, ラベル, 冷却ラベル, 上がり幅) / ("roll", 幅, ラベル) / ("base", 幅)"""
    def Y(t):
        return y0 + (t - T_RT) / (T_TOP - T_RT) * h
    x = 24
    ax.text(3, y0 + h + 2.5, title, fontsize=9, weight="bold", va="center")
    ax.text(x - 1, y0, "As-received", ha="right", va="center", fontsize=7.5)
    ends = []
    for s in steps:
        if s[0] == "base":
            ax.plot([x, x + s[1]], [y0, y0], "k-", lw=1.1)
            x += s[1]
        elif s[0] == "roll":
            n = 8
            xs = np.linspace(x, x + s[1], 2 * n + 1)
            ys = [y0 + (0 if i in (0, 2 * n) else (3.0 if i % 2 else -3.0)) for i in range(2 * n + 1)]
            ax.plot(xs, ys, "k-", lw=1.1)
            ax.text(x + s[1] / 2, y0 - 4.2, s[2], ha="center", va="top", fontsize=7.2, linespacing=1.15)
            x += s[1]
        else:
            _, temps, w, label, cool, ramp = s[:6]
            lift = s[6] if len(s) > 6 else 1.4
            top = max(temps)
            for t in sorted(temps):
                rx = x + ramp * (t - T_RT) / (top - T_RT)
                ax.plot([rx, x + ramp + w], [Y(t), Y(t)], "k-", lw=1.1)
                if len(temps) > 1:
                    ax.text(x + ramp + w + 1, Y(t), f"{t} °C", fontsize=6.4, va="center")
            ax.plot([x, x + ramp], [y0, Y(top)], "k-", lw=1.1)
            ax.plot([x + ramp + w] * 2, [Y(top), y0], "k-", lw=1.1)
            ax.text(x + ramp + w / 2, Y(top) + lift, label, ha="center", va="bottom", fontsize=7.2, linespacing=1.15)
            ax.text(x + ramp + w + 1, y0 + 4.5, cool, fontsize=7, va="center")
            x += ramp + w
            ends.append(x)
    return x, Y


def fig2_1():
    fig, ax = canvas(158, 134)
    solvus = 1210
    H = 27
    yb = (98, 53, 10)
    st = ("hold", [1250], 12, "Solution treatment\n1250 °C, 30 min, Ar", "W.Q.", 5)
    age = ("hold", [700], 21, "Aging (salt bath)\n700 °C, 100, 300, 600 min", "W.Q.", 3)
    process(ax, yb[0], H, [("base", 4), st, ("base", 42), ("hold", [500, 600, 700], 21, "Aging (salt bath)\n100, 300, 600 min", "W.Q.", 3), ("base", 7)], "(a) ST series")
    grains(ax, 143, yb[0] + 18, 6.2, dots=16, seed=3)
    ax.text(143, yb[0] + 3.2, "~400 µm\nfine VC", ha="center", va="center", fontsize=6.6, linespacing=1.1)
    process(ax, yb[1], H, [("base", 4), st, ("base", 8), ("roll", 17, "Cold rolling 80%\n(to ~2 mm)"), ("base", 3),
                           ("hold", [1250], 4, "Annealing\n1250 °C, 2 min", "W.Q.", 4), ("base", 10), age, ("base", 7)], "(b) CG series")
    grains(ax, 143, yb[1] + 18, 4.6, dots=11, seed=5)
    ax.text(143, yb[1] + 5.0, "~85 µm\nfine VC", ha="center", va="center", fontsize=6.6, linespacing=1.1)
    process(ax, yb[2], H, [("base", 4), st, ("base", 8), ("roll", 17, "Cold rolling 90%\n(to ~1 mm)"), ("base", 3),
                           ("hold", [900, 1000, 1100], 6, "Annealing\n10 min", "W.Q.", 3.5, 4.2), ("base", 14), age, ("base", 4)], "(c) FG series")
    grains(ax, 143, yb[2] + 18, 2.9, dots=4, coarse_dots=2, seed=8, n=7)
    ax.text(143, yb[2] + 5.0, "~1–6 µm\ncoarse and fine VC", ha="center", va="center", fontsize=6.6, linespacing=1.1)
    for y in yb:
        ys = y + (solvus - T_RT) / (T_TOP - T_RT) * H
        ax.plot([22, 117], [ys, ys], ls=(0, (4, 3)), color="0.45", lw=0.6, zorder=0)
        ax.text(117.5, ys, "VC solvus", fontsize=6.2, color="0.35", va="center")
    save(fig, "fig2_1")


# ------------------------------------------------------------------ 図2.2
# 記録のある寸法（平行部の長さ L・幅 W・厚さ t）だけを数字で示す。掴み部の幅 G・長さ GL と肩の半径 R は
# 記録がないため、形だけを描いて数字は入れない。図面で確認できたら show に加える（例 show=("L","W","t","G","GL","R")）。
SPECIMENS = [
    dict(tag="(a)", L=10.0, W=2.0, t=2.0, G=6.0, GL=6.0, R=2.0, show=("L", "W", "t")),
    dict(tag="(b)", L=7.5, W=1.0, t=1.0, G=6.0, GL=6.0, R=2.5, show=("L", "W", "t")),
]


def dim(ax, p, q, text, off, vertical=False, fs=8):
    """寸法線。p, q は測る2点、off は寸法線までの距離"""
    k = dict(color="k", lw=0.5)
    if vertical:
        x = p[0] + off
        for a in (p, q):
            ax.plot([a[0] + math.copysign(0.8, off), x + math.copysign(1.0, off)], [a[1]] * 2, **k)
        gap = abs(q[1] - p[1])
        if gap > 9:
            arrow(ax, (x, p[1]), (x, q[1]), "<|-|>", 0.5, ms=5)
        else:
            lo, hi = sorted((p[1], q[1]))
            arrow(ax, (x, lo - 4), (x, lo), "-|>", 0.5, ms=5)
            arrow(ax, (x, hi + 4), (x, hi), "-|>", 0.5, ms=5)
            ax.plot([x, x], [lo, hi], **k)
        ax.text(x + math.copysign(1.0, off), (p[1] + q[1]) / 2, text, ha="left" if off > 0 else "right", va="center", fontsize=fs)
    else:
        y = p[1] + off
        for a in (p, q):
            ax.plot([a[0]] * 2, [a[1] + math.copysign(0.8, off), y + math.copysign(1.0, off)], **k)
        arrow(ax, (p[0], y), (q[0], y), "<|-|>", 0.5, ms=5)
        ax.text((p[0] + q[0]) / 2, y + 0.7, text, ha="center", va="bottom", fontsize=fs)


def outline(s, k, cx, cy):
    """k 倍で描いた試験片の平面形の輪郭"""
    L, W, G, GL, R = (s[a] * k for a in ("L", "W", "G", "GL", "R"))
    h = (G - W) / 2
    R = max(R, h)
    dx = math.sqrt(R ** 2 - (R - h) ** 2)
    q = []
    a_end = math.acos((R - h) / R)
    for a in np.linspace(0, a_end, 24):
        q.append((L / 2 + R * math.sin(a), W / 2 + R * (1 - math.cos(a))))
    q += [(L / 2 + dx + GL, G / 2)]
    up = [(-x, y) for x, y in reversed(q)] + q
    pts = up + [(x, -y) for x, y in reversed(up)]
    return [(cx + x, cy + y) for x, y in pts], L / 2 + dx + GL


def fig2_2():
    fig, ax = canvas(158, 98)
    k = 3.0
    cy = [79, 29]
    for s, y in zip(SPECIMENS, cy):
        cx = 47
        pts, half = outline(s, k, cx, y)
        ax.text(2, y + s["G"] * k / 2 + 6, s["tag"], fontsize=10, weight="bold", va="center")
        ax.add_patch(Polygon(pts, closed=True, fc="0.94", ec="k", lw=1.1))
        ax.plot([cx - half - 3, cx + half + 3], [y, y], color="0.3", lw=0.5, ls=(0, (8, 2, 1.5, 2)))
        ax.plot([cx, cx], [y - s["G"] * k / 2 - 1, y + s["G"] * k / 2 - 3], color="0.3", lw=0.5, ls=(0, (8, 2, 1.5, 2)))
        L, W, t = s["L"] * k, s["W"] * k, s["t"] * k
        if "L" in s["show"]:
            dim(ax, (cx - L / 2, y + W / 2), (cx + L / 2, y + W / 2), f"{s['L']:g}", 7.5)
        if "W" in s["show"]:
            dim(ax, (cx + L * 0.28, y - W / 2), (cx + L * 0.28, y + W / 2), f"{s['W']:g}", 0.01, vertical=True)
        if "G" in s["show"]:
            dim(ax, (cx + half, y - s["G"] * k / 2), (cx + half, y + s["G"] * k / 2), f"{s['G']:g}", 5, vertical=True)
        ys = y - s["G"] * k / 2 - 6 - t / 2          # 側面図
        ax.add_patch(Rectangle((cx - half, ys - t / 2), 2 * half, t, fc="0.94", ec="k", lw=1.1))
        for x in (cx - L / 2, cx + L / 2):
            ax.plot([x, x], [ys - t / 2, ys + t / 2], "k-", lw=0.5)
        ax.plot([cx - half - 3, cx + half + 3], [ys, ys], color="0.3", lw=0.5, ls=(0, (8, 2, 1.5, 2)))
        dim(ax, (cx + half, ys - t / 2), (cx + half, ys + t / 2), f"{s['t']:g}", 5, vertical=True)
    ax.text(94, 2.5, "(Unit: mm)", fontsize=8, ha="right")
    ax.plot([100, 100], [3, 95], color="0.75", lw=0.6)

    # (c) 採取方向と観察面。斜投影：RD→右、TD→奥（右上）、ND→上
    ox, oy = 105.5, 50
    u, v, w = np.array([1, 0]), np.array([0.42, 0.34]), np.array([0, 1])

    def P(a, b, c):
        return tuple(np.array([ox, oy]) + a * u + b * v + c * w)
    A, B, C = 38.0, 25.0, 5.0
    ax.text(102, 94, "(c)", fontsize=10, weight="bold", va="center")
    for face, col in (([(0, 0, 0), (A, 0, 0), (A, 0, C), (0, 0, C)], "0.86"), ([(A, 0, 0), (A, B, 0), (A, B, C), (A, 0, C)], "0.76"),
                      ([(0, 0, C), (A, 0, C), (A, B, C), (0, B, C)], "0.97")):
        ax.add_patch(Polygon([P(*q) for q in face], closed=True, fc=col, ec="k", lw=0.9))
    s = SPECIMENS[0]
    for bc in (7.0, 18.0):
        pts, _ = outline(s, 1.18, 0, 0)
        ax.add_patch(Polygon([P(A / 2 + x, bc + y, C) for x, y in pts], closed=True, fc="white", ec=C3, lw=0.9))
    ax.text(ox + A / 2 + 4, oy + B * 0.34 + C + 4, "Annealed (aged) plate", fontsize=7.2, ha="center")
    o = P(0, 0, 0)
    base = (108, 74)
    for d, n, off in ((np.array([9, 0]), "RD", (1.2, 0)), (np.array([0, 9]), "ND", (0, 1.8)), (v * 13, "TD", (1.5, 1.2))):
        q = (base[0] + d[0], base[1] + d[1])
        arrow(ax, base, q, lw=0.9)
        ax.text(q[0] + off[0], q[1] + off[1], n, fontsize=7.5, ha="left" if n != "ND" else "center", va="center")

    # 引張後の観察面（平行部の板厚中央）
    gx, gy = 109, 17
    gl, gw, gt = 34.0, 11.0, 9.0

    def Q(a, b, c):
        return tuple(np.array([gx, gy]) + a * u + b * v * 1.3 + c * w)
    for face, col in (([(0, 0, 0), (gl, 0, 0), (gl, 0, gt), (0, 0, gt)], "0.88"), ([(gl, 0, 0), (gl, gw, 0), (gl, gw, gt), (gl, 0, gt)], "0.78"),
                      ([(0, 0, gt), (gl, 0, gt), (gl, gw, gt), (0, gw, gt)], "0.97")):
        ax.add_patch(Polygon([Q(*q) for q in face], closed=True, fc=col, ec="k", lw=0.9))
    mid = [Q(0, 0, gt / 2), Q(gl, 0, gt / 2), Q(gl, gw, gt / 2)]
    ax.plot(*zip(*mid), color=C2, lw=1.0, ls=(0, (4, 2)))
    arrow(ax, (gx - 1, gy + gt / 2), (gx - 6, gy + gt / 2), lw=1.4, ms=9)
    arrow(ax, Q(gl + 1, gw / 2, gt / 2), tuple(np.array(Q(gl + 1, gw / 2, gt / 2)) + (6, 0)), lw=1.4, ms=9)
    ax.text(gx + gl / 2 + 3, gy + gt + 7.4, "Gauge part after tensile test", fontsize=7.2, ha="center")
    ax.annotate("EBSD plane: ND plane\nat mid-thickness", xy=Q(gl * 0.45, 0, gt / 2), xytext=(gx + 16, gy - 9), fontsize=7.2, color=C2,
                ha="center", va="center", arrowprops=dict(arrowstyle="-", color=C2, lw=0.6))
    ax.text(gx - 2, gy + gt / 2 + 3.2, "RD", fontsize=7, ha="right")
    save(fig, "fig2_2")


# ------------------------------------------------------------------ 図2.4
def fig2_4():
    c = np.array([0.3, 0.5, 0.6, 1.0])
    a = np.array([3.588, 3.599, 3.596, 3.6117])
    fig, ax = plt.subplots(figsize=(88 * MM, 68 * MM))
    x = np.linspace(0.2, 1.1, 2)
    ax.plot(x, 3.5793 + 0.0322 * x, "-", color=C1, lw=1.1, label="$a$ = 3.5793 + 0.0322[C]")
    ax.plot(x, 3.5733 + 0.033 * x, "--", color="0.45", lw=0.9, label="Dyson–Holmes equation")
    ax.plot(c, a, "s", ms=5, mfc="white", mec=C1, mew=1.1, label="V-free Fe-24Ni-$x$C")
    ax.axhline(3.5926, color=C2, lw=0.8, ls=":")
    ax.axhline(3.5882, color=C3, lw=0.8, ls=":")
    ax.text(1.09, 3.5929, "FG1100-0", color=C2, ha="right", va="bottom", fontsize=7)
    ax.text(1.09, 3.5879, "FG1100-A600", color=C3, ha="right", va="top", fontsize=7)
    ax.set(xlim=(0.2, 1.1), ylim=(3.575, 3.620), xlabel="Carbon content (mass%)", ylabel="Lattice parameter of austenite, $a$ (Å)")
    ax.legend(loc="upper left", fontsize=7, handlelength=2.0)
    fig.tight_layout(pad=0.4)
    save(fig, "fig2_4")


# ------------------------------------------------------------------ 図3.3, 4.2（溶体化材、HV1 と DSC）
HV0 = (159.7, 3.9)
HV = {500: [(100, 167.4, 4.9), (300, 171.7, 6.7)], 600: [(100, 213.6, 9.8), (300, 252.5, 18.8), (600, 271.4, 15.3)],
      700: [(100, 278.2, 22.0), (300, 330.3, 4.8), (600, 312.4, 9.6)]}
MS = [(0, -62), (100, -45), (300, -26), (600, -22)]


def broken_log_x(ax):
    ax.set_xscale("log")
    ax.set_xlim(0.7, 1500)
    ax.set_xticks([1, 10, 100, 1000])
    ax.set_xticklabels(["0 (as-ST)", "10", "100", "1000"])


def fig3_3():
    fig, ax = plt.subplots(figsize=(88 * MM, 68 * MM))
    for t, c, m in ((700, C2, "o"), (600, C3, "s"), (500, C1, "^")):
        d = np.array([(1, *HV0)] + HV[t])
        ax.errorbar(d[:, 0], d[:, 1], d[:, 2], fmt=m + "-", color=c, ms=4.5, lw=1.0, capsize=2.5, elinewidth=0.8, mfc="white", mew=1.1, label=f"{t} °C")
    broken_log_x(ax)
    ax.set(ylim=(120, 380), xlabel="Aging time (min)", ylabel="Vickers hardness (HV1)")
    ax.legend(loc="upper left", fontsize=7.5)
    fig.tight_layout(pad=0.4)
    save(fig, "fig3_3")


def fig4_2():
    fig, (a, b) = plt.subplots(2, 1, figsize=(88 * MM, 98 * MM), sharex=True, gridspec_kw=dict(hspace=0.07))
    d = np.array([(0, *HV0)] + HV[700])
    a.errorbar(d[:, 0], d[:, 1], d[:, 2], fmt="o-", color=C3, ms=4.5, lw=1.0, capsize=2.5, elinewidth=0.8, mfc="white", mew=1.1)
    a.set(ylabel="Vickers hardness (HV1)", ylim=(120, 380))
    m = np.array(MS)
    b.plot(m[:, 0], m[:, 1], "o-", color=C2, ms=4.5, lw=1.0, mfc="white", mew=1.1)
    b.axhline(-25, color="0.4", lw=0.8, ls="--")
    b.text(20, -23.5, "V-free Fe-24Ni-0.3C (Mao et al.)", fontsize=6.8, color="0.3", va="bottom", ha="left")
    b.set(ylabel="$M_s$ (°C)", ylim=(-75, -5), xlabel="Aging time at 700 °C (min)", xlim=(-25, 650))
    for ax, t in ((a, "(a)"), (b, "(b)")):
        ax.text(0.97, 0.07, t, transform=ax.transAxes, fontsize=9, weight="bold", ha="right")
    fig.align_ylabels()
    fig.subplots_adjust(left=0.17, right=0.98, top=0.985, bottom=0.11)
    save(fig, "fig4_2")


# ------------------------------------------------------------------ 図3.9（実測の応力–ひずみから計算、thesis/data/）
def fig3_9():
    d = {}
    with open(os.path.join(HERE, "..", "data", "cg_aged_work_hardening.csv"), encoding="utf-8") as f:
        for r in csv.DictReader(f):
            d.setdefault(r["specimen"], []).append([float(r[k]) for k in ("true_strain", "true_stress_MPa", "theta_MPa")])
    fig, ax = plt.subplots(figsize=(88 * MM, 72 * MM))
    for n, c in (("A300", C3), ("A600", C2)):
        v = np.array(d[n])
        ax.plot(v[:, 0], v[:, 2], "-", color=c, lw=1.2, label=f"CG-{n}, " + r"d$\sigma$/d$\varepsilon$")
        ax.plot(v[:, 0], v[:, 1], "--", color=c, lw=1.0, label=f"CG-{n}, " + r"$\sigma$")
    ax.annotate("Minimum\n($\\sigma$ ≈ 920–940 MPa)", xy=(0.10, 1780), xytext=(0.115, 3050), fontsize=7, ha="center", arrowprops=dict(arrowstyle="-|>", lw=0.7, fc="k"))
    ax.set(xlim=(0, 0.4), ylim=(0, 5000), xlabel=r"True strain, $\varepsilon$", ylabel="True stress, work-hardening rate (MPa)")
    ax.legend(loc="upper left", fontsize=7, ncol=2, handlelength=2.0, columnspacing=1.0)
    fig.tight_layout(pad=0.4)
    save(fig, "fig3_9")


# ------------------------------------------------------------------ 図4.1
def fig4_1():
    fig, ax = plt.subplots(figsize=(100 * MM, 74 * MM))
    ax.set_yscale("log")
    ax.set(xlim=(880, 1300), ylim=(0.6, 400), xlabel="Annealing temperature (°C)", ylabel="Grain size (µm)")
    ax.axvspan(1210, 1270, color="0.88", lw=0)
    ax.text(1240, 0.72, "Local VC solvus", ha="center", fontsize=6.6, color="0.25")
    ax.axvline(1112, color="0.5", lw=0.7, ls="--")
    ax.axvline(1235, color="0.5", lw=0.7, ls="--")
    ax.plot([900, 1000, 1100], [1.1, 1.4, 6.0], "o-", color=C1, ms=4.5, mfc="white", mew=1.1, lw=1.0)
    for x in (1125, 1150, 1200, 1230):
        ax.plot([x, x], [2, 5], "-", color=C3, lw=3, solid_capstyle="butt")
        ax.plot([x, x], [30, 200], "-", color=C2, lw=3, solid_capstyle="butt")
    ax.plot([1250] * 3, [70, 85, 160], "o", color=C1, ms=4.5, mfc="white", mew=1.1)
    ax.text(1172, 9.5, "Bimodal\n(fine bands +\ncoarse grains)", ha="center", va="center", fontsize=6.8)
    ax.add_patch(Rectangle((1240, 1.2), 55, 18, fc="none", ec="0.35", hatch="////", lw=0.8))
    ax.text(1267.5, 4.6, "Target\n(not obtained)", ha="center", va="center", fontsize=6.4, bbox=dict(fc="white", ec="none", pad=0.6))
    for x, t in ((995, "I"), (1172, "II"), (1268, "III")):
        ax.text(x, 290, t, ha="center", va="center", fontsize=10, weight="bold")
    ax.text(980, 40, "Two-phase region\n($\\gamma$ + VC), pinned", ha="center", fontsize=6.8)
    fig.tight_layout(pad=0.4)
    save(fig, "fig4_1")


# ------------------------------------------------------------------ 図4.3（模式図。曲線は概形で、測定値ではない）
def fig4_3():
    fig, axs = plt.subplots(1, 2, figsize=(140 * MM, 66 * MM), sharey=True, gridspec_kw=dict(wspace=0.06))
    x = np.linspace(0.004, 0.40, 400)
    for ax in axs:
        ax.axhspan(880, 990, color="0.86", lw=0)
        ax.set(xlim=(0, 0.40), ylim=(0, 4200), xlabel="True strain")
        ax.set_xticks([])
        ax.set_yticks([])
    # (a) 時効前: σ = 240 + 900(1 - exp(-6 ε))、θ はその微分
    s0, t0 = 240 + 800 * (1 - np.exp(-6.0 * x)), 4800 * np.exp(-6.0 * x)
    k = np.argmin(np.abs(t0 - s0))
    a = axs[0]
    a.plot(x[:k + 1], t0[:k + 1], "-", color=C1, lw=1.4)
    a.plot(x[:k + 1], s0[:k + 1], "--", color=C1, lw=1.2)
    a.plot(x[k], s0[k], "x", color=C2, ms=8, mew=1.8)
    a.annotate("Plastic instability\n(d$\\sigma$/d$\\varepsilon$ = $\\sigma$)", xy=(x[k], s0[k] + 40), xytext=(0.29, 2150), ha="center", fontsize=7.5,
               arrowprops=dict(arrowstyle="-|>", lw=0.7, fc="k"))
    # (b) 時効後
    b = axs[1]
    t1 = 1750 + 3200 * np.exp(-x / 0.022) + 2100 / (1 + np.exp(-(x - 0.19) / 0.035)) - 30
    s1 = 700 + np.concatenate([[0], np.cumsum((t1[1:] + t1[:-1]) / 2 * np.diff(x))])
    m = x <= 0.36
    b.plot(x[m], np.where(t1[m] < 4150, t1[m], np.nan), "-", color=C1, lw=1.4)
    b.plot(x[m], s1[m], "--", color=C1, lw=1.2)
    i = np.argmin(np.where(x < 0.2, t1, 9e9))
    b.annotate("DIMT hardening starts\nat small strain", xy=(x[i], t1[i] + 50), xytext=(0.12, 2900), ha="center", fontsize=7.5,
               arrowprops=dict(arrowstyle="-|>", lw=0.7, fc="k"))
    b.plot(x[m][-1], s1[m][-1], "x", color=C2, ms=8, mew=1.8)
    b.text(0.358, s1[m][-1] + 230, "Fracture", fontsize=7.5, ha="center")
    for ax, t in ((a, "(a) As-annealed"), (b, "(b) Aged")):
        ax.text(0.97, 0.94, t, transform=ax.transAxes, fontsize=9, weight="bold", va="center", ha="right")
    a.text(0.075, 3300, "d$\\sigma$/d$\\varepsilon$", fontsize=8)
    a.text(0.02, 560, "$\\sigma$", fontsize=9)
    b.text(0.30, 3350, "d$\\sigma$/d$\\varepsilon$", fontsize=8)
    b.text(0.24, 1450, "$\\sigma$", fontsize=9)
    a.text(0.395, 360, "Stress range where\nDIMT hardening appears", fontsize=7, ha="right", va="center", color="0.3")
    a.set_ylabel("True stress, work-hardening rate")
    fig.subplots_adjust(left=0.055, right=0.99, top=0.985, bottom=0.085)
    save(fig, "fig4_3")


if __name__ == "__main__":
    for f in (fig1_3, fig2_1, fig2_2, fig2_4, fig3_3, fig3_9, fig4_1, fig4_2, fig4_3):
        f()
