# thesis/ — 修士論文原稿（日本語・英語）

題目は「V添加Fe-Ni-C準安定オーステナイト鋼の変形挙動に及ぼすVC析出の影響」（Effect of VC precipitation on deformation behavior of V-added Fe-Ni-C metastable austenitic steel）。2026-12-22 時点の実測データで書き、まだない結果は予測で補ってある。体裁と章立ては研究室の先行修論（Kang 2022。PDFはClaudeプロジェクトの資料にある）に合わせた。実験が進むたびに【予測】の値を実測値に置き換え、[予測値台帳](./predictions_ledger.md) の分岐メモに従って考察と結論を直す。

## ファイル構成

| | 日本語 | English |
| :--- | :--- | :--- |
| 表紙の記載事項・要旨 | [ja/00_front_matter.md](./ja/00_front_matter.md) | [en/00_front_matter.md](./en/00_front_matter.md) |
| 第1章 緒言 | [ja/01_introduction.md](./ja/01_introduction.md) | [en/01_introduction.md](./en/01_introduction.md) |
| 第2章 実験方法 | [ja/02_methods.md](./ja/02_methods.md) | [en/02_methods.md](./en/02_methods.md) |
| 第3章 実験結果（3.1 焼鈍組織と試料の選定／3.2 溶体化材の時効硬化と $M_s$／3.3 粗大粒材／3.4 微細粒材） | [ja/03_results.md](./ja/03_results.md) | [en/03_results.md](./en/03_results.md) |
| 第4章 考察 | [ja/04_discussion.md](./ja/04_discussion.md) | [en/04_discussion.md](./en/04_discussion.md) |
| 第5章 結論（今後の課題は4.7節） | [ja/05_conclusions.md](./ja/05_conclusions.md) | [en/05_conclusions.md](./en/05_conclusions.md) |
| 参考文献（40件、初出順） | [ja/06_references.md](./ja/06_references.md) | [en/06_references.md](./en/06_references.md) |
| 予測値台帳・未記入項目・分岐メモ | [predictions_ledger.md](./predictions_ledger.md) | （日本語のみ） |
| 予測値の計算 | [scripts/predict_values.py](./scripts/predict_values.py) | |
| 模式図・データ図の生成 | [scripts/make_figures.py](./scripts/make_figures.py)（データは [data/](./data/cg_aged_work_hardening.csv)） | 同左（図中の文字は英語で共通） |
| Word版の生成 | [scripts/build_docx.js](./scripts/build_docx.js) | 同左（`en` を指定） |

章立てはKang修論と同じ5章（緒言／実験方法／実験結果／考察／結論）＋参考文献。謝辞と記号表は置かない。試料記号は表2.2にある。

## 分量（2026-12-22 の版。未挿入の図は高さ6〜8 cmの枠）

| | 日本語版 | 英語版 | Kang修論（2022、英語） |
| :--- | :---: | :---: | :---: |
| 総頁数 | 56 | 58 | 48 |
| 前付け（表紙3頁・要旨2頁・目次2頁） | 7 | 7 | 6（目次1頁） |
| 第1章／第2章／第3章／第4章／第5章 | 6／9／18／10／2 | 6／10／18／11／2 | 4／4／19／10／2 |
| 参考文献 | 4頁（40件） | 4頁（40件） | 3頁（31件） |
| 図／表／式 | 25／18／6 | 25／18／6 | 17（続き頁を含め約22）／1／数個 |

2026-12-04 の版（日本語64頁、英語70頁）から、第1章・第4章の重複と、根拠の弱い予測に頼る議論を削って短くした。図の枠を実際の図（多パネル図は1頁近くになる）に置き換えると、5〜10頁増える見込み。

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

図は、太字の図番号とキャプションの下に、パネルごとの四角（表のセル）を置き、入れる図の内容を文章で書いてある。Wordでは実際の図に近い高さの枠になる。

- **スクリプトで作る図**（図1.3、2.1、2.2、2.4、3.3、3.9、4.1、4.2、4.3）：図ブロックの `<!-- image: fig2_1 150 -->`（名前と幅mm）を見て、`thesis/build/figures/` のPNGを貼り込む。図を直すときは [scripts/make_figures.py](./scripts/make_figures.py) を編集して再実行する。引張試験片の寸法は `SPECIMENS` の値で決まる。掴み部の幅・長さと肩の半径は記録がないので、形だけを描いて数字は入れていない（図面で確認したら `show` に加える）。
- **本人の図を入れる箇所**：同じフォルダにPNGを置き、図ブロックに同じ形のコメントを書けば枠と置き換わる。一覧は [予測値台帳](./predictions_ledger.md) §5。SPring-8の図（図2.3）は本人の資料の図を使う。

## Word版の生成

```bash
# 図を作る（最初と、図を直したとき）
python thesis/scripts/make_figures.py
# 提出版（Kang修論の体裁。区分タグと〔〕注記は消える）
node thesis/scripts/build_docx.js ja thesis/build/修士論文_日本語.docx
node thesis/scripts/build_docx.js en thesis/build/Master_thesis_English.docx
# 下書き版（区分タグを色分け、〔〕注記を黄色で残す。頁の上に凡例）
node thesis/scripts/build_docx.js ja thesis/build/修士論文_下書き.docx --draft
# 途中の章まで（例：第2章 実験方法まで。文献はその範囲で引用した分だけになる。--draft と併用できる）
node thesis/scripts/build_docx.js ja thesis/build/修士論文_第2章まで.docx --until 2
# 未実施の実験を「予定」と書いた版（先生に見せる途中稿など。--until と併用できる）
node thesis/scripts/build_docx.js ja thesis/build/修士論文_第2章まで_予定表記.docx --until 2 --planned
```

- 体裁：A4、上下左右30 mm、本文 Times New Roman（和文は游明朝）11 pt・行送り27 pt、章見出し16 pt・節見出し12 pt（太字）、頁番号は表紙から通しで下中央に「-n-」。表紙（修士学位論文・題目・指導教員・研究科・氏名）、提出年月と調査委員、署名欄の3頁の後に要旨と目次を置く。図は「Figure n.m:」（日本語版は「図n.m：」）を図の下に、表は「Table n.m:」を表の上に置き、本文中の図番号は太字の「Fig. n.m」にする（Kang修論と同じ）。
- 目次：LibreOffice（`soffice`）があれば、一度組版して見出しの頁を調べ、目次に頁番号を書き込む（2パス）。LibreOfficeがない環境では頁番号が空欄の目次になるので、Wordで開いて目次を右クリック→「フィールド更新」→「目次をすべて更新する」。サンドボックスなどで `soffice` を直接起動できない場合は、環境変数 `SOFFICE_CMD`（例 `python3 /path/to/soffice.py`）で起動コマンドを指定する。`--no-paginate` で2パスを省略できる。
- 表紙の題目・氏名・提出年月などは `00_front_matter.md` の「表紙」（英語版は Title page）の各行から読む。
- 別行立ての数式はWordの数式オブジェクト、本文中の記号は上付き・下付き文字のテキスト。LibreOfficeで数式を表示するには `libreoffice-math` が要る（Wordでは不要）。
- 未実施の実験は、原稿に `{{実施後の文 ⇒ 予定の文}}` と両方書いてある。提出版は左側、`--planned` と下書き版は右側を使う（表2.3の◎も、提出版では○になる）。**実験が終わったら `{{ }}` を外して左側の文だけを残す。** 今あるのは第2章だけで、第3章以降の予測値は `--planned` でも「予定」にはならない。
- 出力先の `thesis/build/` はコミットしない（`.gitignore` 済み）。

## 実験後の更新手順

1. 実測値を [predictions_ledger.md](./predictions_ledger.md) の「実測値」欄に記入する。
2. 仮定（析出の進み方、TEM粒径など）が実測と違えば、[scripts/predict_values.py](./scripts/predict_values.py) の INPUT を直して再実行し、まだ測っていない値を更新する（`python thesis/scripts/predict_values.py`）。
3. 本文（日英とも）の【予測】を実測値に置き換え、区分を【実測】に変える。日英で同じ箇所を直す。
4. 結果が予測と違う場合は、台帳 §6 の分岐メモに従って考察（第4章）と結論（第5章）を書き換える。
5. 図・表・式・節の番号や参考文献を足したら、番号と本文中の参照を日英とも合わせる。参考文献は初出順の番号で、Kang修論と同じ書式（著者. "題目." 誌名 巻.号 (年): 頁.）にする。
6. 新しい実測値は `docs/` の該当ファイルにも反映する（[CLAUDE.md](../CLAUDE.md) §4）。数値の正本は `docs/` であり、修論本文と食い違わないようにする。
7. Word版を再生成し、目次の頁番号と図・表の位置を確認する。

## 物語の骨格（何を主張する修論か）

問い：VCの析出は、準安定オーステナイト鋼の降伏・加工硬化・塑性不安定・破断をどう変えるか。

1. **材料を選ぶ**（3.1・4.1節）：微細粒でVCが固溶した組織は作れない。そのため、VCがほぼ固溶した粗大粒材と、VCを含む微細粒材の二つを使う。
2. **時効で母相に何が起こるかを測る**（3.2・4.2節、溶体化材）：硬さは300 minでピーク、$M_s$ は300 minで飽和。$M_s$ の上昇（+40 K）は母相Cの低下でほぼ説明できる。300 min材と600 min材は「母相Cがほぼ同じで、VCの分散だけが違う組」になる。
3. **引張挙動の変化**（3.3・4.3・4.4節、粗大粒材）：降伏応力 +約450 MPa、早期の破断がなくなる。DIMTによる加工硬化が顕著になる真応力は時効の前後で大きくは変わらず（約880〜990 MPa）、時効材は強化により小さいひずみ（$\varepsilon$ ≈ 0.1）でその応力に達する。
4. **分散状態の影響**（4.5節）：母相Cと降伏応力がほぼ同じ300 min材と600 min材で、加工硬化率が違う（可能性の指摘）。
5. **DIMTを直接測って確かめる**（3.4・4.6節、微細粒材とV無し材）：母相Cをそろえると、真ひずみ0.4まで $\alpha'$ 分率はほぼ同じ。その後の差はVCの力学的効果の可能性を示すにとどめる。

題目を「変形挙動」としたのは、DIMTへの影響で確実に示せるのが母相Cを通じた化学的効果に限られるため。力学的効果は「可能性」と書き、主張の柱にしない。
