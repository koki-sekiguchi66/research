---
description: 直近の議論・データ解析・方針変更を docs/ ナレッジベースおよび進捗トラッカーへ同期し、整合性検証を実行する
---

直近の会話で行った実験結果の整理、データ解析、計算、手順改善、文献検証、または修論・発表方針の決定事項を確認し、スキル [research-doc-sync](../skills/research-doc-sync/SKILL.md) の全7ステップに従ってドキュメント同期を実行してください：

1. [docs/index.md](../../docs/index.md) のルーティング表から該当する `docs/01〜11_*.md` を特定して読み込む。
2. 新しい実験事実・確定値に基づき該当ドキュメントを更新する（旧仮説との矛盾がある場合は最新事実へ統一し、重要変更は `docs/index.md` §2 と [CLAUDE.md](../../CLAUDE.md) §2 にも反映する）。Excel数式やOrigin/OIM/ImageJ/VIC-2D/Python等の具体的な操作手順は省略せず再現可能な形で記述する。
3. [docs/12_changelog_and_open_tasks.md](../../docs/12_changelog_and_open_tasks.md) の残タスクチェックリストと末尾の更新履歴ログを更新する。
4. `node scripts/verify_docs.js` を実行し、エラーが `0` 件であることを確認する。
5. [CLAUDE.md](../../CLAUDE.md) §5 に従って `main` へコミット・プッシュし、変更内容とコミットを簡潔に報告する。
