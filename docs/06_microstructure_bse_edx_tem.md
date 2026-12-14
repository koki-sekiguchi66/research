---
type: Domain Knowledge
title: "微細組織観察・析出物定量（SEM-BSE / ImageJ・Krita・Python / SEM-EDX / TEM）"
description: "SEM-BSE電子飛程と目的別4条件セット、白黒粒子・黒鉛識別、ImageJ自動解析マクロ・scikit-imageスクリプト・Krita液タブ手動ブラインドセグメンテーション完全手順、Delesse投影重なり補正、定量値の確定版変遷、SEM-EDX統計スポット分析、TEM優先計画。"
tags: [SEM-BSE, ImageJ, Fiji, Krita, Python-Segmentation, Stereology, Delesse-Principle, SEM-EDX, TEM, Extraction-Replica]
status: stable
---

# 微細組織観察・析出物定量（SEM-BSE / ImageJ・Krita・Python / SEM-EDX / TEM）

関連ドキュメント：[05_sample_prep_polishing_and_cutting.md](./05_sample_prep_polishing_and_cutting.md) ／ [07_ebsd_oim_protocol.md](./07_ebsd_oim_protocol.md) ／ [09_spring8_xrd_and_autofit.md](./09_spring8_xrd_and_autofit.md)

---

## 1. SEM-BSE観察の電子線飛程・空間分解能下限と目的別4パラメータセット

### 1.1 Kanaya–Okayama飛程とZコントラスト原理
- Fe基母相（$\rho \approx 8\text{ g/cm}^3$, 重量平均原子番号 $\bar{Z} \approx 26.5$, 反射電子係数 $\eta_{\text{matrix}} \approx 0.28$）中のVC（$\bar{Z} \approx 20$, $\eta_{\text{VC}} \approx 0.21$）は $\Delta\eta \approx 0.07$ とコントラスト差が小さいため、**無エッチOPS振動研磨面 ＋ COMPO（組成）モード** が必須である。
- **加速電圧別の電子飛程 $R$・BSE脱出深さ（$\approx 0.3R$）**:
  - `5 kV`: $R \approx 0.16\,\mu\text{m}$、脱出深さ `50–80 nm`（極微細VC検出向きだがチャネリングS/N低下）
  - **`10 kV`（定量標準）**: $R \approx 0.50\,\mu\text{m}$、脱出深さ `150–250 nm`、**VC可視化下限 約 `30〜50 nm`**
  - `12 kV`: $R \approx 0.67\,\mu\text{m}$、横方向実効分解能 `~200–300 nm`
  - `15 kV`: $R \approx 0.95\text{–}1.0\,\mu\text{m}$、脱出深さ `300–500 nm` → 100 nm級VCで相互作用体積ハローにより輪郭が滲んで面積率を過大評価し、細粒材では下地粒情報が混ざりぼやける。
- **絶対原則**: `5〜20 nm` の整合・半整合ナノVCはSEM-BSEの空間分解能以下であり、**「BSEで見えない ≠ 析出していない」**。またプローブ電流を絞るとスポット径は縮むがショットノイズが増えるため、微細VC撮像では小〜中電流（`~0.7 nA`）＋短WD（`4–8 mm`）＋低速多フレーム積算を組み合わせる。

| セット | 観察目的 | 加速電圧 | WD | プローブ電流・撮像設定 | 備考・限界 |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **A** | 再結晶粒全体像・チャネリング観察 | `15–20 kV` | `10–12 mm` | 中〜高電流（`1.5–2 nA`）、COMPO | 双晶帯と研磨誘起 $\alpha'$ はBSE単独では識別不能（EBSD GOS必須） |
| **B** | **100 nm級VCのサイズ・面積率定量** | **`10 kV`** | **`10 mm`** | 中〜高電流＋低速積算、倍率統一（×5000 / ×10000） | 15 kVハロー膨張を抑制；必ず**非圧縮生TIFF**で保存 |
| **C** | 粗大粒子の相同定（SEM-EDX） | **`10–15 kV`** | **`~10 mm`** | 中電流、Dead Time `20–40%`、無蒸着8,000× | V-Kα（`4.95 keV`）励起確保＋10,000×での局所帯電ドリフト回避 |
| **D** | 数十nm微細VCの定性検出 | **`5–7 kV`** | **`4–8 mm`** | 小〜中電流（`~0.7 nA`）＋フレーム積算 | `~30 nm` 未満の定量はTEM抽出レプリカへ移行 |

---

## 2. 黒色VCと白色突起アーティファクト・鋳造介在物・固相黒鉛の識別

1. **本来の組成コントラスト**: 平坦なOPS面において、VC（$\bar{Z}\approx 20$）、アルミナ/シリカ介在物、固相黒鉛（$Z=6$）はいずれも母相（$\bar{Z}\approx 26.5$）より低Zのため **黒色（暗コントラスト）** に映る（※画像反転や閾値設定の向きに注意）。
2. **「SE像で全面白・BSE像で中央白＋周囲影または黒」粒子の正体**:
   - バルク析出物ではなく、OPSコロイダルシリカ乾燥凝集物・電解研磨スマット再付着・有機塵などの **表面凸付着物によるエッジ効果＋チャージング（帯電）アーティファクト** である。試料傾斜観察（ハイライト移動）とEDX点分析（`Si+O`＝シリカ残渣、`Al+O`＝アルミナ、`V+C`＝VC）で除外する。
3. **SEM-EDX 100 nm粒子統計的スポット分析プロトコル**:
   - 10 kVでのX線発生体積（`~0.5 µm`）は100 nm粒子より大きいため単一粒子の純組成は出せないが、**加速電圧 `10 kV`・無蒸着・倍率 `8,000倍`**（SEモードでピント合わせ、Detector Cooling安定後、DT `20–40%`）にて **黒色粒子上20〜30点と母相20〜30点のスポット分析** を取り、`V wt% vs Fe wt%` 散布図で系統的なV濃縮・Fe減少を示すことで統計的にVC帰属を立証できる。
4. **固相黒鉛との3段階識別**: ①SEM-EDXでV-Kα（`4.95 keV`）不在かつCのみ濃縮 → ②顕微ラマン分光（数mW低出力）で **G帯 `1580 cm⁻¹` ＋ D帯 `1350 cm⁻¹`** 検出 → ③FIB薄膜TEM（炭素蒸着レプリカは蒸着膜と区別不能なため不可）のSAED（$d_{002}=3.35\,\text{\AA}$）＋EELS C K-edge **`285 eV` $\pi^*$ ピーク**。

---

## 3. ImageJ / Python / Krita＋液タブによるVC定量完全SOP

### 3.1 画像ファイル形式の厳格順位と用語規約
- **保存形式**: **`非圧縮生TIFF ≫ PPTX展開画像 ＞ PDF抽出画像`**（JPEG圧縮やスクリーンショットはブロックノイズでエッジが壊れるため定量厳禁。過去データで倍率・画素スケールが異なる画像を比較する際はスケールバーの白/黒連続ピクセル長を自動検出して `nm/px` を厳密正規化する）。
- **学術用語**: ImageJ等の面積 $A$ から $d = 2\sqrt{A/\pi}$ で求めた値は結晶粒径との混同を避け **「析出物の平均円相当径（Mean Equivalent Circle Diameter, ECD）」** と記述する。

### 3.2 方法A：ImageJ（Fiji）単独での前処理・自動閾値・粒子解析全工程
低面積率（`~0.3–1.1%`）のBSE像はヒストグラムが母相1山の**単峰性**になるため、二峰性前提の `Otsu` は機能しない。また `Brightness/Contrast` のスライダー操作は表示のみで閾値に無影響、`Apply` 押下は画素値を破壊クリッピングして再現性を壊すため **使用禁止** とする。

1. **読み込み・8-bit化**: `File → Open`（生TIFF）→ `Image → Type → 8-bit`。
2. **スケール較正**: 直線ツールでスケールバー全長をなぞり、`Analyze → Set Scale...` → `Known distance` に実寸（例：`1`）、`Unit of length` に `um`、`Global`（同倍率連続処理時）にチェック。
3. **解析ROIの切り出し**: 下部のSEM情報バー・スケールバー・文字領域を含めると二値化が狂うため、母相＋析出物のみの矩形領域を囲んで `Image → Crop`（またはROI選択維持）。
4. **照明ムラ（シェーディング）除去（最重要）**:
   - `Process → Subtract Background...`
   - **Rolling ball radius**: **最大析出物ピクセル径の5〜10倍以上**（例：50,000×［`~5 nm/px`］で最大100 nm［20 px］なら **`100〜200 px`**；小さすぎると析出物自体が背景として消えるため必ず `Preview` で粒子コントラスト維持を確認）。
   - **背景設定**: 黒いVCを暗い対象として扱う場合は **`Light background` にチェック**（白黒反転像で白いVCを扱う場合は外す）。`Sliding paraboloid` チェック推奨。
5. **軽微なノイズ除去**: `Process → Filters → Median...`（`Radius = 1` px；掛けすぎると微細VCが消滅するため最小限）。
6. **測定項目の指定**: `Analyze → Set Measurements...` で `Area`, `Area fraction`, `Feret's diameter`, `Shape descriptors` にチェック。
7. **自動閾値（二値化）**:
   - `Image → Adjust → Auto Threshold → Method: Try all` で目視比較。単峰性ヒストグラムでの推奨優先順位は **`Triangle`（第1選択）→ `MaxEntropy` → `Li` → `RenyiEntropy`**。
   - `Image → Adjust → Threshold...` で **プレビュー上、析出物粒子のみが赤くハイライトされていること** を必ず確認する（黒粒子検出時は **`Dark background` のチェックを外す**；ここを逆にすると母相全体が選択されるか `no particles detected` になる）→ `Apply`（`Make Binary`）。
   - ※注意：`Process → Binary → Watershed` は真球重なり分離には使えるが、不定形粒子を過剰分割するため半自動法では原則OFFとする。
8. **粒子計測**:
   - `Analyze → Analyze Particles...`
   - **`Size (um^2)`**: **`0.001 - 0.20`**（下限 `0.001 µm²` ≒ 直径35 nm未満ノイズ除外；上限 `0.15–0.20 µm²` ≒ 最大300 nm粒子の真円面積 `0.071 µm²` の2〜3倍マージンで傷・ゴミを除外）。
   - `Circularity`: `0.00 - 1.00`、**`Exclude on edges` チェック**、`Display results`・`Summarize` チェック → `OK`。
9. **出力値の読み取り**:
   - `Summary` ウィンドウの **`%Area`** ＝ 面積率 ＝ 体積分率 `vol%`（Delesseの原理）。
   - 個別粒子の `Results.csv` から各粒子の $d_{\text{ECD}} = 2\sqrt{A/\pi}$ を計算し、**その個数平均 `mean(d_ECD)`** を平均円相当径とする（※平均面積 `Average Size` から $2\sqrt{\bar{A}/\pi}$ を計算すると二乗平均平方根になり個数平均ECDより大きく出るため混同しない）。最低 **5〜10視野・計100粒子以上** を計測する。

#### ImageJ バッチ処理マクロ（`Plugins → Macros → Edit...`）
```javascript
// 黒色VC粒子用（OPS無エッチBSE像）バッチ定量マクロ
setBatchMode(true);
dir = getDirectory("Choose input TIFF directory");
outDir = getDirectory("Choose output directory");
list = getFileList(dir);

// 事前に1枚で測定したピクセル長と実寸(um)を設定すること
SCALE_PX = 222;
KNOWN_UM = 10.0;
INFO_BAR_HEIGHT = 80; // 下部情報バー除外ピクセル高さ

for (i = 0; i < list.length; i++) {
    if (endsWith(list[i], ".tif") || endsWith(list[i], ".tiff")) {
        open(dir + list[i]);
        run("8-bit");
        run("Set Scale...", "distance=" + SCALE_PX + " known=" + KNOWN_UM + " unit=um");
        makeRectangle(0, 0, getWidth(), getHeight() - INFO_BAR_HEIGHT);
        run("Crop");
        run("Subtract Background...", "rolling=150 light sliding");
        run("Median...", "radius=1");
        setAutoThreshold("Triangle"); // 黒粒子前景（Dark backgroundなし）
        run("Convert to Mask");
        run("Analyze Particles...", "size=0.001-0.20 circularity=0.00-1.00 show=Outlines display exclude summarize");
        saveAs("PNG", outDir + "outline_" + list[i] + ".png");
        close();
        close();
    }
}
selectWindow("Summary");
saveAs("Results", outDir + "summary.csv");
selectWindow("Results");
saveAs("Results", outDir + "all_particles.csv");
```

### 3.3 方法B：Krita＋液晶/板タブレットによる半自動ブラインド修正SOP（主観管理付き正攻法）
低コントラスト微細VCで自動閾値が背景重なり粒子を取りこぼす場合、**「Pythonで甘めの二値たたき台生成 → Kritaでブラインド手動修正 → ImageJ/Python計測」** を行う。
> **重要注意**: 一定サイズの「点（ドット）」を打つだけでは数密度しか求まらず、粒径・体積分率は算出できない。必ず **各析出物の実際の輪郭・面積に合わせてハードエッジブラシで塗りつぶす** こと。

1. **匿名化（ブラインド化）**: 条件バイアスを排除するため、作業前にファイル名を `img_01.tif`, `img_02.tif` 等へランダム匿名化し対応表を別保管する。
2. **Kritaでのマスク作成・修正**:
   - 原寸生TIFFをKritaで開き、上に新規透明レイヤー `mask`（不透明度50%）を作成する（Pythonたたき台PNGがある場合はそれを読込）。
   - ブラシ設定：**アンチエイリアス完全OFFのハードエッジ・ピクセルブラシ**、不透明度100%、**純赤（`R=255, G=0, B=0`）**。
   - 拡大表示しながら各VC粒子の実輪郭を塗る（消す方が速いためPythonたたき台は拾いすぎ側に倒す）。
3. **原寸PNG書き出し**:
   - `mask` 不透明度を100%に戻し、最下層のBSEレイヤーを非表示、その間に **純白（`R=255, G=255, B=255`）塗りつぶしレイヤー** を挟む（「白地に純赤の粒子」）。
   - **元TIFFと1 pxも違わない同一ピクセル寸法** で非圧縮PNG出力する（リサイズ厳禁；中間階調ピクセルが `0` であることを確認）。
4. **ImageJでの完全二峰分離計測**:
   - PNGを開き `Analyze → Set Scale` で元TIFFの `nm/px` を設定 → `Image → Color → Split Channels` → **`Green` チャンネルを選択**（純赤粒子＝輝度 `0`、白背景＝輝度 `255` で閾値依存性ゼロの完全二値となる）→ `Threshold` → `Analyze Particles`。
   - 査読対策として、**①自動閾値値と手修正値の併記**、および **②2〜3視野の別日再トレースによる再現性誤差（±%）確認** を記録に残す。

### 3.4 方法C：Python（`scikit-image`）一貫自動定量スクリプト
```python
import numpy as np
import pandas as pd
from pathlib import Path
from skimage import io, filters, morphology, measure
from skimage.segmentation import clear_border

INPUT_DIR = Path("./bse_tiffs")
SCALE_UM_PER_PX = 0.005       # スケールバー実測値 (例: 5 nm/px = 0.005 um/px)
INFO_BAR_PX = 80              # 下部SEM情報バー高さ
ROLLING_RADIUS_PX = 150       # 最大粒子px径の5〜10倍以上
MIN_AREA_UM2 = 0.001
MAX_AREA_UM2 = 0.20

summary_rows = []
for img_path in sorted(INPUT_DIR.glob("*.tif*")):
    img = io.imread(img_path, as_gray=True).astype(float)
    img = img[: img.shape[0] - INFO_BAR_PX, :]

    # 黒いVC粒子を反転して明るい凸ピークに変換後、white_tophatで背景シェーディング除去
    inv = img.max() - img
    bg_removed = morphology.white_tophat(inv, morphology.disk(ROLLING_RADIUS_PX))
    smoothed = filters.median(bg_removed, morphology.disk(1))

    thresh = filters.threshold_triangle(smoothed)
    binary = clear_border(smoothed > thresh)

    min_px = max(2, int(MIN_AREA_UM2 / (SCALE_UM_PER_PX ** 2)))
    binary = morphology.remove_small_objects(binary, min_size=min_px)

    labels = measure.label(binary)
    props = pd.DataFrame(measure.regionprops_table(
        labels, properties=["area", "equivalent_diameter_area", "feret_diameter_max"]
    ))
    if not props.empty:
        props["area_um2"] = props["area"] * (SCALE_UM_PER_PX ** 2)
        props = props[props["area_um2"] <= MAX_AREA_UM2].copy()
        props["ECD_nm"] = props["equivalent_diameter_area"] * SCALE_UM_PER_PX * 1000.0
    else:
        props["area_um2"] = []
        props["ECD_nm"] = []

    fov_area_um2 = img.shape[0] * img.shape[1] * (SCALE_UM_PER_PX ** 2)
    vol_frac_pct = props["area_um2"].sum() / fov_area_um2 * 100.0
    summary_rows.append({
        "file": img_path.name,
        "count": len(props),
        "area_frac_pct": vol_frac_pct,
        "mean_ECD_nm": props["ECD_nm"].mean() if len(props) else np.nan,
        "std_ECD_nm": props["ECD_nm"].std() if len(props) else np.nan,
        "number_density_um2": len(props) / fov_area_um2,
    })

summary_df = pd.DataFrame(summary_rows)
summary_df.to_csv("bse_vc_summary.csv", index=False)
```

---

## 4. Delesseの原理と電子脱出深さ投影バイアス（Holmes効果）

- **Delesseの原理**: 幾何学的な厚さゼロの2D無作為切断面では、面積率 $A_A$ は体積分率 $V_V$ の不偏推定値となる（球ランダム切断では単位面積粒子数 $N_A = 6V_V/(\pi D^2)$、2D切断面平均円相当径は真の3D球径の $\pi/4 \approx 0.785$ 倍）。
- **実SEM-BSEにおける両方向バイアス**:
  1. **過大評価側（Holmes投影重なり＋ハロー）**: 10 kVでも実効脱出深さ $t_{\text{esc}} \approx 50\text{–}150\text{ nm}$ の有限体積内にある粒子が2D像へ投影され（見かけ面積率 $A_A \approx V_V(1 + 3t_{\text{esc}}/(2D))$）、100–140 nm級VCの測定面積率は **真の体積分率を約 `1.5〜1.6倍` 過大評価** する。
  2. **過小評価側（分解能下限取りこぼし）**: 直径 `30–50 nm` 未満の微細二次VCはBSEコントラストが背景に埋もれて検出されない。

---

## 5. 微細組織定量値の世代変遷と現在の確定採用値

| 条件 | 旧手計算値<br>【破棄・使用禁止】 | 中間発表ポスター再測定値 | ISIJ秋季大会 口頭最終版 (`rev3`) ＆ 最新解析値【現行参照系】 |
| :--- | :--- | :--- | :--- |
| **800℃×10 min** | $d=1.1\,\mu\text{m}$, VC `103 nm`, `0.85%` | **未再結晶（`—`）**, VC `87 nm`, `0.031%` | 結晶組織：**未再結晶残存**（別バッチは `0.79–1.15 µm`）；三線表VC `100 nm`, `0.91%` |
| **900℃×10 min** | $d=1.7\,\mu\text{m}$, VC `115 nm`, `1.00%` | **$d = 1.1\,\mu\text{m}$**【確定】<br>VC `112 nm`, `0.029%`（下限） | **$d = 1.1\,\mu\text{m}$**、VC **`100–120 nm`**, 見かけ面積率 **`0.96–1.0%`**（Holmes補正後真値 `~0.6–0.7 vol%`） |
| **1000℃×10 min** | $d=4.8\,\mu\text{m}$, VC `136 nm`, `1.10%` | **$d = 1.4\,\mu\text{m}$**【確定】<br>VC `110 nm`, `0.336%`（下限） | **$d = 1.4\,\mu\text{m}$**、VC **`140 nm`**, 見かけ面積率 **`1.1%`**（Holmes補正後真値 `~0.7 vol%`） |
| **1100℃×10 min** | $d=6.7\text{–}10\,\mu\text{m}$ | — | **低倍再測定 $d \approx 6\,\mu\text{m}$（`5.9–6.4 µm`、700℃×600min時効後も不変）**。原寸TIFF解析で時効により **`<60 nm` 微細VC数密度が `2.2倍`（1.5–2.3倍）へ増加**（面積率 `0.68±0.35% → 1.02±0.08%`；SPring-8静的4本ピーク＆母相C `0.42 → 0.31 mass%` と完全整合） |
| **80%CR+1250℃×2 min** | — | — | **$d \approx 80\text{–}100\,\mu\text{m}$** 単峰均質等軸粒、BSE可視域のVCはほぼ完全固溶 |

---

## 6. TEM観察の優先順位と試料作製規約

- **予約枠制約を踏まえた修論TEM優先順位**:
  - **0条件でも修論は成立するが、言える範囲が変わる（2026-12-14 再評価）**: 修論の中心となる量（母相C＝SPring-8格子定数・実験室XRD、$\alpha'$ 分率＝XRD・EBSD、$M_s$＝DSC、強度＝引張・硬さ）はいずれもTEMに依存しないので、結論の骨格は成り立つ。TEMが無いと失うのは、①数nmの微細VCの径・数密度（BSEで見えるのは数十nm以上）、②剪断かOrowanか・整合性・方位関係（修論4.8節）、③粗大粒系列（CG）で析出物がVCであることの直接確認（CGはSPring-8で測っていないので、硬さ・Δa・Ms・Thermo-Calcからの推定になる）、④後期加速抑制の機構（VC分散とせん断帯）の直接の裏付け。このため0条件の場合は、「析出状態」を時効段階（硬化途中・ピーク・過時効）＋母相Cから求めた析出量＋BSEの数十nm以上の分布で定義し、粒子径はOrowan式からの逆算値 `[計算・推定]` として扱う。
  - **TEMより先に、修論成立に必須の項目**（TEMの有無に関係なく、欠けるとストーリーが崩れる）: CG時効材の引張再現（n≥2）と破断材EBSDでの $\alpha'$ 確認、CG-0の破断様式（塑性不安定かα'起点の破壊か）の切り分け、DSC $M_s$ と同じ試料の実験室XRD Δa、FG焼鈍材と時効材の破断（＋可能なら中断）EBSD（[12](./12_changelog_and_open_tasks.md) B）。
  - **2条件実施可能な場合の最優先ペア（2026-12-14 改訂）**: **同じ粗大粒系列の `CG-A300`（ピーク時効）と `CG-A600`（過時効）、どちらも変形前**とする。3番目を見られるなら `FG-A600`（抽出レプリカのみ）、4番目に変形材（下記）。
    - 旧案（`FG-A600` ＋ `CG-A300`）を改めた理由：①2本の時効時間が違う（600 vs 300 min）ので、出発組織の違いと時効段階の違いが混ざり、2本を比べても何の差か言えない。②A600の粒子径を「A300の径と過時効の軟化からOrowan式で推定」すると、その径でA300とA600の強度を説明することになり循環する。③TEMの絶対径には系統誤差（見える下限、膜厚、レプリカの抽出効率）があり、同じ作製・撮影条件の系列内比較なら打ち消し合う。④析出物がVCである直接の証拠が最も弱いのはCG（SPring-8なし）で、FGは静的4本ピークで同定済み。⑤主比較軸（FG vs Kang）の結論は母相Cと $f_{\alpha'}$（XRD）に基づき粒子径に依存しない。FG-A600の新しいVCが数十nmで疎であることは、析出強化約80 MPaのOrowan逆算とBSE（<60 nmが2.2倍）からすでに推定でき `[計算・推定]`、変形前のTEMでは後期加速抑制の機構（すべりの均一化）は検証できない（変形材とV無し材の比較が要る）。
    - 系列内ペアで得られるもの：ピーク時効と過時効の粒子径・数密度・整合性の違い（Discussion の核「A300とA600は強度がほぼ同じで状態が違う」の前提の実測）、CGでのVC同定、2点でのOrowan強化量と実測ΔYSの照合（修論4.2.2節・4.8節(2)）。
    - 失うもの：FG-A600の数nm〜数十nmのVC径・数密度（修論4.2.1節・4.8節(3)は推定のまま）。修論では「FGの新しいVCはOrowan逆算とBSEから数十nmで疎と推定」と書き、限界の節に入れる。
    - 系列内ペアで A100 を選ばない理由：A100の引張がまだ無く、粒子が最も小さく見える下限に近い。FG-A0 と FG-A600 のペアは、A0 で「微細VCが無い」ことを確かめる情報量が小さい。
    - 変形前の試料は、同じ引張試験片の掴み部の板厚中央（くさび歯の跡を避ける）から取ると、熱処理条件が平行部と完全に同じになる。
- **変形材のTEM（中断材を使い、破断材は補助）**: 「変形前と破断材」だけでは、変形材でTEMを見る目的の大半が満たせない。目的ごとに必要なひずみ状態は次のとおり。
  | 目的 | 必要な試料 | 破断材で代用できるか |
  | :--- | :--- | :--- |
  | VC径・数密度・方位関係・整合性 | 変形前 | 不可（転位のひずみコントラストで数nmのVCが見えない） |
  | 転位がVCを切るか迂回するか（Orowanループ） | 降伏直後で $\alpha'$ がまだほとんど無いひずみの中断材（目安 $\varepsilon \approx 0.02$–`0.03`、実測のセレーション開始より手前） | 不可（転位密度が高すぎて個々の相互作用を分けられない） |
  | $\alpha'$ の核生成位置とVCの関係（後期加速抑制の仮説） | $f_{\alpha'} \approx 0.05$–`0.15` の中断材（FG-A600なら $\varepsilon \approx 0.25$–`0.35`） | 不可（核生成位置が変態で上書きされる）。ただしTEMの視野ではせん断帯密度の統計は取れないので、主手段は中断材EBSD（必要ならECCI）とし、比較にはV無し材が要る |
  | $\alpha'$ 内に取り込まれたVC、$\alpha'$ の形態・内部組織 | $\alpha'$ を含む任意のひずみ | 可（平行部の一様変形域から採取し、くびれ部・破面近傍は避ける。局所ひずみは板厚・板幅の減少から求める） |
  | 破壊の起点（VCや $\alpha'$ でのボイド発生） | 破面 | TEMより破面SEMと破面直下の断面EBSDが適する |
  - 破断材どうしの比較は、条件ごとに破断ひずみが違う（FG: 一様伸び 0.80 vs 0.64）ので同じひずみの比較にならない。
  - 変形前の試料は、薄膜作製でできる $\alpha'$（薄膜マルテンサイト、作製時の冷却）の対照も兼ねる。$\alpha'$ を含む変形材は強磁性なので、FIB薄膜（室温、仕上げ `≤5 kV`）とする。
- **抽出レプリカ法 vs 薄膜法の役割分担**:
  - **カーボン抽出レプリカ**（母相回折ノイズなし・サンプリング体積約10倍）：`5–30 nm` 微細VCの粒径分布測定およびSAEDによるNaCl型VC格子定数確定に最適（ただし抽出効率不定のため体積分率絶対値は出せない；黒鉛識別時はC蒸着膜を避けPt-C/Ge膜またはFIB薄膜を使う）。
  - **薄膜TEM / STEM-HAADF / EDS**（強磁性安全基準でディスク厚 **`0.05 mm`**、`-20℃` ツインジェット電解穿孔を避け低加速FIB `≤5 kV` または $\text{Ar}^+$ ミリング）：母相との **cube-on-cube方位関係**、DF-TEM整合歪みコントラスト、粒子間隔 $\lambda$（EELS log-ratio膜厚実測併用）、およびVC中へのFe/Ni固溶量（Thermo-Calc検証）を取得する。
