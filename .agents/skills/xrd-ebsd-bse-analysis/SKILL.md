---
name: xrd-ebsd-bse-analysis
description: >-
  Guide or execute SPring-8 BL13XU synchrotron transmission XRD analysis
  (lattice parameter LSQ, 3-step matrix carbon estimation, static 4-peak VC
  identification, Cromer-Mann R-value martensite fraction, homologous ratio
  diagnostics, XRD AutoFit Studio), TSL OIM EBSD grain size/GOS/phase mapping,
  and SEM-BSE ImageJ/Krita/Python precipitate quantification.
---

# Synchrotron XRD, EBSD (OIM), and SEM-BSE Quantification Skill (`xrd-ebsd-bse-analysis`)

SPring-8放射光透過XRD・実験室XRD・EBSD（TSL OIM Analysis）・SEM-BSE/EDX/TEMの組織・相定量解析を行う際の標準スキルである。

## 手順

1. **対象手法の正準ドキュメントを最初に読み込む**:
   - **SPring-8 / 実験室XRD / 母相C推定 / `XRD AutoFit Studio`**: [docs/09_spring8_xrd_and_autofit.md](../../../docs/09_spring8_xrd_and_autofit.md)（実験室XRD前処理の10–20 µm室温電解研磨除去は [docs/05_sample_prep_polishing_and_cutting.md](../../../docs/05_sample_prep_polishing_and_cutting.md) §1）
   - **EBSD / TSL OIM Analysis**: [docs/07_ebsd_oim_protocol.md](../../../docs/07_ebsd_oim_protocol.md)
   - **SEM-BSE / ImageJ / Krita / Python / EDX / TEM**: [docs/06_microstructure_bse_edx_tem.md](../../../docs/06_microstructure_bse_edx_tem.md)
2. **厳守すべき解析ルール**:
   - **XRD R値計算**: 必ず **Å単位系** と International Tables 9係数 **Cromer–Mann散乱因子**（[scripts/spring8_r_calculator.py](../../../scripts/spring8_r_calculator.py)）を用い、簡易式 `26·exp(−3.5s²)` を使わない。相分率 $f_{\alpha'}$ 報告時はピーク選択規約・未検出ピークの分母扱いを明記し、同族反射比 `(I/R)_γ111/(I/R)_γ222` で装置角度応答を確認する。
   - **集合組織の扱い**: 単一方位角の MYTHEN データでは反射ごとの $I/R$ が大きく食い違うので、採用値は方位求積重みの規約 C（[scripts/spring8_texture_weighted_fraction.py](../../../scripts/spring8_texture_weighted_fraction.py)）とし、等重み・研究室規約（α'200=0）を併記、反射1本除外の幅も示す。0固定区間の境界で $f$ が不連続に跳ぶ場合は開始時期を確定扱いにしない（[docs/09](../../../docs/09_spring8_xrd_and_autofit.md) §4.2–4.5）。
   - **VC同定・母相C推定**: `VC(200)` は `γ(111)` 重畳のため使用禁止（`111, 220, 311, 420` の4本＋$\gamma 111$ `internal reference` を使用）。母相Cは平衡仮定に頼らずV無し4点検量線＋物質収支＋$\Delta a$ の3段階法を用いる。
   - **EBSD**: `Iron-Gamma` 確認 → `Twin Boundaries (<111>/60°/5°)` 除外 → **`Recalculate`** で数平均ECDに統一。破断/中断材の $\alpha'$ 分率には必ず**未指数化率**を併記する。
   - **SEM-BSE定量**: 無エッチ **OPS振動研磨面・10 kV・非圧縮生TIFF** を必須とし、電解研磨面での面積率定量や `Brightness/Contrast Apply` を行わない。
3. **作業完了後の同期**:
   - 新規解析値・フィッティング結果・スクリプト改善が生じた場合は、`research-doc-sync` スキルに従い該当 `docs/` と `docs/12` を更新する。
