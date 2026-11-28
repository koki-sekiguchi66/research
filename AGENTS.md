# AGENTS.md — Research Workspace Rules & Documentation Sync Protocol

このワークスペースで動作するすべてのAIエージェント（Antigravity / Codex / Gemini CLI / Cursor 等）は、必ず以下の規約に従うこと：

1. **マスター指示書の必読と遵守**:
   - 作業・回答を開始する前に、必ずルート直下の **[CLAUDE.md](./CLAUDE.md)** を読み込み、研究目的・中立的かつ批判的な専門家スタンス・根拠区分（`[実測確定]` / `[文献確認済]` / `[計算・推定]`）と出所の区別（ユーザーの決定 vs AIの提案・推定）・正準事実チートシート・`docs/` ルーティング表を厳守すること。
2. **段階的開示（Progressive Disclosure）による正確な参照**:
   - 全ドキュメントを無差別に読み込まず、[CLAUDE.md](./CLAUDE.md) §3 または [docs/index.md](./docs/index.md) のルーティング表から対象テーマの `docs/01〜12_*.md` を特定して読み込み、正確な数値・数式・SOPに基づいて回答すること。
3. **作業・議論完了後の自動ドキュメント更新義務**:
   - 議論・データ解析・計算・文献検証・実験計画変更により新たな知見・数値・方針変更・手順改善が生じた場合は、ユーザーの明示指示を待たずに必ずスキル **`research-doc-sync`**（`.agents/skills/research-doc-sync/SKILL.md`）を実行し、該当する `docs/*.md` および [docs/12_changelog_and_open_tasks.md](./docs/12_changelog_and_open_tasks.md) を最新状態へ更新した上で `node scripts/verify_docs.js` で検証すること。
4. **スキルの編集場所**:
   - `.agents/skills` は `.claude/skills` の複製である。スキルを変えるときは `.claude/skills` 側を編集し、`node scripts/sync_skills.js` で複製すること（`.agents/skills` を直接編集すると次回の同期で上書きされ、不一致は `verify_docs.js` がエラーにする）。
5. **Git 操作**:
   - commit・push はユーザーの指示があるときだけ行い、main へ直接 push せずブランチ＋PRにすること。
