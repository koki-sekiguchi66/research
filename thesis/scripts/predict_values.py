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
BETA_MECH = 0.04                   # PRED: 力学的安定化の係数 ΔMs_mech = -BETA × Δσ_ppt [K/MPa]

# 強化量（docs/01 §4）
G_MPA, B_NM = 73000.0, 0.254       # 剪断弾性率, バーガースベクトル
K_SS_C = 354.0                     # MPa/mass%C, Pickering 系の固溶強化係数（CALC, 要原典確認）
D_TRANSITION_NM = 9.0              # PRED: 剪断→Orowan 遷移径（ピーク時効の粒径と仮定）

# 粗大粒（CG）系列：80%CR→1250℃×2 min（d ≈ 85 µm）→ 700℃時効
YS_CG0 = 235.0                     # MPa, MEAS（230–240）
TAU_MIN, N_JMAK = 220.0, 1.0       # PRED: 析出率 X = 1-exp(-(t/τ)^n)。ピーク(300 min)で X≈0.75 と仮定
D_CG_NM = {100: 6.0, 300: 9.0, 600: 14.0, 1200: 20.0}   # PRED: TEM平均径の想定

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


def x_jmak(t_min):
    return 1.0 - math.exp(-((t_min / TAU_MIN) ** N_JMAK))


def main():
    print(f"VC 理論最大体積分率: {f_vc_vol(1.0):.2f} vol%   全量析出時の母相C: {matrix_c(1.0):.3f} mass%")
    print(f"Ms 校正式: Ms = {MS_REF[0][1]:.0f} + {(MS_REF[1][1]-MS_REF[0][1])/(MS_REF[1][0]-MS_REF[0][0]):.0f}(C - {MS_REF[0][0]:.2f}) [℃]")

    # 遷移径での Orowan 値（剪断域はこれを基準に √(f d) でスケール）
    x_peak = x_jmak(300)
    s_trans = orowan(f_vc_vol(x_peak), D_TRANSITION_NM)

    print("\n--- 粗大粒 CG 系列（700℃時効, PRED）---")
    hdr = "cond   t[min]  X     C_m    V_m    f_VC   Δa[Å]    D[nm] Δσ_ppt Δσ_ss  YS    Ms_chem ΔMs_mech Ms_pred"
    print(hdr)
    c_ref, v_ref = matrix_c(0.0), matrix_v(0.0)
    rows = [("CG-0", 0)] + [(f"CG-A{t}", t) for t in (100, 300, 600, 1200)]
    for name, t in rows:
        x = 0.0 if t == 0 else x_jmak(t)
        c, v, f = matrix_c(x), matrix_v(x), f_vc_vol(x)
        da = K_C * (c - c_ref) + K_V * (v - v_ref)
        if t == 0:
            d, s_ppt = float("nan"), 0.0
        else:
            d = D_CG_NM[t]
            s_ppt = orowan(f, d) if d >= D_TRANSITION_NM else s_trans * math.sqrt(f * d / (f_vc_vol(x_peak) * D_TRANSITION_NM))
        s_ss = -K_SS_C * (c_ref - c)
        ys = YS_CG0 + s_ppt + s_ss
        msc = ms_chem(c)
        dmm = -BETA_MECH * s_ppt
        print(f"{name:7s}{t:5d}  {x:4.2f}  {c:5.3f}  {v:5.3f}  {f:4.2f}  {da:+.4f}  {d:5.1f} {s_ppt:6.0f} {s_ss:6.0f} {ys:5.0f}  {msc:6.1f}  {dmm:6.1f}  {msc+dmm:6.1f}")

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
