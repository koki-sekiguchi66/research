"""修論 仮完成版（thesis/）の【予測】値を一貫して計算するスクリプト

使い方:
    python thesis/scripts/predict_values.py

実験値が出たら、下の INPUT ブロック（実測値・仮定）を書き換えて再実行し、
出力表で thesis/ja・thesis/en・thesis/predictions_ledger.md の【予測】値を置き換える。

根拠区分（thesis/README.md と同じ）:
    MEAS = 本研究の実測値, LIT = 文献値, CALC = 計算・推定, PRED = 仮定に基づく予測（引用不可）
"""
import math

# ---------------------------------------------------------------- INPUT
C0, V0 = 0.490, 0.731              # mass%, MEAS（ミルシート）
M_C, M_V = 12.011, 50.9415         # g/mol
X_STOICH = 1.0                     # VC_x の x（C/V 原子比）。不定比なら 0.88 などに変える
RHO_VC, RHO_G = 5.77, 8.08         # g/cm3（docs/01 §2.2）

# 格子定数–組成（docs/09 §2.2）: V無し Fe-24Ni-xC 4点検量線の傾き（MEAS）と Dyson–Holmes の V 係数（LIT）
K_C, K_V = 0.0322, 0.0018          # Å/mass%

# Ms–C の研究室校正（V無し Fe-24Ni-C, DSC）:
#   Mao et al. JMRT 17 (2022): 0.3C, 約40 µm, Ms ≈ -25 ℃（LIT, 冷却 1 ℃/min）
#   仲谷（研究室）: 0.6C, 13 µm, Ms = -88 ℃（MEAS, 研究室データ）
MS_REF = [(0.30, -25.0), (0.60, -88.0)]
DMS_GS_FINE = -15.0                # PRED: 粒径 ~6 µm の Ms 低下（Umemoto & Owen の傾向からの仮定, ±10 ℃）
BETA_MECH = 0.0                    # MEAS: ST系列のDSCで力学的な Ms 低下は見えない（2026-12-16, 各n=1）。旧仮定は 0.04 K/MPa
MS_ST = {0: -62.0, 100: -45.0, 300: -26.0, 600: -22.0}   # MEAS（溶体化材 700℃時効, 10 ℃/min, 各n=1, 暫定）
DMS_CG_ST = -3.0                   # PRED: CG（85 µm）と ST（約400 µm）の粒径差による Ms の差

# 強化量（docs/01 §4）
G_MPA, B_NM = 73000.0, 0.254       # 剪断弾性率, バーガースベクトル
K_SS_C = 354.0                     # MPa/mass%C, Pickering 系の固溶強化係数（CALC, 要原典確認）

# 粗大粒（CG）系列：80%CR→1250℃×2 min（d ≈ 85 µm）→ 700℃時効
YS_CG = {0: 240.0, 100: 550.0, 300: 700.0, 600: 675.0}  # MPa, MEAS（2026-12-09・17, 各n=1, ストローク基準, 暫定）
TAU_MIN, N_JMAK = 130.0, 1.0       # CALC: 析出率 X = 1-exp(-(t/τ)^n)。ST系列の ΔMs（300 minで約9割）に合わせた
D_CG_NM = {300: 5.0, 600: 6.3}     # PRED: TEM平均径の想定（実測YSのOrowan逆算 4〜5 nm、300→600 min はLSW則で×1.26）
K_SS_V = 18.5                      # MPa/mass%V（同上）

# 微細粒（FG）1100℃系列
C_FG0, C_FGA = 0.42, 0.31          # mass%, MEAS（SPring-8 格子定数＋検量線＋物質収支）
DYS_FG = 380.0 - 340.0             # MPa, MEAS
D_FG_NEW_NM = 35.0                 # PRED: 時効で新たに析出した微細VCの平均径（BSEで<60 nmが増加）

# ---------------------------------------------------------------- MODEL
C_PER_V = M_C / M_V * X_STOICH      # VC が取り込む C / V（質量比）


def vc_mass(x_ppt):
    """全 V のうち x_ppt が析出したときの VC 質量 [g / 100 g 合金]"""
    return x_ppt * V0 * (1.0 + C_PER_V)


def matrix_c(x_ppt):
    """母相 C [mass%]。VC の質量だけ母相が減ることを考慮した厳密式"""
    return (C0 - x_ppt * V0 * C_PER_V) / (100.0 - vc_mass(x_ppt)) * 100.0


def matrix_v(x_ppt):
    return (V0 * (1.0 - x_ppt)) / (100.0 - vc_mass(x_ppt)) * 100.0


def f_vc_vol(x_ppt):
    w = vc_mass(x_ppt)
    v_vc, v_g = w / RHO_VC, (100.0 - w) / RHO_G
    return v_vc / (v_vc + v_g) * 100.0          # vol%


def ms_chem(c):
    (c1, m1), (c2, m2) = MS_REF
    return m1 + (m2 - m1) / (c2 - c1) * (c - c1)


def orowan(f_vol_pct, d_nm):
    """Gladman 型 Ashby–Orowan 式 [MPa]"""
    f = f_vol_pct / 100.0
    return 0.538 * G_MPA * B_NM * math.sqrt(f) / d_nm * math.log(d_nm / (2.0 * B_NM))


def orowan_diameter(f_vol_pct, sigma):
    """Orowan強化量 sigma [MPa] に対応する平均径 [nm]（二分法、3〜100 nm の減少側の枝）"""
    lo, hi = 2.0, 100.0
    for _ in range(60):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if orowan(f_vol_pct, mid) > sigma else (lo, mid)
    return lo


def x_jmak(t_min):
    return 1.0 - math.exp(-((t_min / TAU_MIN) ** N_JMAK))


def main():
    print(f"VC 理論最大体積分率: {f_vc_vol(1.0):.2f} vol%   全量析出時の母相C: {matrix_c(1.0):.3f} mass%")
    print(f"Ms 校正式: Ms = {MS_REF[0][1]:.0f} + {(MS_REF[1][1]-MS_REF[0][1])/(MS_REF[1][0]-MS_REF[0][0]):.0f}(C - {MS_REF[0][0]:.2f}) [℃]")

    print("\n--- 粗大粒 CG 系列（700℃時効, YS は MEAS, ほかは CALC/PRED）---")
    print("cond      X     C_m    V_m    f_VC   Δa[Å]    YS   Δσ_ppt  D_Orowan[nm]  D_TEM想定  Orowan(D_TEM)  N[1/m3]  Ms_pred")
    c_ref, v_ref = matrix_c(0.0), matrix_v(0.0)
    for t in (0, 100, 300, 600, 1200):
        x = 0.0 if t == 0 else x_jmak(t)
        c, v, f = matrix_c(x), matrix_v(x), f_vc_vol(x)
        da = K_C * (c - c_ref) + K_V * (v - v_ref)
        line = f"CG-A{t:<5d}{x:4.2f}  {c:5.3f}  {v:5.3f}  {f:4.2f}  {da:+.4f}"
        if t in YS_CG:
            s_ppt = YS_CG[t] - YS_CG[0] + K_SS_C * (c_ref - c) + K_SS_V * (v_ref - v)
            line += f"  {YS_CG[t]:4.0f}  {s_ppt:5.0f}"
            line += f"   {orowan_diameter(f, s_ppt):5.1f}" if t else "       -"
        if t in D_CG_NM:
            d = D_CG_NM[t]
            n_v = 6 * f / 100 / (math.pi * (d * 1e-9) ** 3)
            line += f"        {d:4.1f}       {orowan(f, d):5.0f}        {n_v:.1e}"
        if t in MS_ST:
            line += f"   Ms {MS_ST[t] + DMS_CG_ST:5.0f}"
        print(line)
    print("ST系列の見かけの傾き: "
          f"{(MS_ST[600] - MS_ST[0]) / (matrix_c(x_jmak(600)) - c_ref):.0f} K/mass%C（母相Cは τ の仮定による）、"
          f"全量析出とした下限 {(MS_ST[600] - MS_ST[0]) / (matrix_c(1.0) - c_ref):.0f} K/mass%C")

    print("\n--- 微細粒 FG 1100℃系列（C は MEAS, Ms と Δσ は CALC/PRED）---")
    dc = C_FG0 - C_FGA
    s_ss = -K_SS_C * dc
    s_ppt_obs = DYS_FG - s_ss
    # 時効で新たに析出した VC の体積分率（ΔC を全量析出時の C 消費量で規格化して換算）
    f_new = f_vc_vol(1.0) * dc / (V0 * C_PER_V)
    print(f"ΔC = {dc:.2f} mass% → Δσ_ss = {s_ss:.0f} MPa, 実測ΔYS = {DYS_FG:.0f} → 析出強化の見積り Δσ_ppt ≈ {s_ppt_obs:.0f} MPa")
    print(f"新規VC体積分率 ≈ {f_new:.2f} vol%; Orowan(d={D_FG_NEW_NM:.0f} nm) = {orowan(f_new, D_FG_NEW_NM):.0f} MPa, d=10 nm なら {orowan(f_new, 10):.0f} MPa")
    for name, c, dm_mech in (("FG-0", C_FG0, 0.0), ("FG-A600", C_FGA, -BETA_MECH * s_ppt_obs)):
        msc = ms_chem(c)
        print(f"{name:8s} C={c:.2f}  Ms_chem={msc:6.1f}  粒径補正={DMS_GS_FINE:+.0f}  力学={dm_mech:+.1f}  Ms_pred={msc + DMS_GS_FINE + dm_mech:6.1f}")


if __name__ == "__main__":
    main()
