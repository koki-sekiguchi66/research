# 台本

学会・ゼミ発表の台本（読み上げ原稿）を置くディレクトリ。台本は日本語・です・ます体（[CLAUDE.md](../CLAUDE.md) §1-4）。

| ファイル | 発表 | 対応スライド | 内容 |
| :--- | :--- | :--- | :--- |
| [2026-09-25_ISIJ第192回秋季_口頭発表台本.md](./2026-09-25_ISIJ第192回秋季_口頭発表台本.md) | 日本鉄鋼協会 第192回秋季講演大会（15分＋討論5分） | `Sekiguchi_ISIJ-fall-2026_2ndRehearsal_2026-09-17.pdf`（13枚） | 本人の最終Word版台本をスライド番号に対応づけたもの。本番で受けた質問、注記、修正一覧つき |
| [2026-12-04_ResearchReport_ゼミ_詳細台本.md](./2026-12-04_ResearchReport_ゼミ_詳細台本.md) | 研究室ゼミ ResearchReport | `Sekiguchi_ResearchReport_2026-12-04.pdf`（20枚） | 時間制約なしの詳細・網羅版。各スライドの読み上げ＋質疑用の補足（根拠区分つき）、想定質問17件、本番前チェックリスト |
| [2026-12_Discussion_台本とスライド構成案.md](./2026-12_Discussion_台本とスライド構成案.md) | 研究室 Discussion（2026年12月、日付・持ち時間は要確認） | 構成案 `台本/build/Sekiguchi_Discussion_2026-12_slide-plan.pptx`（32枚：本編26＋予備5。[scripts/build_2026-12_discussion_deck.js](./scripts/build_2026-12_discussion_deck.js) で生成、コミットしない） | 12/4報告を「VC析出状態の変化 → 力学特性」を主軸に組み直した構成案。新旧スライド番号の対応表、各スライドの読み上げ＋補足、DSC等の結果が予想と違ったときの言い換え（分岐）、想定質問18件、データ差し込みチェックリスト |

生成スクリプトの実行方法（`pptxgenjs` が必要）:

```bash
node 台本/scripts/build_2026-12_discussion_deck.js path/to/Sekiguchi_ResearchReport_2026-12-04.pdf
```

PDFを渡すと流用スライドに12/4のサムネイルが入る（`pdftoppm` が必要）。ノート欄には台本の「読み上げ」が自動で入る。

関連する根拠・数値の正本は [docs/](../docs/index.md) にある。台本中の数値を変えるときは、docs側の正準値と食い違わないか確認すること。
