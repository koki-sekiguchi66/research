#!/usr/bin/env node
/**
 * verify_docs.js
 * Fe-24Ni-0.5C-0.8V 修士研究ナレッジベースの構造・フロントマター・リンク整合性・容量検証スクリプト
 * 依存パッケージ不要（Node.js 標準ライブラリのみ）
 */

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "..");

const REQUIRED_FILES = [
  "CLAUDE.md",
  "AGENTS.md",
  "README.md",
  ".gitignore",
  "docs/index.md",
  "docs/01_overview_and_alloy_design.md",
  "docs/02_thermocalc_and_phase_equilibria.md",
  "docs/03_annealing_recrystallization_and_furnace.md",
  "docs/04_aging_kinetics_and_decarburization.md",
  "docs/05_sample_prep_polishing_and_cutting.md",
  "docs/06_microstructure_bse_edx_tem.md",
  "docs/07_ebsd_oim_protocol.md",
  "docs/08_mechanical_testing_excel_origin_dic.md",
  "docs/09_spring8_xrd_and_autofit.md",
  "docs/10_thesis_blueprint_and_presentations.md",
  "docs/11_solid_state_physics_and_coursework.md",
  "docs/12_changelog_and_open_tasks.md",
  ".claude/commands/sync-docs.md",
  ".claude/skills/research-doc-sync/SKILL.md",
  ".claude/skills/tensile-whr-origin/SKILL.md",
  ".claude/skills/xrd-ebsd-bse-analysis/SKILL.md",
  ".agents/skills/research-doc-sync/SKILL.md",
  ".agents/skills/tensile-whr-origin/SKILL.md",
  ".agents/skills/xrd-ebsd-bse-analysis/SKILL.md",
  "scripts/verify_docs.js",
  "scripts/sync_skills.js",
  "scripts/build_wh_template.py",
  "scripts/spring8_r_calculator.py",
];

const RULE_BYTE_CAP = 24000;

// --hook: Claude Code PostToolUse 用。成功時は無出力、失敗時は stderr に出して exit 2（Claude に結果が返る）
const HOOK_MODE = process.argv.includes("--hook");

// 正準事実マーカー（CLAUDE.md に必ず含まれるべき値）
const CANONICAL_MARKERS = ["0.490C", "0.731V", "15 V × 20 s", "7.5 mm", "3.5793", "0.4154"];

// 撤回済みの表現・数値（2026-11-28 過去チャット照合で訂正）。
// 行内に訂正・撤回の注記（ALLOW_MARKERS）がある場合は許容する。
// docs/index.md（旧見解列）と docs/12（更新履歴）は対象外。
const RETIRED_CLAIMS = [
  { re: /完全同定/, why: "VCは「強い根拠で同定」と書く（VNとXRD単独で分離不能）" },
  { re: /平衡仮定不要/, why: "母相C推定は「時効材でVほぼ全量析出」を前提とする推定" },
  { re: /完全統一規約|Chen完全統一/, why: "Shuai Chen博論の双晶規約は本研究と逆" },
  { re: /エッジダレと確定/, why: "確定できるのは荷重依存の表面調製アーティファクトまで" },
  { re: /主比較軸|補強軸/, why: "比較軸の主従は未確定（比較軸①／②と書く）" },
  { re: /18[–-]20 ?V[^\n]*に統一/, why: "現行は 15 V × 20 s、18–20 V は未検証案" },
  { re: /0\.7947/, why: "at% V は 0.7958" },
  { re: /2077/, why: "v_γ^2 は約 2134–2150 Å^6" },
  { re: /TCFE12/, why: "使用TCFEバージョンは未確認" },
];
const ALLOW_MARKERS = /旧|誤|撤回|訂正|使用禁止|断定でき|とは書かない|未確認/;
const RETIRED_SKIP = new Set(["docs/index.md", "docs/12_changelog_and_open_tasks.md"]);
const DOC_FILE_RE = /^docs\/\d{2}_[^/]+\.md$/;

function collectMarkdownFiles(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectMarkdownFiles(full, list);
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      list.push(full);
    }
  }
  return list;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) return null;
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) return null;
  return normalized.slice(4, endIdx);
}

function stripCodeBlocks(content) {
  // Remove fenced code blocks (``` or ````) and inline code (`...`) before scanning Markdown links
  return content
    .replace(/`{3,}[\s\S]*?`{3,}/g, "")
    .replace(/`[^`\n]+`/g, "");
}

function main() {
  const errors = [];
  const warnings = [];

  // 1. Check required files exist
  for (const rel of REQUIRED_FILES) {
    const abs = path.join(REPO_ROOT, rel);
    if (!fs.existsSync(abs)) {
      errors.push(`Missing required file: ${rel}`);
    }
  }

  // 2. Check rule file byte caps (CLAUDE.md, AGENTS.md)
  for (const ruleRel of ["CLAUDE.md", "AGENTS.md"]) {
    const abs = path.join(REPO_ROOT, ruleRel);
    if (fs.existsSync(abs)) {
      const bytes = fs.statSync(abs).size;
      if (bytes > RULE_BYTE_CAP) {
        errors.push(`${ruleRel} exceeds ${RULE_BYTE_CAP} bytes (${bytes} bytes). Move details into docs/.`);
      }
    }
  }

  // 3. Check frontmatter on docs/01..12_*.md and SKILL.md files
  const mdFiles = collectMarkdownFiles(REPO_ROOT);
  let totalBytes = 0;

  for (const mdPath of mdFiles) {
    const rel = path.relative(REPO_ROOT, mdPath).replace(/\\/g, "/");
    const content = fs.readFileSync(mdPath, "utf8");
    totalBytes += Buffer.byteLength(content, "utf8");

    if (/^docs\/\d{2}_.*\.md$/.test(rel)) {
      const fm = parseFrontmatter(content);
      if (!fm) {
        errors.push(`${rel}: Missing YAML frontmatter`);
      } else {
        for (const key of ["title:", "description:", "tags:", "status:"]) {
          if (!fm.includes(key)) {
            errors.push(`${rel}: Frontmatter missing '${key}'`);
          }
        }
      }
    }

    if (/^\.(claude|agents)\/skills\/([^/]+)\/SKILL\.md$/.test(rel)) {
      const folderName = rel.split("/")[2];
      const fm = parseFrontmatter(content);
      if (!fm) {
        errors.push(`${rel}: Missing YAML frontmatter in SKILL.md`);
      } else {
        if (!new RegExp(`^name:\\s*${folderName}\\s*$`, "m").test(fm)) {
          errors.push(`${rel}: SKILL.md 'name' frontmatter must match folder name '${folderName}'`);
        }
        if (!fm.includes("description:")) {
          errors.push(`${rel}: SKILL.md frontmatter missing 'description:'`);
        }
      }
    }

    // 3b. Retired-claim lint (rule files & skills = error, docs = warning)
    if (!RETIRED_SKIP.has(rel)) {
      const isRule = rel === "CLAUDE.md" || rel === "AGENTS.md" || /^\.(claude|agents)\//.test(rel);
      content.split(/\r?\n/).forEach((line, i) => {
        if (ALLOW_MARKERS.test(line)) return;
        for (const { re, why } of RETIRED_CLAIMS) {
          if (re.test(line)) {
            const msg = `${rel}:${i + 1}: retired claim /${re.source}/ — ${why}`;
            (isRule ? errors : warnings).push(msg);
          }
        }
      });
    }

    // 4. Verify relative Markdown links
    const stripped = stripCodeBlocks(content);
    const linkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
    let match;
    while ((match = linkRegex.exec(stripped)) !== null) {
      let rawTarget = match[1].trim();
      if (
        rawTarget.startsWith("http://") ||
        rawTarget.startsWith("https://") ||
        rawTarget.startsWith("mailto:") ||
        rawTarget.startsWith("file://") ||
        rawTarget.startsWith("#")
      ) {
        continue;
      }
      // Remove optional title in quotes and #fragment
      rawTarget = rawTarget.split(/\s+"/)[0].split("#")[0];
      if (!rawTarget) continue;

      const resolved = path.resolve(path.dirname(mdPath), rawTarget);
      if (!fs.existsSync(resolved)) {
        errors.push(`${rel}: Broken relative link -> '${match[1]}' (resolved: ${resolved})`);
      }
    }
  }

  // 5. Check parity between .claude/skills and .agents/skills
  for (const skill of ["research-doc-sync", "tensile-whr-origin", "xrd-ebsd-bse-analysis"]) {
    const claudeSkill = path.join(REPO_ROOT, ".claude", "skills", skill, "SKILL.md");
    const agentsSkill = path.join(REPO_ROOT, ".agents", "skills", skill, "SKILL.md");
    if (fs.existsSync(claudeSkill) && fs.existsSync(agentsSkill)) {
      const c1 = fs.readFileSync(claudeSkill, "utf8").replace(/\r\n/g, "\n").trim();
      const c2 = fs.readFileSync(agentsSkill, "utf8").replace(/\r\n/g, "\n").trim();
      if (c1 !== c2) {
        errors.push(`Skill content differs between .claude/skills/${skill} and .agents/skills/${skill} (run: node scripts/sync_skills.js)`);
      }
    }
  }

  // 6. Canonical fact sanity checks in CLAUDE.md
  const claudeMdPath = path.join(REPO_ROOT, "CLAUDE.md");
  if (fs.existsSync(claudeMdPath)) {
    const claudeText = fs.readFileSync(claudeMdPath, "utf8");
    for (const marker of CANONICAL_MARKERS) {
      if (!claudeText.includes(marker)) {
        errors.push(`CLAUDE.md missing canonical fact marker: '${marker}'`);
      }
    }
  }

  // 7. Routing coverage: every docs/NN_*.md must be routed from CLAUDE.md §3 and docs/index.md §1
  const docFiles = fs
    .readdirSync(path.join(REPO_ROOT, "docs"))
    .filter((f) => DOC_FILE_RE.test(`docs/${f}`));
  const routers = [
    ["CLAUDE.md", (f) => `docs/${f}`],
    ["docs/index.md", (f) => `./${f}`],
  ];
  for (const [routerRel, toLink] of routers) {
    const abs = path.join(REPO_ROOT, routerRel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, "utf8");
    for (const f of docFiles) {
      if (!text.includes(`](${toLink(f)})`) && !text.includes(`](./${toLink(f)})`)) {
        errors.push(`${routerRel}: routing table has no link to docs/${f}`);
      }
    }
  }

  if (HOOK_MODE) {
    if (errors.length > 0) {
      console.error(`verify_docs.js: ${errors.length} error(s) after this edit:`);
      for (const e of errors) console.error(`  [ERROR] ${e}`);
      for (const w of warnings) console.error(`  [WARN] ${w}`);
      process.exit(2);
    }
    process.exit(0);
  }

  console.log(`=== Research Knowledge Base Verification ===`);
  console.log(`Checked ${mdFiles.length} Markdown files (${(totalBytes / 1024).toFixed(1)} KB total).`);

  if (warnings.length > 0) {
    console.log(`Warnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  [WARN] ${w}`);
  }

  if (errors.length > 0) {
    console.error(`FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  [ERROR] ${e}`);
    process.exit(1);
  }

  console.log(`PASS: 0 errors. All files, frontmatter, rule caps, and relative links verified.`);
}

main();
