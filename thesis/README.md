# thesis/ — 修士論文原稿（日本語・英語）

修士論文の原稿。2026-12-04 時点の実測データに、今後の実験結果の予測を加えて全章を書いてある。体裁と章立ては研究室の先行修論（Kang 2022。PDFはClaudeプロジェクトの資料にある）に合わせた。実験が進むたびに【予測】の値を実測値に置き換え、[予測値台帳](./predictions_ledger.md) の分岐メモに従って考察と結論を書き換えながら完成させる。

## ファイル構成

| | 日本語 | English |
| :--- | :--- | :--- |
| 表紙の記載事項・要旨 | [ja/00_front_matter.md](./ja/00_front_matter.md) | [en/00_front_matter.md](./en/00_front_matter.md) |
| 第1章 背景と目的 | [ja/01_introduction.md](./ja/01_introduction.md) | [en/01_introduction.md](./en/01_introduction.md) |
| 第2章 実験方法 | [ja/02_methods.md](./ja/02_methods.md) | [en/02_methods.md](./en/02_methods.md) |
| 第3章 実験結果（3.1 熱力学計算と焼鈍組織／3.2 微細粒材／3.3 粗大粒材） | [ja/03_results.md](./ja/03_results.md) | [en/03_results.md](./en/03_results.md) |
| 第4章 考察 | [ja/04_discussion.md](./ja/04_discussion.md) | [en/04_discussion.md](./en/04_discussion.md) |
| 第5章 結論（今後の課題を含む） | [ja/05_conclusions.md](./ja/05_conclusions.md) | [en/05_conclusions.md](./en/05_conclusions.md) |
| 参考文献（41件、初出順） | [ja/06_references.md](./ja/06_references.md) | [en/06_references.md](./en/06_references.md) |
| 予測値台帳・未記入項目・分岐メモ | [predictions_ledger.md](./predictions_ledger.md) | （日本語のみ） |
| 予測値の計算 | [scripts/predict_values.py](./scripts/predict_values.py) | |
| Word版の生成 | [scripts/build_docx.js](./scripts/build_docx.js) | 同左（`en` を指定） |

章立てはKang修論と同じ5章（Backgrounds and motivation／Experimental procedure／Results／Discussion／Conclusion）＋Reference。謝辞と記号表は置かない。試料記号は表2.2にある。

## 分量（2026-12-04 の版、図は高さ6〜8 cmの枠で代用）

| | 日本語版 | 英語版 | Kang修論（2022、英語） |
| :--- | :---: | :---: | :---: |
| 総頁数 | 64 | 70 | 48 |
| 前付け（表紙3頁・要旨2頁・目次3頁） | 8 | 8 | 6（目次1頁） |
| 第1章／第2章／第3章／第4章／第5章 | 9／8／20／12／3 | 10／9／22／14／3 | 4／4／19／10／2 |
| 参考文献 | 4頁（41件） | 4頁（41件） | 3頁（31件） |
| 本文の文章量（表・図・見出しを除く） | 約2.7万字 | 約1.2万語 | 約0.7万語（全体0.9万語） |
| 図／表／式 | 25／20／4 | 25／20／4 | 17（続き頁を含め約22）／1／数個 |

図の枠を実際の図（多パネル図は1頁近くになる）に置き換えると、5〜10頁ほど増える見込み。目次は3階層（Kangと同じ規則）で、見出しが多いため3頁になる。

## 数値の区分（Markdown原稿と下書き版のWordだけに表示）

| 日本語版 | 英語版 | 意味 | docs/ の区分との対応 |
| :--- | :--- | :--- | :--- |
| 【実測】 | [MEAS] | 本研究で測定済みの値 | `[実測確定]` |
| 【文献】 | [LIT] | 文献値 | `[文献確認済]` |
| 【計算】 | [CALC] | 計算・推定値 | `[計算・推定（要原典確認）]` |
| 【予測】 | [PRED] | 今後の実験の予測値（**引用不可**、必ず置き換える） | — |
| 〔要記載〕〔要確認〕 | [to be filled] [to be verified] | 装置名などの書き込み箇所、書誌情報の未確認箇所 | — |

提出版のWordでは、これらの区分タグと〔〕の注記を自動で取り除く。そのため、〔〕は文の途中に置いても、取り除いたあとで文が成り立つように書く（例：「透過電子顕微鏡〔要記載：装置名〕を用い、」）。表2.3の ◎（今後実施）は提出版では ○ になる。

## 図の表し方

図は、太字の図番号とキャプションの下に、パネルごとの四角（表のセル）を置き、軸・データ・注記を文章で指定している。Wordでは実際の図に近い高さの枠になる。実際の図を作ったら、その枠を画像に置き換える。

## Word版の生成

```bash
# 提出版（Kang修論の体裁。区分タグと〔〕注記は消える）
node thesis/scripts/build_docx.js ja thesis/build/修士論文_日本語.docx
node thesis/scripts/build_docx.js en thesis/build/Master_thesis_English.docx
# 下書き版（区分タグを色分け、〔〕注記を黄色で残す。頁の上に凡例）
node thesis/scripts/build_docx.js ja thesis/build/修士論文_下書き.docx --draft
```

- 体裁：A4、上下左右30 mm、本文 Times New Roman（和文は游明朝）11 pt・行送り27 pt、章見出し16 pt・節見出し12 pt（太字）、頁番号は表紙から通しで下中央に「-n-」。表紙（修士学位論文・題目・指導教員・研究科・氏名）、提出年月と調査委員、署名欄の3頁の後に要旨と目次を置く。図は「Figure n.m:」（日本語版は「図n.m：」）を図の下に、表は「Table n.m:」を表の上に置き、本文中の図番号は太字の「Fig. n.m」にする（Kang修論と同じ）。
- 目次：LibreOffice（`soffice`）があれば、一度組版して見出しの頁を調べ、目次に頁番号を書き込む（2パス）。LibreOfficeがない環境では頁番号が空欄の目次になるので、Wordで開いて目次を右クリック→「フィールド更新」→「目次をすべて更新する」。サンドボックスなどで `soffice` を直接起動できない場合は、環境変数 `SOFFICE_CMD`（例 `python3 /path/to/soffice.py`）で起動コマンドを指定する。`--no-paginate` で2パスを省略できる。
- 表紙の題目・氏名・提出年月などは `00_front_matter.md` の「表紙」（英語版は Title page）の各行から読む。
- 数式は上付き・下付き文字のテキストで、Wordの数式オブジェクトではない。
- 出力先の `thesis/build/` はコミットしない（`.gitignore` 済み）。

## 実験後の更新手順

1. 実測値を [predictions_ledger.md](./predictions_ledger.md) の「実測値」欄に記入する。
2. 仮定（析出の進み方、TEM粒径など）が実測と違えば、[scripts/predict_values.py](./scripts/predict_values.py) の INPUT を直して再実行し、まだ測っていない値を更新する（`python thesis/scripts/predict_values.py`）。
3. 本文（日英とも）の【予測】を実測値に置き換え、区分を【実測】に変える。日英で同じ箇所を直す。
4. 結果が予測と違う場合は、台帳 §5 の分岐メモに従って考察（第4章）と結論（第5章）を書き換える。
5. 図・表・式・節の番号や参考文献を足したら、番号と本文中の参照を合わせる。参考文献は初出順の番号で、Kang修論と同じ書式（著者. "題目." 誌名 巻.号 (年): 頁.）にする。
6. 新しい実測値は `docs/` の該当ファイルにも反映する（[CLAUDE.md](../CLAUDE.md) §4）。数値の正本は `docs/` であり、修論本文と食い違わないようにする。
7. Word版を再生成し、目次の頁番号と図・表の位置を確認する。

## 物語の骨格（何を主張する修論か）

1. 本合金では「微細粒＋VC固溶」の組織は作れない（3.1節・4.1節、実質的な発見）。
2. VCの析出は、母相Cを消費する化学的効果と、母相を強化する力学的効果を同時にもつ。$M_s$ の変化は化学的効果が支配的で、力学的効果はピーク時効でその約半分（3.3.5節・4.4節）。
3. DIMTの開始は実測の $M_s$ で一つの関係に整理でき、粒径や系列によらない（4.5節）。
4. DIMTでは、$M_s$ に表れない力学的効果として、後期の自己促進的な変態の加速が抑えられる（3.2.5節・3.3.7節・4.3節・4.6節）。
5. DIMT開始応力と塑性不安定応力の大小で、早期破断・応力平坦部・時効による延性回復を統一的に説明できる（4.7節）。

このうち2〜5の粗大粒系列の部分は【予測】に基づく。特に2と4は、DSCの $M_s$ と中断試験のEBSDの結果しだいで書き換わる。
