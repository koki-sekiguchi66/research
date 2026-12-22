---
name: tensile-whr-origin
description: >-
  Guide or execute tensile test data processing, 0.2% proof stress calculation,
  equal-strain bin-averaged resampling, work-hardening rate (theta = dsigma/deps)
  calculation in Excel or Python, Considere criterion evaluation, Vickers
  hardness error bars, OriginPro 2-axis/Log10/Digitizer plotting, and VIC-2D DIC
  strain extraction.
---

# Tensile, Work-Hardening Rate, OriginPro & VIC-2D Skill (`tensile-whr-origin`)

引張試験・ビッカース硬さ・加工硬化率曲線・Originグラフ作成・文献曲線デジタイズ・DIC解析に関する質問やデータ処理を行う際の標準スキルである。

## 手順

1. **必ず最初に正準マニュアルを読む**:
   - [docs/08_mechanical_testing_excel_origin_dic.md](../../../docs/08_mechanical_testing_excel_origin_dic.md) を読み込み、試験片規格（平行部 $10\times2$ mm と小型 $7.5\times1\times1$ mm の2種類、Considère一様伸び比較原則）、初期50 MPaプラトー解消予荷重SOP、Excel数式、Origin日本語版メニュー名、VIC-2D設定を確認する。
   - 時効硬化曲線データの最新値が必要な場合は [docs/04_aging_kinetics_and_decarburization.md](../../../docs/04_aging_kinetics_and_decarburization.md) §2 も参照する。
2. **厳守すべき解析ルール**:
   - **二重平滑化の禁止**: ①Excelテンプレート完結方式（`Δε=0.001` ビン平均＋半幅 `n=20` 中心差分 → Originは描画のみ）と ②Origin微分方式（Excel等間隔リサンプル `I, J` 列のみ → Origin `解析 > 数学 > 微分` SG次数2・窓31–51点）の**どちらか一方のみ**を使う。
   - **有効ひずみ範囲**: 真応力 $\sigma = \sigma_n(1+e)$・真ひずみ $\varepsilon = \ln(1+e)$ および $\theta$ 曲線は **降伏以降〜最大公称荷重点（均一伸び）まで** に限定する。
   - **VIC-2Dひずみ定義**: Considère解析には必ず `Virtual Extensometer`（公称ひずみ $e = \Delta L/L_0$）を用い、`Extract along line` の既定Lagrangeひずみ $E$ を公称ひずみと誤認しない。
3. **Excelテンプレート生成が必要な場合**:
   - [scripts/build_wh_template.py](../../../scripts/build_wh_template.py) を実行または参照して `加工硬化率曲線_算出テンプレート.xlsx` を出力する。
4. **作業完了後の同期**:
   - 新たな引張・硬さデータや解析知見が得られた場合は、`research-doc-sync` スキルに従い `docs/08`（または `docs/04`）と `docs/12` を更新する。
