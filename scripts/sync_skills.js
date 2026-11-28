#!/usr/bin/env node
/**
 * sync_skills.js
 * .claude/skills（正本）を .agents/skills（Antigravity / Codex 用の複製）へ同期する。
 * 依存パッケージ不要（Node.js 標準ライブラリのみ）。
 *
 * 使い方:
 *   node scripts/sync_skills.js          # .claude/skills → .agents/skills へコピー
 *   node scripts/sync_skills.js --check  # 差分があれば一覧を出して exit 1（コピーしない）
 *
 * スキルは必ず .claude/skills 側を編集し、このスクリプトで複製する（逆方向の編集は上書きされる）。
 */

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "..");
const SRC = path.join(REPO_ROOT, ".claude", "skills");
const DST = path.join(REPO_ROOT, ".agents", "skills");
const CHECK_ONLY = process.argv.includes("--check");

function listFiles(dir, base = dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) listFiles(full, base, out);
    else if (entry.isFile()) out.push(path.relative(base, full));
  }
  return out;
}

function read(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n") : null;
}

const srcFiles = listFiles(SRC);
const dstFiles = new Set(listFiles(DST));
const diffs = [];

for (const rel of srcFiles) {
  if (read(path.join(SRC, rel)) !== read(path.join(DST, rel))) diffs.push(`changed/missing: ${rel}`);
  dstFiles.delete(rel);
}
for (const rel of dstFiles) diffs.push(`only in .agents/skills: ${rel}`);

if (diffs.length === 0) {
  console.log("Skills are in sync (.claude/skills == .agents/skills).");
  process.exit(0);
}

if (CHECK_ONLY) {
  console.error(`Skills out of sync (${diffs.length}):`);
  for (const d of diffs) console.error(`  ${d}`);
  console.error("Run: node scripts/sync_skills.js");
  process.exit(1);
}

for (const rel of srcFiles) {
  const dst = path.join(DST, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(SRC, rel), dst);
}
for (const rel of dstFiles) {
  console.warn(`Kept (exists only in .agents/skills, not deleted): ${rel}`);
}
console.log(`Synced ${srcFiles.length} file(s) from .claude/skills to .agents/skills.`);
for (const d of diffs) console.log(`  ${d}`);
