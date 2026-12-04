---
type: Domain Knowledge
title: "修士論文全7章設計・比較主軸・学会発表・スライド制作パイプライン・ティータイムセミナー"
description: "修論の主比較軸（1100℃ SPring-8 vs Kang）と補強軸（粗大粒700℃ピーク時効系）、全7章詳細構成と頁数試算、副査面談設計、第192回ISIJ秋季大会発表と質疑防御、バナナカーブ・引用表記・PPTX XMLフォント統一・pptxgenjs視覚QA、ティータイムセミナー（Kim κ炭化物・Zhang原著検証）。"
tags: [Master-Thesis, Experimental-Strategy, ISIJ-Conference, Presentation-Design, PowerPoint-XML, pptxgenjs, Teatime-Seminar, Kappa-Carbide, SASH-Model]
status: stable
---

# 修士論文全7章設計・比較主軸・学会発表・スライド制作パイプライン・ティータイムセミナー

関連ドキュメント：[01_overview_and_alloy_design.md](./01_overview_and_alloy_design.md) ／ [08_mechanical_testing_excel_origin_dic.md](./08_mechanical_testing_excel_origin_dic.md) ／ [09_spring8_xrd_and_autofit.md](./09_spring8_xrd_and_autofit.md)

---

## 1. 修士論文の比較主軸・補強軸とページ数試算

### 1.1 主比較軸と補強軸の明確な階層化
EBSD（最表面のみ・強歪み部の非指数化により $\alpha'$ が低く出やすい）とSPring-8透過XRD（バルク内部平均）は測定手法が異なるため、修論全体の比較軸を以下の2階層で設計する：
1. **主比較軸（第4章・第6章の核）**: **「`1100℃×10 min` 微細粒系列（焼鈍まま vs `700℃×600 min` 時効：SPring-8透過XRD＋中断/破断EBSD） vs Kang V無添加 `Fe-24Ni-0.3C` 再結晶材（SPring-8透過XRD）」**
   - 700℃×600 min時効材の母相C（`~0.31 mass%`）がKang `0.3C` 材と一致することを格子定数＋検量線＋物質収支の3段階法で示した上で、SPring-8同士でDIMT進行挙動を比較する。現時点の結果は「$\varepsilon \lesssim 0.4$ まで変態量は同等、Kang に見られる大ひずみ域の加速が時効材にはない（一様変形終端 `0.32` 対 `0.43`）」で、第6章では「VC が変態の後期段階を抑制する可能性」として保守的に議論する（規約・交絡は [09](./09_spring8_xrd_and_autofit.md) §4.3–4.5）。
2. **補強軸（第5章）**: **「`80%CR + 1250℃×2 min` 粗大粒VC固溶出発材（`CG-0`, `~100 µm`）＋ `700℃` ピーク時効系列（`~300 min` 中心）」**
   - 既存粗大VCを持たないクリーンな母相からの純粋二次VC析出効果を、HV1時効硬化曲線・DSC $M_s$・室温DIC引張・中断/破断EBSD（未指数化率併記）・実験室XRD・破面SEM（＋可能ならTEM）で評価し、「DIMT臨界応力 vs 塑性不安定応力」競合モデルにより未時効早期破断と時効DIMT発現を統一説明する。

### 1.2 修士論文 全7章詳細構成と分量試算
- **分量見積もり（A4・11pt・図約45〜48枚・表約11枚、本文約3〜4万字）**:
  - **日本語版**: **約 `60〜80頁`（中央値 `70頁`、約1,500字/頁）**
  - **英語版**: **約 `70〜95頁`（中央値 `81頁`、約500語/頁；ダブルスペースなら約120頁）**（先行Kang修論の英語約6,300語≒和文1.1–1.3万字を大幅に上回る十分なボリューム）。
- **章別構成**:
  - **第1章 序論**: 強度–延性トレードオフとConsidère条件、TRIP機構（Patel–Cohen, Olson–Cohen, Tamura）、オーステナイト安定性の3支配因子（化学組成Andrews、結晶粒径Umemoto/Takaki/Mao/Chen、母相強度Breinan–Ansell/Kang）、オースエージング先行研究（Abraham–Pascover, Maki, Himuro, Apple–Krauss, Nakama, Kim）、VC析出の「化学的不安定化 vs 力学的安定化」問題と研究目的。
  - **第2章 実験方法**: 供試材組成と質量収支、FG系列・CG系列の加工熱処理、OPS/室温電解研磨（`-20℃` バースト変態回避）、SEM-BSE/EDX/TEM、EBSD（Σ3除外数平均ECD規約）、DIC引張と加工硬化率算出、SPring-8 BL13XU透過XRD、DSC、Thermo-Calc・1D伝熱計算。
  - **第3章 本合金におけるVC固溶と再結晶組織制御の制約**: Thermo-Calc準安定平衡と `FCC_A1#2` 組成検証、V偏析62℃分裂と拡散距離制約、3つの焼鈍温度領域（`≤1100℃` 微細粒域 / `1125–1230℃` 二峰性遷移域 / `≥1250℃` 粗大粒域）、「微細粒かつVC固溶の単一窓不在」の実証、TG-2250伝熱解析と二段焼鈍の限界。
  - **第4章 VC含有微細粒組織における時効とDIMT**: FG900/1000/1100の組織とHall–Petch＋Orowan強度内訳、700℃時効での `<60 nm` 微細二次VC核生成、SPring-8静的4本VC同定、V無し検量線による母相C低下（`0.42 → 0.31 mass%`）決定、その場XRDによる $f_{\alpha'}$ 時間推移・60–80s変形帯通過証明・同族反射比診断・Kang材との比較。
  - **第5章 VC固溶粗大粒組織における時効析出とDIMT**: 溶体化/粗大粒材のHV1時効硬化曲線（700℃・300 minピーク `330 HV`）と析出完了3段判定、CG-0の ~650 MPa 早期破断機構、700℃時効系列のDSC $M_s$・DIC引張・EBSD $\alpha'$・Orowan強化評価。
  - **第6章 総合考察**: 母相C濃度および $M_s$ を共通軸とした微細粒群・粗大粒群・V無添加基準材の統合、「熱的変態（$M_s$）における力学的安定化 vs DIMTにおける化学的不安定化・局所核生成」の比較、DIMT臨界応力–塑性不安定応力マップによる全条件統一解釈。
  - **第7章 結論**: 総括と今後の課題（角度依存強度応答校正・APT/STEM-EDS直接定量・低温引張による $M_s^\sigma$ 決定）。

### 1.3 副査打診・面談設計の原則
- 外部副査（岸田教授等）への打診は **「①研究題目1文を添えて副査引き受け可否のみを伺う短文メール → ②承諾後に日程調整・概要送付」** の2段階で行う。
- 結晶物性専門の副査に対する説明では、「オーステナイトの高強度化」は**背景動機**に留め、**「析出物分散状態がDIMTを含む変態・変形挙動に及ぼす物理的機構の解明」が唯一の研究目的** であると明確に分離し、金属間化合物（$\gamma'\text{-Ni}_3\text{Ti}$：C消費なし）と炭化物（VC：C枯渇との競合）の対比を用意する。

### 1.4 修論仮完成版 v0.1（[thesis/](../thesis/README.md)、2026-12-04）
- **置き場所と構成**: 日本語 [thesis/ja/](../thesis/ja/00_front_matter.md)・英語 [thesis/en/](../thesis/en/00_front_matter.md) の章別Markdown（前付け＋全7章＋参考文献41件）。図は表のセルを枠にした文章指定（図25・表19）。日本語本文約3.7万字、英語約2万語。
- **数値区分**: 【実測】【文献】【計算】【予測】（英：[MEAS]/[LIT]/[CALC]/[PRED]）。【予測】は [thesis/predictions_ledger.md](../thesis/predictions_ledger.md)（P1–P20）で管理し、[thesis/scripts/predict_values.py](../thesis/scripts/predict_values.py) の仮定から一貫計算する。
- **予測の主な仮定** `[計算・推定]`: 700℃析出率 $X = 1-\exp(-t/220\,\text{min})$、Ms校正 $M_s = -25 - 210(C_\text{m}-0.30)$ ℃、力学的Ms低下 $-0.04\,\text{K/MPa}\times\Delta\sigma_\text{ppt}$、CG TEM径 6/9/14/20 nm、固溶強化 C 354・V 18.5 MPa/mass%（要原典確認）。
- **仮完成版の結論骨格**（粗大粒系列は予測）: ①単一焼鈍窓の不在 → ②Msの変化は化学的効果が支配（ピーク時効で化学+27 K・力学−12 K）→ ③DIMT開始応力は実測Msで一本の直線 $\sigma_\text{onset} \approx 990 - 19.5(M_s+65)$ MPa → ④DIMTではMsに表れない後期加速の抑制（FG1100時効材とKangの加速比1.7対2.4は既存データからの計算）→ ⑤ $\sigma_\text{onset}$–$\sigma_\text{instab}$ マップでCG-0早期破断・FG1100-0平坦部・時効による回復を統一説明。
- **既存データからの新しい計算値**: FG1100時効の析出強化 ≈ `79 MPa`（ΔYS +40 ＋ C減少による固溶強化低下 −39）、Hall–Petch（Chen式）からの差の分解（CG-0: C +67, V +14, 残差 +10 MPa）。
- **Word版**: [thesis/scripts/build_docx.js](../thesis/scripts/build_docx.js)（docx-js）で章別Markdownから生成する（`node thesis/scripts/build_docx.js ja|en 出力.docx`、出力は `thesis/build/` でコミットしない）。v0.1は日本語44ページ・英語55ページ（A4、図枠込み）。
- **分岐メモ**: 第5章末・第7章末に、Msが校正式と一致した場合／後期加速に差がない場合／時効材も早期破断した場合などの書き換え方を記載。

---

## 2. 学会発表（第192回ISIJ秋季講演大会）知見とプレゼン・スライド制作規約

### 2.1 ISIJ秋季大会の記録と本番質疑応答の要点
- **講演情報**: 日本鉄鋼協会（ISIJ）第192回秋季講演大会（秋田大学手形キャンパス、時効・析出セッション、座長：宮本吾郎 教授、15分講演＋5分討論、英語演題 *"Effect of VC Precipitates on Microstructure and Deformation Behavior in Fe-Ni-C Metastable Austenitic Steel with V Addition"*、申込分類コード：① `6070` 時効・析出［A群］→ ② `7100` 構造用鋼［B群］→ ③ `6060` 拡散・無拡散変態［A群］）。
- **学会費用・修了要件の事実関係**: 京大工学研究科の制度上の修士修了要件は「30単位＋研究論文（修士）＋審査合格」のみ。ISIJは学生会員なら講演費0円・参加費（概要集代）0円（年会費約3,000円のみ）；日本金属学会（JIMM）は登壇費0円だが学生員参加費有料（前期6,000円／後期7,000円、未納は欠講扱い）。
- **原田式「目的スライド（S5）」縦論理フロー**:
  `[背景: 準安定γ TRIP鋼の低YS課題]` ↓ `[問題: 粒微細化(Mao)や冷延(Kang)は強度上昇とDIMT抑制が不可分に結合]` ↓ `[VCの有効性: Nakama・Apple & Kraussによる微細VC強化実証]` ↓ `[未解明ギャップ: 準安定γ中でのVC分散状態とDIMTの相関は未解明]` ↓ `[本研究の目的: 二段階熱処理によるVC制御と変態・変形挙動への影響解明]`
- **本番で受けた重要質問3点（修論第6章で必ず回収する論点）**:
  1. VC周囲の**弾性応力場・ミスフィット転位**がマルテンサイト核生成・成長に果たす役割。
  2. 母相との**整合性（coherency）・析出形態**の時効段階依存性。
  3. **冷延欠陥からの析出（転位セル壁列状＋回復重畳）と無加工再結晶粒内からの析出**がDIMTに及ぼす影響の違い。

### 2.2 図表引用・フォント統一・`pptxgenjs` 自動ビルド規約
- **文献引用フォーマット（巻止め方式）と帰属プレフィックス**:
  - 書式：`著者 et al., 略誌名 巻 (出版年).`（修論本文は番号引用、スライドは右下小文字表記）。
  - プレフィックス：無改変転載＝`courtesy of`、色調・強調改変＝`Adapted from`、デジタイズ再プロット＝`Replotted from / Data from`、概念参照独自作図＝`Based on`。
  - **バナナカーブ（強度–延性図）の鉄則**: 都合よくTWIP鋼を消去するとチェリーピッキングになるため、全鋼種をグレー低彩度で残した上でTRIP領域のみ高彩度強調する。またWeidner et al.（*Philos. Mag. Lett.* 94）はナノインデンテーション論文のためマクロSS模式図の出典に使わない（Mao *JMRT* 17、Harjo *Sci. Rep.* 7、Tsuchida *ISIJ Int.* 51等を使用）。
- **PowerPointフォント完全統一（Calibri / Times混入根絶）**:
  - 手動置換時は箇条書き記号（`◆` 等）の **`Wingdings` を絶対に置換対象に含めない**。
  - `.pptx` をZIP展開し、`ppt/theme/theme1.xml`・`slideMasters`・各 `slide*.xml` 内の `<a:latin>` / `<a:ea>` をXMLレベルで `Yu Gothic` / `Meiryo` へ一括置換するとマスター由来のフォント戻りを完全防止できる。ポスターは多色強調を避け **モノクロ太字（ボールド）強調＋三線表** を基本とする。
- **`pptxgenjs` スライド生成＋視覚QAパイプライン**:
  - `LAYOUT_WIDE`（`13.3" × 7.5"`）、色コードは `#` 無しの6桁HEX文字列（例：濃紺タイトルバー `"1F3864"`、緑枠ボックス、重要式ハイライト黄色、強調赤のみ）、日本語 `"Yu Gothic UI"` / `"Meiryo"`、数式 `"Cambria Math"`＋Unicode記号。
  - 生成後は必ず `soffice --headless --convert-to pdf deck.pptx` → `pdftoppm -jpeg -r 100 deck.pdf slide` で全スライド画像化し、はみ出し・重なりを目視検品する。

### 2.3 発表台本の保管場所と2026-12-04 ResearchReport ゼミの構成
- **台本の保管**: 発表台本の全文はリポジトリ直下 [台本/](../台本/README.md) に置く（ISIJ第192回秋季の最終版、12/4ゼミの詳細・網羅版）。
- **12/4ゼミ（`Sekiguchi_ResearchReport_2026-12-04.pdf`、全20枚）の論理順**:
  `溶体化条件選定（p.9）` → `γ+VC二相域1100℃焼鈍でVC含有微細再結晶材` → `700℃時効の根拠（VC固溶度は低温ほど小、ただし低すぎるとV拡散が遅い／TC準安定平衡でV約99%析出）＋700℃は平衡上グラファイトも出る温度域と明言` → `p.10 候補（VC・グラファイト・セメンタイト）をXRDで判定し「VCと推定」` → `以降はγ+VC二相の「VC含有再結晶材」として議論`。
- **質疑対策の要点**: グラファイトは最強線 `002` で判定、セメンタイトは最強線群がγ(111)・VC(111)と重なるため「重ならない中で最強」の Pbnm `(200)/(120)` で判定（[09 §3.2](./09_spring8_xrd_and_autofit.md)）。Dyson–Holmes係数の出どころとV係数の感度（[09 §2.2](./09_spring8_xrd_and_autofit.md)）。
- **最終チェックで指摘したスライド修正**（反映状況は本人確認）: p.17（85 µm）とp.20（100 µm）の粒径不一致、p.9赤破線のラベル、p.15の色とα′(110)ピーク名、p.14炭素濃度の桁（0.43/0.32）、p.19対数軸の溶体化材0分点。

---

## 3. 研究室ティータイムセミナー知見（Kim論文・Zhang論文・英語質疑）

1. **Kim et al.（*Sci. Rep.* 11, 14468：`Fe-32Mn-8.9Al-0.78C` 軽量鋼の整合 $\kappa$ 炭化物 `5–44 nm` とSASHモデル）**:
   - **高SFE（80–90 mJ/m²）なのに平面すべりが起きる転位論**: $\text{L'1}_2$ 規則構造 $(\text{Fe,Mn})_3\text{AlC}$ を通常転位 $b = a/2\langle 110\rangle$ が単独せん断すると高エネルギーの**逆位相境界（APB）**が残るため、転位は**2本組の超転位対（superdislocation pair）**として運動し、先行転位が規則相とAl–C短範囲規則（SRO）を破壊して後続転位の通過抵抗を下げる **すべり面軟化（glide plane softening, Gerold & Karnthaler機構）** により同一 `{111}` すべり面へ強く拘束される。
   - **SASHモデル**: $dL/d\varepsilon = -K_L(L - L_s),\ d\rho/d\varepsilon \propto 1/(bL)$（原著Table 1の $L_0, L_s = 1\times 10^7\text{ m}$ は $10^{-7}\text{ m}$ のマイナス符号誤植、本文「293℃」は `293 K` の誤植）。
   - **本研究VCとの決定的な違い**: Kimの整合せん断型 $\kappa$ 炭化物（安定 $\gamma$ 母相）に対し、本研究のVCは格子ミスフィット約15.6%の非整合/半整合Orowan迂回型粒子かつ準安定 $\gamma$ 母相（DIMT随伴）であるため、SASHモデルをそのまま本研究へ適用してはならない。
2. **Zhang et al.（3DAP・TEM・Ashby–Orowan評価）での原著検閲教訓**:
   - `923 K × 0.06 ks (60 s)` 試料 `Fig. 1(a)` についてAIが「急冷によるフェライト＋マルテンサイト混合組織」と推測補完したハルシネーションを原著本文精読で摘発（Route 1にマルテンサイト記述は皆無）。**論文紹介・執筆では「原著が明記している事実」と「発表者自身の推論」を台本上でも明確に切り分ける**。
3. **セミナー英語質問テンプレート例**:
   - マルエージング鋼の $\omega$ 相（shear collapse変位型）が転位線上に整列する理由への質問：
     `"I got the impression that ω could be dispersed homogeneously, since it forms by shear collapse rather than nucleation and growth. Why are the particles in Slide 12 aligned along dislocations?"`
