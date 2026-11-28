# Fe-24Ni-0.5C-0.8V 修士研究ナレッジベース — ドキュメント目次・ルーティング・正準事実表

本 `docs/` ディレクトリは、京都大学大学院工学研究科 材料工学専攻 構造物性学研究室（辻伸泰 教授）における関口恒輝の修士論文研究 **「準安定オーステナイト `Fe-24Ni-0.5C-0.8V` 鋼におけるVC析出状態が変形誘起マルテンサイト変態（DIMT）挙動と強度–延性バランスに及ぼす影響」** の全知見・実験データ・解析手順（SOP）・スクリプト・理論導出を、AIおよび研究者が即座に参照・更新できるようテーマ別に構造化した **Single Source of Truth（唯一の情報源）** である。

---

## 1. タスク別ドキュメント・ルーティング表（Progressive Disclosure）

AIエージェントはコンテキスト節約と正確性維持のため、全ファイルを一括読込せず、議論・作業のテーマに対応するファイルを選択的に読み込むこと。

| 番号 | ファイル | 主な収録内容・AIが読むべき場面 |
| :---: | :--- | :--- |
| **01** | [01_overview_and_alloy_design.md](./01_overview_and_alloy_design.md) | 研究目的・独自性3本柱、実測化学組成と厳密質量収支（wt%↔at%・母相0.321 wt%C）、V選定4軸根拠とNakama論文防御、5つのDIMT競合機構、「機械的安定化」の因果定義、先行研究ベンチマーク（Kang・Mao・Chen・Apple & Krauss・Maki等） |
| **02** | [02_thermocalc_and_phase_equilibria.md](./02_thermocalc_and_phase_equilibria.md) | **Thermo-Calc操作手順**（Property Diagram・`GRAPHITE`/`BCC_A2` Suspend・`NP`/`VM` 体積分率式・`FCC_A1#2` 2副格子組成検証）、VCソルバス（~1210℃）とV偏析62℃分裂、SEM-EDX Ni代理指標、黒鉛共析域、VC拡散溶解速度 vs 粒成長速度 |
| **03** | [03_annealing_recrystallization_and_furnace.md](./03_annealing_recrystallization_and_furnace.md) | 「単一焼鈍窓不在」の発見と3温度領域（`≤1100℃` / `1125–1230℃` / `≥1250℃`）、全プロセス試行錯誤史（溶体化出発棄却・二段焼鈍打切り→2系列確立）、冷延物理と脱炭切り代、**TG-2250垂直炉1D伝熱解析と `heatup.py` 全文コード**、操炉二重ゲート、セラミック炉心管 |
| **04** | [04_aging_kinetics_and_decarburization.md](./04_aging_kinetics_and_decarburization.md) | 時効温度窓の速度論、**溶体化材HV1時効硬化曲線実測データと700℃ピーク予測（~300 min・330 HV）**、析出完了3段判定、ソルトバス運用SOP（束ね・銅箔禁忌）、真空時効・石英管封入、脱炭3律速理論と **「塩浴脱炭はほぼ無視可能」到達見解・審査防御検証法** |
| **05** | [05_sample_prep_polishing_and_cutting.md](./05_sample_prep_polishing_and_cutting.md) | **評価目的別の最終仕上げマトリクス**、低温電解研磨バースト変態（不慮のMsプローブ）と**室温電解研磨SOP（18–20 V×20 s・ASTM E1558診断）**、バルク中央HV1効率化運用、**実験室XRD粗大粒前処理（10–20 µm圧縮残留応力層除去）**、SiC番手別除去配分、ワイヤEDM端面研磨SOP |
| **06** | [06_microstructure_bse_edx_tem.md](./06_microstructure_bse_edx_tem.md) | SEM-BSE加速電圧4セット、白黒粒子・固相黒鉛識別、**ImageJ自動解析マクロ＆Python全文コード＋Krita/液タブ手動ブラインドセグメンテーション全工程SOP**、Delesse/Holmes投影重なり補正、定量値の世代変遷と確定値、SEM-EDX統計スポット分析、TEM優先順位（時効材2本最優先） |
| **07** | [07_ebsd_oim_protocol.md](./07_ebsd_oim_protocol.md) | EBSD照射条件・ステップサイズ基準、**TSL OIM Analysis実務操作マニュアル**（Σ3双晶 `<111>/60°/5°` 除外と `Recalculate`、`Absolute` 小粒子フィルタとグレーアウト解除、旧Genesis版 `Partition: GOS <= 2` 再結晶率算出、`Grain Dilation`）、過去粒径データ監査、破断/中断材 $\alpha'$ 定量3重担保 |
| **08** | [08_mechanical_testing_excel_origin_dic.md](./08_mechanical_testing_excel_origin_dic.md) | 引張試験片規格（$L_0=7.5\text{ mm}$・Considère一様伸び比較）、初期50 MPaプラトー解消予荷重SOP、島津くさび治具取外し安全手順、全条件力学ベンチマーク表、650 MPa早期破断モデル、ビッカース硬さ規格・圧痕歪み検証、**【完全手順書】Excel加工硬化率自動計算テンプレート全数式＆Python生成コード、Origin日本語版（2軸グラフ・Layer 2追加・SG平滑微分・対数軸 `t=0`・エラーバー・凡例・デジタイザ＆Mao曲線比較）、VIC-2D（DIC）手順** |
| **09** | [09_spring8_xrd_and_autofit.md](./09_spring8_xrd_and_autofit.md) | SPring-8 BL13XU光学系・`L≈0.72 m` MYTHEN受光角 `0.6°` と粒統計、盲点窓 `13.5–15.9°`、9ピーク最小二乗格子定数（`3.5926→3.5882 Å`）と**V無し実測検量線による平衡仮定不要の3段階母相C推定法（`0.42→0.31 mass%`）**、**Baker標準値からの静的4本VC完全同定**、異相・$\lambda/3$ 高調波帰属、R値法理論とCromer–Mann Pythonコード、1050フレーム $f_{\alpha'}(t)$ と変形帯通過証明、**同族反射比による装置強度応答診断**、原田スクリプト11バグ修正・`XRD AutoFit Studio`（および `physics_analyzer.py` 1.36倍原因） |
| **10** | [10_thesis_blueprint_and_presentations.md](./10_thesis_blueprint_and_presentations.md) | 修論の主比較軸（1100℃ SPring-8 vs Kang）と補強軸（粗大粒700℃ピーク時効系）、**修士論文全7章詳細構成と頁数試算**、副査面談設計、第192回ISIJ秋季大会発表・質疑応答、バナナカーブ・引用ルール・PPTX XMLフォント統一＆`pptxgenjs` パイプライン、ティータイムセミナー（Kim κ炭化物SASHモデル・Zhang原著検証・英語質疑） |
| **11** | [11_solid_state_physics_and_coursework.md](./11_solid_state_physics_and_coursework.md) | ゼミ講義資料『金属材料の格子欠陥と転位』（全22枚スライド理論導出・約9万字教科書構成）および大学院講義課題解答集（方位回転行列・Σ3・N-W 12 / K-S 24バリアント、`⟨100⟩` デンドライト優先凝固、常温FCCひずみ速度依存性、石英vdW吸着臨界半径、RPA磁化率とStoner条件、ステンレス鋼・腐食電析） |
| **12** | [12_changelog_and_open_tasks.md](./12_changelog_and_open_tasks.md) | 修論完成に向けた未完了実験・解析タスクリスト（優先順位付き）およびAIによるドキュメント更新履歴ログ |

---

## 2. 新旧矛盾解消マスターテーブル（最新到達見解の正準化）

過去チャットや旧メモリの仮説のうち、その後の実験・再測定・原典確認によって覆された項目は以下の通り**最新見解（右列）を正**とする。古い記述を根拠に議論・設計してはならない。

| 論点 | 棄却・訂正された旧見解（使用禁止） | 確定している最新到達見解（正準仕様） | 参照先 |
| :--- | :--- | :--- | :---: |
| **① ソルトバス時効の脱炭と内部 $\alpha'$** | 開放塩浴では拡散律速 $\sqrt{Dt}$ で深く脱炭し、700℃時効断面の $\alpha'$ は脱炭起因である | **断面全域の $\alpha'$ は $-20\text{〜}-30^\circ\text{C}$ 低温電解研磨による冷却バースト変態が原因**（室温電解研磨で完全消失）。清浄中性塩浴での実効脱炭は極めて浅く（$\Delta C_s \le 0.02\text{ wt\%}$）、両面120–150 µm研磨材はTD面BSEでも旧表面側 $\alpha'$ 皆無・1100℃+600min材の+150 MPa UTS増も表層効果では説明不能。**本人・辻教授とも「塩浴脱炭はほぼ無視可能」で一致**（審査防御のみTD断面OPS＋EBSD相マップ等で確認） | [04](./04_aging_kinetics_and_decarburization.md)<br>[05](./05_sample_prep_polishing_and_cutting.md) |
| **② 電解研磨温度とHV1/XRD仕上げ** | 電解研磨は `-15〜-25℃`（または室温 `4–8 V`）で行い、硬さ測定面は全てOPS仕上げ必須 | 準安定 $\gamma$・時効材の低温電解研磨は冷却変態を招くため禁止し、**室温 `18–20 V × 20 s`（CV電流上限開放）** に統一。端部硬さ・BSE・時効材EBSDはOPS必須だが、**多条件のバルク中央HV1測定は「治具水平機械研磨→室温電解研磨→試料中央測定」** で効率化する。**実験室XRDは室温電解研磨2–3回反復で `10–20 µm以上`（圧縮残留応力層込み）を除去** する | [05](./05_sample_prep_polishing_and_cutting.md) |
| **③ 結晶粒径・VC定量値の世代** | 旧手計算値（800/900/1000℃粒径 `1.1/1.7/4.8 µm`、$f_{\text{VC}}=0.85/1.00/1.10\%$；1100℃ `6.7–10 µm` または高倍視野限定 `3.9/3.2 µm`） | Σ3双晶除外・数平均ECDで **800℃＝未再結晶、900℃＝`1.1 µm`、1000℃＝`1.4 µm`**、**1100℃系列（まま〜時効）＝低倍再測定 `約6 µm（5.9–6.4 µm）`**、**80%CR+1250℃×2min＝`約80–100 µm`**。900/1000℃のBSE析出物値はISIJ版（`100–120 nm, 0.96%` / `140 nm, 1.1%` ※脱出深さ投影による1.5–1.6倍過大評価留保付）を参照 | [06](./06_microstructure_bse_edx_tem.md)<br>[07](./07_ebsd_oim_protocol.md) |
| **④ 母相固溶C濃度の決定法** | Dyson–Holmes文献式への格子定数直接代入（添加C量0.49%を超過）、またはTC平衡仮定のみ | 研究室保有V無し `Fe-24Ni-0.3C〜1.0C` 4点実測検量線 `a [Å] = 3.5793 + 0.0322[C]`（傾き `0.032` がDyson–Holmes `0.033` と一致、切片 `+0.006 Å` オフセットを特定）＋物質収支＋SPring-8 $\Delta a = -0.0044\,\text{\AA}$ の3段階法により、平衡仮定不要で **1100℃焼鈍まま `約0.42 mass%（0.40–0.45）` → 700℃×10h時効 `約0.31 mass%（0.30–0.32）`** と確定 | [09](./09_spring8_xrd_and_autofit.md) |
| **⑤ 出発材と修論比較の主軸** | 1250℃×30min溶体化材（Route B）や二段焼鈍材を出発材とする案、または粗大粒で700–850℃多温度を同列展開 | 溶体化材（多結晶条件不成立）と二段焼鈍（秒単位窓不在）は棄却。**主比較軸は「1100℃細粒系（SPring-8）vs Kang V-free材（SPring-8）」**、**補強軸は「80%CR+1250℃×2min粗大粒（~100 µm）への700℃ピーク時効（~300 min）系列（引張＋EBSD＋実験室XRD）」** に集中 | [03](./03_annealing_recrystallization_and_furnace.md)<br>[10](./10_thesis_blueprint_and_presentations.md) |
| **⑥ 引張試験片寸法・900℃延性順** | 平行部ゲージ長 `10 mm` 記載；900℃+700℃時効で「長時間ほど早期破断」 | 平行部ゲージ長は **`7.5 mm` が正**（$L_0/\sqrt{A_0}$ 差があるため延性比較はConsidère一様伸びで行う）。900℃時効の延性は `100 min ≈ 600 min ＞ 300 min` の非単調挙動であり、300 minのみ全系列で低いバッチ共通欠陥疑い | [08](./08_mechanical_testing_excel_origin_dic.md) |
| **⑦ SPring-8 VC同定とカメラ長** | カメラ長 `~500 mm` 概算；`9.8°`＋`16.1°` 2本と `γ111` `internal standard` 表記；黒鉛破線 `7.02°` | 実カメラ長 **`L ≈ 0.72 m`**（受光角 `~0.6°`、1ピーク寄与数十粒）。Baker標準値 `a = 0.4154 nm` に基づく **静的4本ピーク（`VC 111, 220, 311, 420`）の非循環完全同定** を達成（$\gamma 111$ は **`internal reference`** 表記、黒鉛 `002` は **`7.06°`**、`7.29/9.59/10.78°` はSi(333) $\lambda/3$ 高調波） | [09](./09_spring8_xrd_and_autofit.md) |
| **⑧ SPring-8 $f_{\alpha'}$ とアプリ値** | 単一の相分率数値のみを絶対視、または `physics_analyzer.py` 出力 `0.308` をそのまま採用 | 同族反射比 `(I/R)_γ111/(I/R)_γ222 = 4.5–5.9 ≠ 1` により**角度依存の装置強度応答未校正**を検出済。ピーク選択規約を明記して併記（全ピークv2［`BCC200=0` 分母算入］`0.197–0.202`、Kang同一5γ/4α'直接fit `0.320–0.322`、`fcc111/bcc110` 除外 `0.570`；`physics_analyzer.py` の1.36倍乖離は `BCC200=0` 除外＋簡易散乱因子 `26·exp(−3.5s²)` が原因）。Kang比較も「VCによる抑制の可能性を示唆（粒径・BL差は未分離）」と保守記述 | [09](./09_spring8_xrd_and_autofit.md) |
| **⑨ 加工硬化率 $\theta$ の平滑化** | 生データ直接差分（$\theta<0$ スパイク発散）、またはExcel平滑化後にOrigin SGを重ねる二重平滑化 | **①Excel完結方式**（`Δε=0.001` 等間隔ビン平均＋半幅 `n=20`［窓幅 `0.04`］中心差分 → Originは描画のみ）または **②Origin微分方式**（Excel等間隔リサンプル `I, J` 列のみ → Origin `解析 > 数学 > 微分` SG次数2・窓31–51点を1回のみ適用）の**どちらか一方のみ**を使用する | [08](./08_mechanical_testing_excel_origin_dic.md) |
