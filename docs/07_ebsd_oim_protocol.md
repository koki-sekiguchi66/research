---
type: Domain Knowledge
title: "EBSD・TSL OIM Analysis結晶方位・粒径・再結晶率・相分率解析プロトコル"
description: "Σ3焼鈍双晶除外・数平均ECD統一基準、TSL OIM Analysis（旧Genesis系含む）の実務操作手順（双晶除外Recalculate・小粒子Absoluteフィルタ・Calculateグレーアウト解除・GOS再結晶率Partition・Grain Dilation）、過去データ監査、破断/中断材α'定量の3重担保。"
tags: [EBSD, OIM-Analysis, Grain-Size, Twin-Boundary, Sigma3, GOS, KAM, Recrystallization-Fraction, Phase-Map]
status: stable
---

# EBSD・TSL OIM Analysis結晶方位・粒径・再結晶率・相分率解析プロトコル

関連ドキュメント：[05_sample_prep_polishing_and_cutting.md](./05_sample_prep_polishing_and_cutting.md) ／ [06_microstructure_bse_edx_tem.md](./06_microstructure_bse_edx_tem.md) ／ [09_spring8_xrd_and_autofit.md](./09_spring8_xrd_and_autofit.md)

---

## 1. 確定結晶粒径算出基準（Mao・Shuai Chen完全統一規約）

- **正準定義**:
  1. 結晶粒界の方位差閾値を大角粒界 **HAGB（$\theta \ge 15^\circ$）** とする。
  2. **Σ3焼鈍双晶境界（FCC $\langle 111\rangle$ 軸まわり $60^\circ$ 回転、許容角 $5^\circ$［Brandon基準 $\Delta\theta = 15^\circ/\sqrt{3}\approx 8.66^\circ$ 内］）を結晶粒界から除外し、双晶で分割された領域を母粒に統合して1粒と数える**。
  3. 各粒の面積 $A$ から求めた等価円直径 $\text{ECD} = 2\sqrt{A/\pi}$ の **数平均（Number-weighted average）** を採用する。
- **用語・図表凡例の厳重注意**:
  - 先行文献（Mao *JMRT* 17・Shuai Chen博論）における *"mean grain size of parent grains including annealing twins"*（双晶を含む粒径）とは、「双晶領域を別粒に分割せず母粒に含めて1粒とする（＝**Σ3境界を粒界カウントから除外する**）」意味である。誤読を防ぐため、修論・スライドには「数平均等価円直径（Σ3焼鈍双晶境界は粒界から除外）」と明記し、DIMT平均自由行程の議論が必要な箇所のみΣ3込み有効粒径を併記する。
  - 図の粒界凡例では、15°以上の大角粒界線を誤って `Σ3` と表記しないよう **`HAGB (θ ≥ 15°)`** と **`Σ3 twin boundary`** の色分けを必ず照合する。

---

## 2. 照射条件・ステップサイズ $s$・視野設計基準

| 測定目的・対象組織 | 加速電圧・照射電流 | ステップサイズ $s$ 選定基準 | 推奨視野・統計粒数・注意点 |
| :--- | :---: | :--- | :--- |
| **完全再結晶材の平均粒径** | `15–20 kV`, **`10–20 nA`**<br>（EBSD空間分解能下限 `50–100 nm`） | 最小粒径・双晶幅の **`d/10`**（実用 ~80 px/粒）〜 **`d/20–d/25`**（ASTM E2627厳密 ~500 px/粒） | ・`d = 1–2 µm` 材：`s = 0.05–0.1 µm`<br>・**`1100℃` 材（`d ≈ 6 µm`）**: 高倍×2000限定視野では視野偏り（まま3.9 vs 時効3.2 µm）が出るため、必ず **`s = 0.2 µm`・`200×200 µm` 級広視野×複数視野（計300〜1000粒以上）** で測定する<br>・**粗大粒材（`d ≈ 80–100 µm`）**: `s = 2–5 µm` の大面積モンタージュで測定し、1 mm級異常粗大粒不在を同時確認する |
| **部分再結晶混合組織（GOS/KAM）** | `20 kV`, `10–20 nA` | 変形サブグレイン径（`0.3–1 µm`）以下：定性 `0.25–0.5 µm`、微細分離 **`0.1–0.2 µm`** | 低倍全体像は `500–1000 µm` 角、CSL粒界性格解析のみ `s = 0.1 µm`（`50×50 µm`） |
| **引張中断・破断材のDIMT $\alpha'$ 定量** | `20 kV`, `10–20 nA` | **`s = 0.05–0.1 µm`（50–100 nm）**<br>（Mao文献は `300 nm`） | 平行部均一変形域の板厚中央またはTD断面。**未指数化率（unindexed fraction）とCI閾値を必ず併記** |

---

## 3. TSL OIM Analysis 実務操作マニュアル（旧Genesisベース版対応）

### 3.1 Σ3焼鈍双晶境界を除外して粒径を計算する手順
> **最大の落とし穴**: `Properties`（マップ表示設定）でΣ3境界線の色や表示を消しても、**内部の結晶粒認識（Grain統計値）は一切変わらない**。必ず下記の `Grain Size` / `Partition Properties` 側で除外定義を入れて **`Recalculate`** を走らせること。

1. 解析対象スキャンのPhaseが `Iron-Alpha (BCC)` ではなく **`Iron-Gamma (FCC)`** になっていることを確認する。
2. `Partition Properties`（またはチャート作成画面の `Grain Size` プロパティ）→ `Grain Size`（または `Grain Detection`）を開く。
3. `Grain Tolerance Angle` を **`15°`** に設定する。
4. **`Twin Boundaries`**（または *"Ignore twin boundaries in grain size calculation"*）欄で `Define` を押し、FCC Σ3双晶として **`Axis = <111>`, `Angle = 60°`, `Tolerance = 5°`** を追加・チェック有効化する。
5. **`Recalculate`（粒再構築）** を実行してから統計値を取得する（双晶除外が効いていれば除外前より平均粒径が大きくなる）。

### 3.2 OIM出力面積値（`µm²`）からのECD換算式と平均重みの違い
OIMの `Grain Size (area)` チャートで右側に `Average (Number)` と `Average (Area)`（単位 `µm²`）が表示されている場合、直径への換算は次式で行う：
$$d_{\text{number}} = 2\sqrt{\frac{A_{\text{number}}}{\pi}}, \qquad d_{\text{area}} = 2\sqrt{\frac{A_{\text{area}}}{\pi}}$$
- **注意**: 混粒・裾の長い分布ではJensenの不等式と大粒重みにより常に **`Area-weighted ECD ＞ Number-weighted ECD ＞ Linear Intercept Length`** となる。本研究ではMao・Chenとの直接比較のため **Number-weighted ECD** に統一する。

### 3.3 VC析出物・未指数化ノイズ点による「平均粒径の極小化」を防ぐ3手法
VC粒子や非index点が1〜数ピクセルの微小粒（またはゼロ面積粒）として大量カウントされると、Number averageが極端に引き下げられる。以下の順で対処する：

1. **方法1（最推奨・非破壊）：`Grain Size` の `Absolute` 下限フィルタ**
   - `Grain Size` の `Edit` 画面で、`Method` ラジオボタンを既定の `Percentage` から **`Absolute`** に切り替える。
   - `Minimum` に **`1〜2 µm²`**（面積モード時）または **`1〜2 µm`**（直径モード時）を入力する。
   - **【トラブル対処】`Calculate` ボタンがグレーアウトして押せない場合**:
     1. 先にダイアログ下部の **`適用(A)`** ボタンを押す。
     2. それでも無効なら `Minimum` 欄の数値を一度バックスペースで消去して打ち直す。
     3. または隣の **`Maximum` 入力欄を一度クリックしてフォーカスを移動** させると `Calculate` が有効化される。
2. **方法2（非破壊・Intercept法にも有効）：`Data → Partition` 作成**
   - `Data → Partition` で新規パーティションを作成し、`Phase = Austenite` ＋ `Confidence Index > 0.1` ＋ `Grain Size > 1–2 µm` を指定して `Base Partition` に設定する。
3. **方法3（破壊的処理・バックアップ必須）：`Cleanup → Grain Dilation`**
   - **必ず事前に元の `.osc` / `.ang` ファイルを別フォルダへコピー保存** した上で、上部メニュー `Cleanup → Grain Dilation`（`Grain Tolerance Angle = 5° or 15°`, `Minimum Grain Size = 2–5 pixels`）を実行し、孤立微小ピクセルを隣接母粒へ吸収させる。

### 3.4 部分再結晶率 $X_{\text{rex}}$ の定量手順（GOS Partition法）
- ステップサイズ依存性が強い `KAM` や粒界・ピットでも落ちる `IQ` ではなく、粒内平均方位差である **`GOS（Grain Orientation Spread）≤ 1〜2°`**（完全再結晶材のヒストグラム谷で閾値固定）で再結晶粒を分離する。
- **旧Genesis版OIMでMaps一覧にGOSマップが見当たらない場合の回避手順**:
  1. `15°` 閾値で粒認識を実行する（Σ3双晶統合時にGOSが跳ねない設定か確認）。
  2. 新規 **`Partition`** を作成し、条件式（Formula / Chart）で **`Grain Orientation Spread <= 2`**（かつ `Phase = Iron-Gamma`）を指定する。
  3. 作成されたPartitionの面積分率（`Fraction`）がそのまま再結晶率 $X_{\text{rex}}$ となり、Partition上のIPFマップが再結晶粒マップとなる（※強加工未再結晶 $\gamma$ は低CI `<0.1` で偽BCCへ誤指数化されやすいため必ずPhaseマップで誤判定有無を確認する）。
- **800℃未再結晶バンドと「方位回転」の物理的意味**: 回復は母体方位を保った小角粒界（LAGB `<15°`）サブグレイン化に留まるのに対し、再結晶は高方位勾配部サブグレインの選択成長（SIBM等）によるHAGB確立（＝見かけの方位回転）である。800℃未再結晶帯は選択成長に至らずLAGB連結のまま残るため、IPF上で帯全体が同系色かつ高GOS/高KAMを示す。

### 3.5 OIM Project Tree整理と古い測定PCのフリーズ対処
- 旧GenesisベースOIMのProject Treeでスキャン順序がドラッグ移動できない場合、ツリー順はインポート順固定のため、無理に再インポート（解析やり直し）せずスキャン名を `1000C10min_01`, `1000C10min_02` のようにリネーム管理する。
- 古い解析PCから外付けHDDへの大容量コピーが `0%` で停止した際は、まず「移動」ではなく「コピー（元データ無傷）」であることを確認し、`×` 押下後1〜2分待機 → 応答なしなら `Ctrl+Shift+Esc` から `エクスプローラー` 再起動で復旧させる。

---

## 4. 過去粒径データの不統一監査結果（混用禁止リスト）

- **スライドIPF画像に対する色勾配・線分交差画像解析の不採用理由**: RGB/Lab色差閾値を `25 → 55` に変えるだけで算出粒径が約5倍変動し、さらにIPF色単独ではΣ3双晶境界と一般HAGBを原理的に区別できないため、生EBSDデータ（`.osc`/`.ang`）のOIM方位差解析を必ず正とする。
- **過去データ間の定義差一覧**:
  - `受入材`：個数平均切片長 `63 µm`（中央値 `31 µm`、長さ重み平均 `131 µm`、`>350 µm` まで裾を引く強い二峰性）→ 換算ECD **`~95 µm`**。
  - `1200℃×1.5 min`：旧スライド記載 `78–80 µm` は**面積加重ECD**（`5028.8 µm²`）であり、同一データの**個数平均ECD**は **`41 µm`**（`1296.7 µm²`）、切片長は **`27 µm`**。
  - `800℃×10 min`（再結晶バッチ）：個数平均ECD **`0.79 µm`**（`0.488 µm²`）vs 面積加重ECD `1.72 µm`（`2.337 µm²`）vs 切片長 `0.50 µm`（伸長粒を反映）。
  - `1100℃×10 min`：旧値 `6.7–10 µm` および高倍限定視野 `3.9 / 3.2 µm` を廃し、低倍広視野再測定 **`約6 µm（5.9–6.4 µm）`** に統一。

---

## 5. 引張中断・破断材のDIMT $\alpha'$ 定量プロトコルと3重担保

1. **観察面・削り込み位置の鉄則**:
   - くびれ（ネッキング）部を避けた **平行部均一変形域** を切り出し、変形・破断**後**に `#400–#800` で板厚中央付近（少なくとも数十µm以上）まで削り込んでから `#2400–#4000 → OPS / 室温電解研磨` で仕上げる。
   - **厳禁**: 「引張前にND表面を電解研磨しておき、破断後にそのままその自由表面をEBSD測定する」手法は、平面応力緩和による表面 $\alpha'$ 過剰変態と表面レリーフによる大量非指数化を招くため絶対に行わない。
2. **研磨誘起（人工）$\alpha'$ でないことの3重担保**:
   - ①電解研磨時間を段階追加した際に $\alpha'$ 分率が減少してバルク値プラトーに収束することを確認する。
   - ②同一試験片の **未変形掴み部（grip section）** を全く同じ研磨工程に通す内部対照で $\alpha' \approx 0\%$ を確認する。
   - ③IPF＋Phaseマップですべり帯・粒界に整合したレンズ/ラス状形態と特定K-Sバリアント選択を確認する。
3. **EBSD相分率とSPring-8透過XRD相分率の系統差への注意**:
   - EBSDは最表面（数十nm）のみを検出し、かつ強歪み部や微細 $\alpha'$ ラス境界が非指数化（unindexed）となって落ちるため、**EBSDの $\alpha'$ 面積率はバルク透過XRDより系統的に低く出やすい**。そのためEBSD報告時は必ず **未指数化率（%）を併記** し、主比較は同一手法内（SPring-8同士、または同一研磨・同一ステップサイズのEBSD同士）で行う。
