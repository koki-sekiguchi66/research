---
name: research-doc-sync
description: >-
  Automatically synchronize and update the research knowledge base under docs/,
  docs/index.md, docs/12_changelog_and_open_tasks.md, and CLAUDE.md whenever a
  research discussion, experimental measurement, data analysis, script/formula
  refinement, literature check, or thesis/presentation decision produces new or
  updated information. Activate proactively at the end of every substantive
  research task without waiting for an explicit user prompt.
---

# Research Documentation Auto-Sync Skill (`research-doc-sync`)

本リポジトリにおける日々の研究議論・実験データ解析・方針検討の成果を、欠落・矛盾なく `docs/` ナレッジベースへ自動反映するための標準スキルである。

## いつ実行するか（発火基準）

- **自動実行する場面（必須）**:
  1. 新しい実験結果・測定値（硬さ、引張、EBSD粒径/相分率、SEM-BSE/TEM、DSC、実験室XRD、SPring-8 XRD等）が提示・算出されたとき。
  2. 理論計算・検量線・フィッティング・統計検定を実施し、新たな定量値や結論が得られたとき。
  3. 熱処理・切断・研磨・測定・解析ソフト（Excel / Origin / OIM / ImageJ / Krita / VIC-2D / Thermo-Calc / `XRD AutoFit Studio`）の手順やスクリプトを新規作成・改善したとき。
  4. 過去の仮説や数値を覆す新事実が判明し、見解や修論構成・比較軸が更新されたとき。
  5. ユーザーが明示的にドキュメント更新や `/sync-docs` を指示したとき。
- **スキップする場面**:
  - 既存ドキュメントの単なる参照回答や雑談のみで、新しい事実・数値・方針変更・手順改善が一切発生していない場合。

---

## 更新手順（7ステップ）

### Step 1: 更新対象の特定とルーティング確認
1. [docs/index.md](../../../docs/index.md) のルーティング表を確認し、今回の議論・作業に対応する `docs/01〜11_*.md` を特定する。
2. 編集対象ファイルを必ず事前に読み込み、既存の章構造・数値・表記と照合する。

### Step 2: 新旧矛盾の解消（最新実験事実の優先）
1. 新しい実測値・検証結果が既存の記述（旧推定値・旧仮説・古いバッチ値）と矛盾する場合は、**新しい検証済み事実を正（正準値）として本文・表を更新** する。
2. 重要な方針転換や誤認解消（例：脱炭評価や研磨条件の変更など）があった場合は、「なぜ旧見解が棄却されたか」を簡潔に注記し、[docs/index.md](../../../docs/index.md) §2「新旧矛盾解消マスターテーブル」および [CLAUDE.md](../../../CLAUDE.md) §2「正準事実・確定仕様チートシート」も同時に同期する。
3. 同一ドキュメント内や他ドキュメントとの間に、古い数値と新しい数値が説明なく併存する状態を絶対に残さない。

### Step 3: 根拠区分の明記と再現手順の完全保持
1. 追加する数値・知見には、文脈上明確になるよう **`[実測確定]`**・**`[文献確認済]`**・**`[計算・推定（要原典確認）]`** の区別を保つ。不完全な因果機構は「〜を示唆する」と保守的に記述する。
2. **手順・数式・コードの過度な要約禁止**: Excelセル数式、Origin/OIM/ImageJ/VIC-2D/Thermo-Calcのメニュー階層・設定値、Python解析コードは、後からそのまま再現できる具体性を維持して記述する。不要な会話日時や挨拶文のみを省く。

### Step 4: 進捗トラッカー・変更履歴の更新
1. [docs/12_changelog_and_open_tasks.md](../../../docs/12_changelog_and_open_tasks.md) を開く。
2. 完了した実験・解析タスクにチェック（`[x]`）を入れ、新たに発生した検討課題・実験タスクがあれば適切な優先度セクションへ追加する。
3. 同ファイル末尾の「2. ドキュメント更新履歴ログ」に、更新したファイル名と変更内容の1〜3行要約を追記する。

### Step 5: 自動検証スクリプトの実行
以下のコマンドを実行し、全Markdownファイルの相対リンク切れ・フロントマター欠落・ルールファイル容量超過が `0` 件であることを確認する：
```bash
node scripts/verify_docs.js
```

### Step 6: mainへのコミット・プッシュ（ユーザー承認済みの既定動作）
[CLAUDE.md](../../../CLAUDE.md) §5 に従い、確認を求めずに `main` へ直接コミットしてプッシュする。
```bash
node scripts/verify_docs.js          # 0 エラーを確認
git fetch origin main && git rebase origin/main
git add -A && git commit             # 日本語の要約＋箇条書き＋ツール指定の帰属行
git push origin main
```
生成物（`.docx`・`.pdf` など）・生データ・認証情報はコミットしない。履歴の書き換えや大量削除、解消できない競合、プッシュ失敗のときは止めてユーザーに確認する。

### Step 7: ユーザーへの簡潔な完了報告
本来の質問・作業への回答の末尾に、**「更新したドキュメント」** として変更ファイルと反映内容の要点を2〜4行で簡潔に報告し、コミットハッシュとメッセージを1行添える。
