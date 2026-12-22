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
  "scripts/build_wh_template.py",
  "scripts/spring8_r_calculator.py",
  "scripts/spring8_texture_weighted_fraction.py",
  "thesis/README.md",
  "thesis/predictions_ledger.md",
  "thesis/scripts/predict_values.py",
  "thesis/scripts/make_figures.py",
  "thesis/data/cg_aged_work_hardening.csv",
  "scripts/tensile_work_hardening.py",
  "thesis/scripts/build_docx.js",
];

const RULE_BYTE_CAP = 24000;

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
        warnings.push(`Skill content differs between .claude/skills/${skill} and .agents/skills/${skill}`);
      }
    }
  }

  // 6. Canonical fact sanity checks in CLAUDE.md
  const claudeMdPath = path.join(REPO_ROOT, "CLAUDE.md");
  if (fs.existsSync(claudeMdPath)) {
    const claudeText = fs.readFileSync(claudeMdPath, "utf8");
    const canonicalMarkers = ["0.490C", "0.731V", "18–20 V", "7.5 mm", "3.5793", "0.4154"];
    for (const marker of canonicalMarkers) {
      if (!claudeText.includes(marker)) {
        errors.push(`CLAUDE.md missing canonical fact marker: '${marker}'`);
      }
    }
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
