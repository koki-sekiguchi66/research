# Fe-24Ni-0.5C-0.8V TRIP鋼 修士研究ナレッジ＆解析ワークスペース

京都大学大学院工学研究科 材料工学専攻 構造物性学研究室（辻研究室）における修士論文研究 **「準安定オーステナイト `Fe-24Ni-0.5C-0.8V` 鋼におけるVC析出状態が変形誘起マルテンサイト変態（DIMT）挙動と強度–延性バランスに及ぼす影響」** の統合ナレッジベース・解析手順書・AI協働ワークスペースです。

---

## ディレクトリ構成

```text
research/
├── CLAUDE.md                        # AIへの研究前提指示・正準事実表・docsルーティング・自動更新義務
├── AGENTS.md                        # Antigravity / Codex / 他エージェント向けエントリ規約
├── docs/
│   ├── index.md                     # ドキュメント全体目次・タスク別ルーティング・新旧矛盾解消一覧
│   ├── 01_overview_and_alloy_design.md
│   ├── 02_thermocalc_and_phase_equilibria.md
│   ├── 03_annealing_recrystallization_and_furnace.md
│   ├── 04_aging_kinetics_and_decarburization.md
│   ├── 05_sample_prep_polishing_and_cutting.md
│   ├── 06_microstructure_bse_edx_tem.md
│   ├── 07_ebsd_oim_protocol.md
│   ├── 08_mechanical_testing_excel_origin_dic.md
│   ├── 09_spring8_xrd_and_autofit.md
│   ├── 10_thesis_blueprint_and_presentations.md
│   ├── 11_solid_state_physics_and_coursework.md
│   └── 12_changelog_and_open_tasks.md
├── 台本/                            # 学会・ゼミ発表の台本（ISIJ第192回秋季、12/4ゼミ詳細版など）
├── thesis/                          # 修士論文 仮完成版（ja/・en/ 章別Markdown、予測値台帳、予測値計算・Word生成スクリプト）
├── scripts/
│   ├── verify_docs.js               # リンク切れ・フロントマター・ルール容量の自動検証スクリプト
│   ├── build_wh_template.py         # 加工硬化率自動計算Excelテンプレート(.xlsx)生成スクリプト
│   ├── spring8_r_calculator.py      # SPring-8 BL13XU用 厳密Cromer-Mann R値・回折角計算スクリプト
│   └── spring8_texture_weighted_fraction.py  # 相分率3規約（等重み/研究室規約/方位求積重み）＋反射除外幅
├── .claude/
│   ├── commands/sync-docs.md        # 手動同期用 /sync-docs コマンド
│   └── skills/                      # Claude Code用 Skills（自動ドキュメント同期・解析SOP）
└── .agents/
    └── skills/                      # Antigravity / Codex用 Skills（.claude/skills と同一構成）
```

## 日々の運用ワークフロー

1. Claude Code・Antigravity・Codex等の作業ディレクトリとして本リポジトリを開く。
2. 実験データの解釈、熱処理・研磨条件の相談、Excel/Origin/OIM/ImageJ/SPring-8 XRDの解析、スライド・修論執筆などの議論や作業を行う（AIは `CLAUDE.md` のルーティングに従い必要な `docs/` を自動参照する）。
3. 議論や作業で新しい実験結果・計算値・方針変更・手順改善が決まると、AIが `research-doc-sync` スキルにより該当する `docs/` と `docs/12_changelog_and_open_tasks.md` を自動更新し、`node scripts/verify_docs.js` で整合性を検証する。
