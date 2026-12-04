# thesis/ — 修士論文 仮完成版（日本語・英語）

2026-12-04 時点の実測データに、今後の実験結果の予測を加えて書いた修士論文の仮完成版。実験が進むたびに【予測】の値を実測値に置き換え、分岐メモに従って結論を書き換えながら完成させる。

## ファイル構成

| | 日本語 | English |
| :--- | :--- | :--- |
| 前付け（要旨・目次・記号・試料記号） | [ja/00_front_matter.md](./ja/00_front_matter.md) | [en/00_front_matter.md](./en/00_front_matter.md) |
| 第1章 序論 | [ja/01_introduction.md](./ja/01_introduction.md) | [en/01_introduction.md](./en/01_introduction.md) |
| 第2章 実験方法 | [ja/02_methods.md](./ja/02_methods.md) | [en/02_methods.md](./en/02_methods.md) |
| 第3章 組織制御の制約 | [ja/03_process_constraint.md](./ja/03_process_constraint.md) | [en/03_process_constraint.md](./en/03_process_constraint.md) |
| 第4章 微細粒系列（FG） | [ja/04_fine_grained.md](./ja/04_fine_grained.md) | [en/04_fine_grained.md](./en/04_fine_grained.md) |
| 第5章 粗大粒系列（CG） | [ja/05_coarse_grained.md](./ja/05_coarse_grained.md) | [en/05_coarse_grained.md](./en/05_coarse_grained.md) |
| 第6章 総合考察 | [ja/06_discussion.md](./ja/06_discussion.md) | [en/06_discussion.md](./en/06_discussion.md) |
| 第7章 結論 | [ja/07_conclusions.md](./ja/07_conclusions.md) | [en/07_conclusions.md](./en/07_conclusions.md) |
| 謝辞・参考文献 | [ja/08_references.md](./ja/08_references.md) | [en/08_references.md](./en/08_references.md) |
| 予測値台帳 | [predictions_ledger.md](./predictions_ledger.md) | （日本語のみ） |
| 予測値の計算 | [scripts/predict_values.py](./scripts/predict_values.py) | |
| Word版の生成 | [scripts/build_docx.js](./scripts/build_docx.js) | 同左（`en` を指定） |

分量の目安（v0.1）：日本語版の本文は約3.7万字（表と図の枠を除く）、英語版は約2万語（表・図の枠を含む）。図25枚、表19枚。

## 数値の区分

| 日本語版 | 英語版 | 意味 | docs/ の区分との対応 |
| :--- | :--- | :--- | :--- |
| 【実測】 | [MEAS] | 本研究で測定済みの値 | `[実測確定]` |
| 【文献】 | [LIT] | 文献値 | `[文献確認済]` |
| 【計算】 | [CALC] | 計算・推定値 | `[計算・推定（要原典確認）]` |
| 【予測】 | [PRED] | 今後の実験の予測値（**引用不可**、必ず置き換える） | — |
| 〔要記載〕〔要確認〕 | [to be filled] [to be verified] | 装置名などの書き込み箇所、書誌情報の未確認箇所 | — |

## 図の表し方

図は、太字の図番号とキャプションの下に、パネルごとの四角（表のセル）を置き、軸・データ・注記を文章で指定している。実際の図を作ったら、その枠を画像に置き換える。Word化するときは、枠の文章を図の作成指示として使う。

## 実験後の更新手順

1. 実測値を [predictions_ledger.md](./predictions_ledger.md) の「実測値」欄に記入する。
2. 仮定（析出の進み方、TEM粒径など）が実測と違えば、[scripts/predict_values.py](./scripts/predict_values.py) の INPUT を直して再実行し、まだ測っていない値を更新する（`python thesis/scripts/predict_values.py`）。
3. 本文（日英とも）の【予測】を実測値に置き換え、区分を【実測】に変える。日英で同じ箇所を直す。
4. 結果が予測と違う場合は、第5章末と第7章末の「分岐メモ」に従って考察と結論を書き換える。
5. 新しい実測値は `docs/` の該当ファイルにも反映する（[CLAUDE.md](../CLAUDE.md) §4）。数値の正本は `docs/` であり、修論本文と食い違わないようにする。
6. Word版が必要なときは、Markdownを直した後に再生成する（出力先の `thesis/build/` はコミットしない）。
   ```bash
   node thesis/scripts/build_docx.js ja thesis/build/修士論文_仮完成版_日本語.docx
   node thesis/scripts/build_docx.js en thesis/build/Master_thesis_draft_English.docx
   ```
   体裁：A4・左余白30 mm、本文 游明朝11 pt（英語版 Times New Roman 12 pt）、見出し 游ゴシック、前付けはローマ数字・本文はアラビア数字のページ番号、1ページ目に数値区分の色の凡例（提出前に削除）。【予測】赤・【実測】青・【計算】緑・【文献】紫、〔要記載〕〔要確認〕は黄色マーカー。図の枠は点線の表、数式は上付き・下付き文字のテキスト（Wordの数式オブジェクトではない）。目次は自動目次で、開いたときにフィールド更新が必要。

## 物語の骨格（何を主張する修論か）

1. 本合金では「微細粒＋VC固溶」の組織は作れない（第3章、実質的な発見）。
2. VCの析出は、母相Cを消費する化学的効果と、母相を強化する力学的効果を同時にもつ。$M_s$ の変化は化学的効果が支配的で、力学的効果はピーク時効でその約半分（第5章）。
3. DIMTの開始は実測の $M_s$ で一つの関係に整理でき、粒径や系列によらない（第6章）。
4. DIMTでは、$M_s$ に表れない力学的効果として、後期の自己促進的な変態の加速が抑えられる（第4・5・6章）。
5. DIMT開始応力と塑性不安定応力の大小で、早期破断・応力平坦部・時効による延性回復を統一的に説明できる（第6章）。

このうち2〜5の粗大粒系列の部分は【予測】に基づく。特に2と4は、DSCの $M_s$ と中断試験のEBSDの結果しだいで書き換わる。
