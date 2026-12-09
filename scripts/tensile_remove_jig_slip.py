"""引張試験CSV（島津Trapezium出力）から、ジグの滑りで荷重が一定になっている初期区間を除き、
ストローク換算の公称ひずみと公称応力の2列CSVを作る。
滑り区間の除去: 弾性直線部（荷重300〜1500 N）にストローク–荷重の直線を当てはめ、
荷重0となるストロークを原点として差し引き、それより前の点を捨てて (0, 0) を先頭に置く。"""
import argparse, csv
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--L0", type=float, default=7.5, help="標点距離 mm（既定7.5。試験片形状に合わせて指定）")
ap.add_argument("--thickness", type=float, help="板厚 mm（省略時はCSVの値）")
ap.add_argument("--width", type=float, help="幅 mm（省略時はCSVの値）")
args = ap.parse_args()
SRC, OUT, L0 = args.src, args.out, args.L0
FIT_LO, FIT_HI = 300.0, 1500.0  # 弾性直線部の荷重範囲 N

rows = list(csv.reader(open(SRC, encoding="ascii")))
size = next(r for r in rows if r and r[0] == "1 _ 1" and len(r) >= 4)
t = args.thickness or float(size[1])
w = args.width or float(size[2])
A = t * w
k = next(i for i, r in enumerate(rows) if r and r[0] == "sec")
d = np.array([[float(r[1]), float(r[2])] for r in rows[k + 1:] if len(r) >= 3 and r[0]])
F, s = d[:, 0], d[:, 1]

imax = int(np.argmax(F))
brk = imax + int(np.argmax(F[imax:] < 0.5 * F[imax]))   # 破断後に荷重が急落した最初の点
F, s = F[:brk], s[:brk]

rise = int(np.argmax(F > FIT_LO))                 # 弾性立ち上がりの開始付近
m = (F >= FIT_LO) & (F <= FIT_HI) & (np.arange(len(F)) <= imax)
slope, icpt = np.polyfit(F[m], s[m], 1)            # s = slope*F + icpt
s0 = icpt                                          # 荷重0に外挿したストローク
start = int(np.argmax((s - s0 > 0) & (np.arange(len(F)) >= rise - 40) & (F > 0.6 * FIT_LO)))
strain = np.concatenate([[0.0], (s[start:] - s0) / L0])
stress = np.concatenate([[0.0], F[start:] / A])

with open(OUT, "w", newline="", encoding="utf-8") as f:
    wr = csv.writer(f)
    wr.writerow(["Nominal strain (stroke)", "Nominal stress"])
    wr.writerow(["-", "MPa"])
    for e, sg in zip(strain, stress):
        wr.writerow([f"{e:.6f}", f"{sg:.3f}"])

print(f"A = {A:.4f} mm2, s0 = {s0:.4f} mm, 除外した点 {start} 点, 出力 {len(strain)} 点")
print(f"見かけの弾性率（ストローク基準） = {L0/slope/A/1000:.1f} GPa")
print(f"YS(0.2%オフセット参考)は後で計算。UTS = {F.max()/A:.1f} MPa, 破断時ひずみ = {strain[-1]:.4f}")
