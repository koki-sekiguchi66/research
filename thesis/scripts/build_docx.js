// thesis/ja または thesis/en の章別Markdownから、修士論文のWord（.docx）を作る。
//
// 使い方:
//   node thesis/scripts/build_docx.js ja <出力.docx>            提出版（Kang修論と同じ体裁。区分タグ・〔〕注記を除去）
//   node thesis/scripts/build_docx.js en <出力.docx> --draft    下書き版（区分タグを色分けし、〔〕注記を黄色で残す）
//   オプション --no-paginate : LibreOfficeでの2パス組版を行わず、目次の頁番号を空欄にする
//   環境変数 SOFFICE_CMD   : LibreOfficeの起動コマンド（既定 "soffice"。例 "python3 /path/to/soffice.py"）
//
// 体裁（京都大学大学院工学研究科 材料工学専攻・Kang修論 2022 に準拠）:
//   A4、上下左右30 mm、本文 Times New Roman（和文は游明朝）11 pt・行送り27 pt（ダブルスペース）、
//   頁番号は表紙から通しで下中央に「-n-」。表紙／提出年月・調査委員／署名欄／Abstract／Contents／本文／Reference。
//   図は「Figure n.m:」を図の下、表は「Table n.m:」を表の上に置く。本文中の図番号は太字の「Fig. n.m」。
//
// 対応するMarkdown: 見出し(#〜###)、段落、**太字**、*斜体*、`コード`、$数式$/$$数式$$（\tag で式番号）、
// 表、引用ブロックの図（**図n.m** / **Figure n.m** で始まるもの）、箇条書き、番号付きリスト、参考文献（[n]. で始まる段落）。
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType,
  HeadingLevel, BorderStyle, ShadingType, PageNumber, Footer, Header, TableOfContents, LevelFormat,
  TabStopType, VerticalAlign, LineRuleType, HeightRule,
} = require("docx");

// ---------------------------------------------------------------- 引数
const argv = process.argv.slice(2);
const LANG = argv[0];
const OUT = argv[1];
const DRAFT = argv.includes("--draft");
const PAGINATE = !argv.includes("--no-paginate");
if (!["ja", "en"].includes(LANG) || !OUT) {
  console.error("usage: node build_docx.js ja|en out.docx [--draft] [--no-paginate]");
  process.exit(1);
}
const SRC = path.join(__dirname, "..", LANG);
const JA = LANG === "ja";

// ---------------------------------------------------------------- 体裁（単位: twip = 1/20 pt）
const PAGE_W = 11906, PAGE_H = 16838;
const MARGIN = 1701;                         // 30 mm
const CONTENT_W = PAGE_W - 2 * MARGIN;       // 8504
const BODY_PT = 11, CAPTION_PT = 10, TABLE_PT = 9.5, FIG_PT = 9;
const LINE = 540;                            // 行送り27 pt（Kang修論の本文と同じ）
const EXACT = LineRuleType.EXACT;
const F_BODY = { ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia: "Yu Mincho", cs: "Times New Roman" };
const F_HEAD = { ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia: "Yu Gothic", cs: "Times New Roman" };
const F_TITLE = { ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia: "Yu Gothic UI", cs: "Times New Roman" };
const COLORS = { pred: "C00000", meas: "1F4E9F", calc: "2E7D32", lit: "6A3D9A" };
const HP = (pt) => Math.round(pt * 2);      // half-point

// ---------------------------------------------------------------- 提出版の文字列整形
// 区分タグ（【実測】【予測】… / [MEAS] [PRED] …）と〔〕・[to be …] の注記は下書き専用。提出版では除去する。
const JA_TAG = /【[^】]*(?:実測|予測|計算|文献)[^】]*】/g;
const JA_NOTE = /〔[^〕]*〕/g;
const EN_TAG = /[ \t]*\[[^\][]*\b(?:MEAS|PRED|CALC|LIT)\b[^\][]*\]/g;
const EN_NOTE = /[ \t]*\[(?:to be filled|to be verified|first page to be verified)[^\]]*\]/gi;

function cleanFinal(md) {
  if (DRAFT) return md;
  let s = md;
  if (JA) s = s.replace(JA_TAG, "").replace(JA_NOTE, "").replace(/（\s*）/g, "");
  else s = s.replace(EN_TAG, "").replace(EN_NOTE, "").replace(/\(\s*\)/g, "");
  s = s.replace(/◎/g, "○");
  // 除去で残った空白の整理（行頭のインデントと表の区切りは保つ）
  s = s.split("\n").map((ln) => ln.replace(/(\S)[ \t]{2,}(?=\S)/g, "$1 ").replace(/ +([.,;:)])/g, "$1")
    .replace(/(\S) +$/g, "$1")).join("\n");
  return s;
}

// 本文中の図・式の参照をKang修論と同じ太字の「Fig. n.m」「Eq. n.m」にする（提出版のみ）
function styleRefs(text) {
  if (DRAFT) return text;
  if (JA) return text.replace(/(?<!\*\*)図(\d+\.\d+)/g, "**図$1**");
  return text
    .replace(/\bFigures (\d+\.\d+)/g, "**Figs. $1**")
    .replace(/\bFigure (\d+\.\d+)/g, "**Fig. $1**")
    .replace(/\bEqs\. \((\d+\.\d+)\)/g, "**Eqs. $1**")
    .replace(/\bEq\. \((\d+\.\d+)\)/g, "**Eq. $1**");
}

// ---------------------------------------------------------------- 数式（LaTeXの一部）→ ランの配列
const SYM = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", varepsilon: "ε", epsilon: "ε", theta: "θ", lambda: "λ",
  mu: "μ", sigma: "σ", rho: "ρ", tau: "τ", Delta: "Δ", Sigma: "Σ", Gamma: "Γ", pi: "π",
  times: "×", approx: "≈", le: "≤", leq: "≤", ge: "≥", geq: "≥", pm: "±", to: "→", rightarrow: "→",
  langle: "⟨", rangle: "⟩", cdots: "⋯", ldots: "…", cdot: "·", infty: "∞", circ: "°", AA: "Å",
  sum: "∑", partial: "∂", neq: "≠", sim: "~", propto: "∝",
};
const UPRIGHT_FUNCS = new Set(["exp", "tan", "log", "ln", "sin", "cos"]);
const GREEK_UPPER = new Set(["Δ", "Σ", "Γ"]);
const isAlpha = (ch) => ch !== undefined && /[a-zA-Z]/.test(ch);

function parseMath(src) {
  let i = 0;
  const out = [];
  const push = (t, o = {}) => out.push({ t, italic: !!o.italic, sub: !!o.sub, sup: !!o.sup });
  function readGroup() {
    while (src[i] === " ") i++;
    if (src[i] === "{") {
      let depth = 0, j = i;
      for (; j < src.length; j++) {
        if (src[j] === "{") depth++;
        else if (src[j] === "}") { depth--; if (depth === 0) break; }
      }
      const g = src.slice(i + 1, j);
      i = j + 1;
      return g;
    }
    if (src[i] === "\\") {
      let j = i + 1;
      if (isAlpha(src[j])) { while (isAlpha(src[j])) j++; } else j++;
      const g = src.slice(i, j);
      i = j;
      return g;
    }
    const g = src[i];
    i++;
    return g ?? "";
  }
  const emitSub = (content, kind) => {
    for (const r of parseMath(content)) out.push({ ...r, sub: kind === "sub", sup: kind === "sup" });
  };
  while (i < src.length) {
    const c = src[i];
    if (c === "\\") {
      let j = i + 1;
      let name;
      if (isAlpha(src[j])) { while (isAlpha(src[j])) j++; name = src.slice(i + 1, j); }
      else { name = src[j]; j++; }
      i = j;
      if (name === "text" || name === "mathrm" || name === "operatorname") { push(readGroup()); continue; }
      if (name === "frac") {
        const a = readGroup(), b = readGroup();
        push("("); out.push(...parseMath(a)); push(")/("); out.push(...parseMath(b)); push(")");
        continue;
      }
      if (name === "sqrt") {
        const a = readGroup();
        const inner = parseMath(a);
        push("√");
        if (a.replace(/[{}\s]/g, "").length > 1) { push("("); out.push(...inner); push(")"); } else out.push(...inner);
        continue;
      }
      if (name === "tag") { readGroup(); continue; }
      if (name === "left" || name === "right") continue;
      if (name === "," || name === ";" || name === ":" || name === " " || name === "quad") { push(" "); continue; }
      if (name === "%" || name === "_" || name === "{" || name === "}" || name === "#") { push(name); continue; }
      if (UPRIGHT_FUNCS.has(name)) { push(name); continue; }
      if (SYM[name] !== undefined) {
        const s = SYM[name];
        push(s, { italic: /[α-ωε]/.test(s) && !GREEK_UPPER.has(s) });
        continue;
      }
      push(name);
      continue;
    }
    if (c === "_" || c === "^") {
      i++;
      const g = readGroup();
      if (c === "^" && g === "\\circ") { push("°"); continue; }
      if (c === "^" && g === "'") { push("′"); continue; }
      emitSub(g, c === "_" ? "sub" : "sup");
      continue;
    }
    if (c === "{" || c === "}") { i++; continue; }
    if (c === "'") { push("′"); i++; continue; }
    if (isAlpha(c)) {
      let j = i;
      while (isAlpha(src[j])) j++;
      const word = src.slice(i, j);
      i = j;
      push(word, { italic: !UPRIGHT_FUNCS.has(word) });
      continue;
    }
    if (c === "-") { push("−"); i++; continue; }
    push(c);
    i++;
  }
  const merged = [];
  for (const r of out) {
    const last = merged[merged.length - 1];
    if (last && last.italic === r.italic && last.sub === r.sub && last.sup === r.sup) last.t += r.t;
    else merged.push({ ...r });
  }
  return merged;
}

// 見出し・目次用のプレーンテキスト
const plainText = (s) => s
  .replace(/\$([^$]+)\$/g, (_, m) => parseMath(m).map((r) => r.t).join(""))
  .replace(/\*\*|`/g, "").replace(/\*([^*]+)\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();

// ---------------------------------------------------------------- インライン書式 → TextRun
const TAG_RE = JA
  ? /(【[^】]*(?:実測|予測|計算|文献)[^】]*】|〔[^〕]*〕)/
  : /(\[[^\][]*\b(?:MEAS|PRED|CALC|LIT)\b[^\][]*\]|\[(?:to be filled|to be verified|first page to be verified)[^\]]*\])/;
function tagColor(tag) {
  if (/予測|PRED/.test(tag)) return COLORS.pred;
  if (/実測|MEAS/.test(tag)) return COLORS.meas;
  if (/計算|CALC/.test(tag)) return COLORS.calc;
  if (/文献|LIT/.test(tag)) return COLORS.lit;
  return null;
}

function runsFromInline(text, base = {}) {
  const runs = [];
  const size = HP(base.size || BODY_PT);
  const font = base.font || F_BODY;
  const mk = (t, o = {}) => new TextRun({
    text: t, size, font: o.font || font,
    bold: o.bold ?? base.bold, italics: o.italic ?? base.italic, subScript: o.sub, superScript: o.sup,
    color: o.color || base.color, highlight: o.highlight,
  });
  text = text.replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, "$1");
  const tokRe = /(\*\*[^*]+\*\*|(?<!\*)\*[^*\s][^*]*\*(?!\*)|`[^`]+`|\$[^$]+\$)/g;
  let last = 0, m;
  const pieces = [];
  while ((m = tokRe.exec(text)) !== null) {
    if (m.index > last) pieces.push({ kind: "text", s: text.slice(last, m.index) });
    const t = m[0];
    if (t.startsWith("**")) pieces.push({ kind: "bold", s: t.slice(2, -2) });
    else if (t.startsWith("*")) pieces.push({ kind: "italic", s: t.slice(1, -1) });
    else if (t.startsWith("`")) pieces.push({ kind: "code", s: t.slice(1, -1) });
    else pieces.push({ kind: "math", s: t.slice(1, -1) });
    last = m.index + t.length;
  }
  if (last < text.length) pieces.push({ kind: "text", s: text.slice(last) });

  const emitText = (s, bold) => {
    if (!DRAFT) { if (s) runs.push(mk(s, { bold })); return; }
    for (const p of s.split(TAG_RE)) {
      if (!p) continue;
      if (new RegExp("^" + TAG_RE.source + "$").test(p)) {
        const col = tagColor(p);
        runs.push(col ? mk(p, { color: col, bold: true }) : mk(p, { highlight: "yellow" }));
      } else runs.push(mk(p, { bold }));
    }
  };
  for (const pc of pieces) {
    if (pc.kind === "text") emitText(pc.s, undefined);
    else if (pc.kind === "bold") {
      for (const p of pc.s.split(/(\$[^$]+\$)/)) {
        if (!p) continue;
        if (p.startsWith("$")) for (const r of parseMath(p.slice(1, -1))) runs.push(mk(r.t, { ...r, bold: true }));
        else emitText(p, true);
      }
    } else if (pc.kind === "italic") runs.push(mk(pc.s, { italic: true }));
    else if (pc.kind === "code") runs.push(mk(pc.s, { font: { ascii: "Consolas", hAnsi: "Consolas", eastAsia: F_BODY.eastAsia } }));
    else for (const r of parseMath(pc.s)) runs.push(mk(r.t, r));
  }
  return runs;
}

// ---------------------------------------------------------------- ブロック要素
const bodySpacing = { before: 0, after: 0, line: LINE, lineRule: EXACT };

function bodyParagraph(text, { continued = false } = {}) {
  return new Paragraph({
    children: runsFromInline(styleRefs(text)),
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: continued ? 0 : HP(BODY_PT) * 10 },     // 1字下げ（11 pt）。数式の後に続く文は下げない
    spacing: bodySpacing,
  });
}

// 表題「Figure n.m: …」「Table n.m: …」（Kang修論と同じく番号を太字）
function captionRuns(md) {
  const m = md.match(/^\*\*(図|表|Figure|Table)\s*([0-9]+\.[0-9]+)\*\*\s*(.*)$/);
  if (!m) return runsFromInline(md, { size: CAPTION_PT });
  const label = JA ? `${m[1]}${m[2]}：` : `${m[1]} ${m[2]}: `;
  return [new TextRun({ text: label, bold: true, size: HP(CAPTION_PT), font: F_BODY }),
          ...runsFromInline(m[3], { size: CAPTION_PT })];
}
function figureCaption(md) {
  return new Paragraph({
    children: captionRuns(md), alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 100, after: 280, line: 360, lineRule: EXACT },
  });
}
function tableCaption(md) {
  return new Paragraph({
    children: captionRuns(md), alignment: AlignmentType.JUSTIFIED, keepNext: true, keepLines: true,
    spacing: { before: 200, after: 80, line: 360, lineRule: EXACT },
  });
}

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|")) s = s.slice(0, -1);
  return s.split("|").map((c) => c.trim());
}

function colWidths(rows, total, size = TABLE_PT) {
  // 列幅: まず各列の「折り返せない最長の語」と見出し語が収まる最小幅を確保し、残りを文字量に応じて配る
  const n = rows[0].length;
  const units = (s) => [...plainText(s)].reduce((a, ch) => a + (/[　-鿿＀-￯]/.test(ch) ? 2 : 1), 0);
  const UNIT = Math.round(size * 10 * 0.55) + 4;          // 半角1字の幅（twip）の目安
  const PAD = 200;                                           // セルの左右余白
  const longestToken = (s) => Math.max(0, ...plainText(s.replace(/<br>/g, " "))
    .split(/[\s、，,／/]+|(?<=[）)])/).map(units));
  const minW = new Array(n).fill(0), w = new Array(n).fill(0);
  rows.forEach((r, ri) => r.forEach((c, k) => {
    const tok = ri === 0 ? Math.min(units(c), 14) : longestToken(c || "");
    minW[k] = Math.max(minW[k], Math.min(tok, 22) * UNIT + PAD);
    w[k] = Math.max(w[k], Math.min(units((c || "").replace(/<br>/g, " ")), 90));
  }));
  let sumMin = minW.reduce((a, b) => a + b, 0);
  if (sumMin > total) { for (let k = 0; k < n; k++) minW[k] = Math.floor(minW[k] * total / sumMin); sumMin = total; }
  const weights = w.map((x) => Math.sqrt(Math.max(x, 4)));
  const sw = weights.reduce((a, b) => a + b, 0);
  const cols = minW.map((m, k) => m + Math.floor(((total - sumMin) * weights[k]) / sw));
  cols[n - 1] += total - cols.reduce((a, b) => a + b, 0);
  return cols;
}

function cellParas(text, { bold = false, size = TABLE_PT, align = AlignmentType.LEFT, color, keepNext = false } = {}) {
  return (text || "").split(/<br\s*\/?>/).map((p) => new Paragraph({
    children: runsFromInline(p, { size, bold: bold || undefined, color }),
    alignment: align, keepNext, keepLines: keepNext,
    spacing: { before: 10, after: 10, line: 250 },
  }));
}

const LINE_BORDER = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const ALL_BORDERS = { top: LINE_BORDER, bottom: LINE_BORDER, left: LINE_BORDER, right: LINE_BORDER };

function dataTable(lines) {
  const rows = lines.map(splitRow);
  const aligns = (rows[1] || []).map((s) => (/^:-+:$/.test(s) ? AlignmentType.CENTER : AlignmentType.LEFT));
  const header = rows[0];
  const body = rows.slice(2);
  const n = header.length;
  for (const r of [header, ...body]) while (r.length < n) r.push("");
  const size = n >= 8 ? 8 : n >= 6 ? 9 : TABLE_PT;        // 列の多い表は文字を小さくする
  const widths = colWidths([header, ...body], CONTENT_W, size);
  const mkRow = (r, isHead) => new TableRow({
    tableHeader: isHead, cantSplit: true,
    children: r.map((c, k) => new TableCell({
      width: { size: widths[k], type: WidthType.DXA }, borders: ALL_BORDERS, verticalAlign: VerticalAlign.CENTER,
      shading: DRAFT && isHead ? { type: ShadingType.CLEAR, color: "auto", fill: "E7E6E6" } : undefined,
      margins: { top: 30, bottom: 30, left: 70, right: 70 },
      children: cellParas(c, { bold: isHead, size, align: isHead ? AlignmentType.CENTER : aligns[k] }),
    })),
  });
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths,
    rows: [mkRow(header, true), ...body.map((r) => mkRow(r, false))],
  });
}

// 図の代わりの枠。パネルごとの矩形に説明文を入れ、実際の図に近い高さをとる（頁数の見積もりのため）。
function figureBox(lines) {
  const rows = lines.map(splitRow);
  const header = rows[0];
  const body = rows.slice(2).filter((r) => r.some((c) => c !== ""));
  const n = header.length;
  for (const r of [header, ...body]) while (r.length < n) r.push("");
  const widths = new Array(n).fill(Math.floor(CONTENT_W / n));
  widths[n - 1] += CONTENT_W - widths.reduce((a, b) => a + b, 0);
  const total = n === 1 ? 4600 : n === 2 ? 4000 : 3400;    // 8.1 / 7.1 / 6.0 cm
  const rowH = Math.max(Math.round(total / Math.max(body.length, 1)), 1300);
  const border = { style: BorderStyle.SINGLE, size: 6, color: "7F7F7F" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const mkRow = (r, isHead) => new TableRow({
    cantSplit: true,
    height: isHead ? undefined : { value: rowH, rule: HeightRule.ATLEAST },
    children: r.map((c, k) => new TableCell({
      width: { size: widths[k], type: WidthType.DXA }, borders, verticalAlign: VerticalAlign.CENTER,
      margins: { top: 40, bottom: 40, left: 90, right: 90 },
      children: cellParas(c, { bold: isHead, size: FIG_PT, align: AlignmentType.CENTER, color: "404040", keepNext: true }),
    })),
  });
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths,
    rows: [mkRow(header, true), ...body.map((r) => mkRow(r, false))],
  });
}

function displayMath(src) {
  const tagM = src.match(/\\tag\{([^}]*)\}/);
  const runs = parseMath(src).map((r) => new TextRun({
    text: r.t, size: HP(BODY_PT), font: F_BODY, italics: r.italic, subScript: r.sub, superScript: r.sup,
  }));
  if (tagM) runs.push(new TextRun({ text: `\t(${tagM[1]})`, size: HP(BODY_PT), font: F_BODY }));
  return new Paragraph({
    children: [new TextRun({ text: "\t", size: HP(BODY_PT) }), ...runs],
    tabStops: [{ type: TabStopType.CENTER, position: Math.round(CONTENT_W / 2) },
               { type: TabStopType.RIGHT, position: CONTENT_W }],
    spacing: { before: 60, after: 60, line: LINE, lineRule: LineRuleType.AT_LEAST },
  });
}

function listItem(text, marker) {
  // 番号はMarkdownに書かれた数字をそのまま使う（途中に空行や段落があっても番号がずれない）
  return new Paragraph({
    children: [new TextRun({ text: `${marker}\t`, size: HP(BODY_PT), font: F_BODY }), ...runsFromInline(styleRefs(text))],
    tabStops: [{ type: TabStopType.LEFT, position: 440 }],
    indent: { left: 440, hanging: 440 },
    alignment: AlignmentType.JUSTIFIED,
    spacing: bodySpacing,
  });
}

function referenceParagraph(text) {
  const m = text.match(/^\[(\d+)\]\.\s*(.*)$/);
  return new Paragraph({
    children: [new TextRun({ text: `[${m[1]}]. `, size: HP(BODY_PT), font: F_BODY }), ...runsFromInline(m[2])],
    indent: { left: 440, hanging: 440 },
    spacing: bodySpacing,
  });
}

// ---------------------------------------------------------------- Markdown → ブロック
const tocEntries = [];   // {title, level}
const HEAD_SIZE = [16, 12, 11];

function convert(md, { refs = false } = {}) {
  const lines = cleanFinal(md).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = Math.min(h[1].length, 3);
      const text = h[2];
      tocEntries.push({ title: plainText(text), level });
      blocks.push(new Paragraph({
        heading: [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3][level - 1],
        children: runsFromInline(text, { font: F_HEAD, size: HEAD_SIZE[level - 1], bold: true }),
        pageBreakBefore: level === 1,
      }));
      i++;
      continue;
    }
    if (/^---\s*$/.test(line) || /^<\/?div/.test(line.trim()) || line.trim() === "") { i++; continue; }

    if (line.startsWith(">")) {                                   // 図（引用ブロック）
      const q = [];
      while (i < lines.length && lines[i].startsWith(">")) { q.push(lines[i].replace(/^>\s?/, "")); i++; }
      const content = q.filter((l) => l.trim() !== "");
      const tbl = content.filter((l) => l.trim().startsWith("|"));
      if (/^\*\*(図|Figure)\s*[0-9]/.test(content[0] || "") && tbl.length >= 2) {
        blocks.push(figureBox(tbl), figureCaption(content[0]));
      } else {
        for (const l of content) blocks.push(bodyParagraph(l));
      }
      continue;
    }
    if (line.trim().startsWith("|")) {                            // 表
      const tbl = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) { tbl.push(lines[i]); i++; }
      blocks.push(dataTable(tbl), new Paragraph({ children: [], spacing: { before: 0, after: 0, line: 300, lineRule: EXACT } }));
      continue;
    }
    if (/^\*\*(表|Table)\s*[0-9]/.test(line)) { blocks.push(tableCaption(line)); i++; continue; }
    if (line.trim().startsWith("$$")) {                           // 別行立て数式
      let s = line.trim();
      while (!(s.length > 2 && s.endsWith("$$"))) { i++; s += " " + lines[i].trim(); }
      const dm = displayMath(s.slice(2, -2).trim());
      dm.__math = true;
      blocks.push(dm);
      i++;
      continue;
    }
    if (refs && /^\[\d+\]\./.test(line)) { blocks.push(referenceParagraph(line.trim())); i++; continue; }
    const lm = line.match(/^(\s*)(-|\d+\.)\s+(.*)$/);
    if (lm) { blocks.push(listItem(lm[3], lm[2] === "-" ? "•" : lm[2])); i++; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() !== "" && !/^(#|>|\||\$\$|-\s|\d+\.\s)/.test(lines[i].trim())) {
      para.push(lines[i].trim());
      i++;
    }
    if (para.length) {
      const prevIsMath = blocks.length && blocks[blocks.length - 1].__math;
      const continued = prevIsMath && (JA ? /^[ぁ-ん]/ : /^[a-z]/).test(para[0]);
      blocks.push(bodyParagraph(para.join(JA ? "" : " "), { continued }));
    } else i++;
  }
  return blocks;
}

// ---------------------------------------------------------------- 前付け（表紙・提出年月・署名欄・要旨）
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const frontMd = read("00_front_matter.md");
const meta = {};
for (const m of frontMd.matchAll(/^-\s*([^:：\n]+)[:：]\s*(.+)$/gm)) meta[m[1].trim()] = m[2].trim();
const M = JA
  ? { title: meta["題目"], sub: meta["英文題目"], sup: meta["指導教員"], school: meta["研究科"], dept: meta["専攻"],
      name: meta["氏名"], date: meta["提出年月"] }
  : { title: meta["Title"], sub: meta["Japanese title"], sup: meta["Supervisor"], school: meta["Graduate school"],
      dept: meta["Department"], name: meta["Name"], date: meta["Submitted"] };
const abstractMd = frontMd.split(/^# .*$/m)[2] || "";
const spaced = (s) => [...s.replace(/\s+/g, "")].join(" ");    // 「関 口 恒 輝」のように1字ずつ空ける

const TITLE_LINE = 320;   // 表紙の行送り16 pt。各行の位置はKang修論の表紙（上端からの距離）に合わせた
const tp = (text, { size = 11, bold = false, align = AlignmentType.CENTER, before = 0, after = 0, font = F_TITLE, indent, line = TITLE_LINE } = {}) =>
  new Paragraph({
    alignment: align, indent,
    spacing: { before, after, line, lineRule: EXACT },
    children: text ? [new TextRun({ text, size: HP(size), bold, font })] : [],
  });
const titleText = (text, before) => new Paragraph({
  alignment: AlignmentType.CENTER, indent: { left: 400, right: 400 },
  spacing: { before, after: 0, line: TITLE_LINE, lineRule: EXACT },
  children: [new TextRun({ text, size: HP(11), font: F_BODY })],
});

const frontPages = [
  // 表紙（修士学位論文 約200 pt、題目 約293 pt、指導教員 約470 pt、研究科 約617 pt、氏名 約730 pt）
  tp(spaced("修士学位論文"), { size: 16, bold: true, before: 2300, line: 480 }),
  tp(spaced("題目"), { align: AlignmentType.LEFT, before: 1380 }),
  titleText(M.title, 200),
  titleText(`（${M.sub}）`, 160),
  tp(`指導教員　　　　　${M.sup}`, { before: 1300 }),
  tp(M.school, { before: 2600 }),
  tp(`（${M.dept}）`, { before: 400 }),
  tp(`${spaced("氏名")}　　　　${spaced(M.name)}`, { before: 1200 }),
  // 提出年月・調査委員
  new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { before: 400, line: 400, lineRule: EXACT },
                  children: [new TextRun({ text: `提出年月　　　　${M.date}`, size: HP(11), font: F_TITLE })] }),
  tp(spaced("調査委員"), { bold: true, before: 10700 }),
  // 署名欄（3本の線）
  ...[0, 1, 2].map((k) => new Paragraph({
    pageBreakBefore: k === 0,
    indent: { left: 1440, right: 1440 },
    spacing: { before: k === 0 ? 1100 : 420, after: 0, line: 400, lineRule: EXACT },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } },
    children: [],
  })),
  // 要旨
  new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 120, line: 480, lineRule: EXACT },
                  children: [new TextRun({ text: JA ? "要旨" : "Abstract", bold: true, size: HP(16), font: F_HEAD })] }),
  ...convert(abstractMd),
];

// ---------------------------------------------------------------- 本文
const CHAPTERS = ["01_introduction.md", "02_methods.md", "03_results.md", "04_discussion.md", "05_conclusions.md"];
const bodyBlocks = [];
CHAPTERS.forEach((f) => bodyBlocks.push(...convert(read(f))));
bodyBlocks.push(...convert(read("06_references.md"), { refs: true }));
const bodyToc = tocEntries;   // 要旨には見出しがないので、すべて本文の見出し

// 目次の右端タブを本文幅に合わせる（docx の既定は Letter 幅）
TableOfContents.prototype.getTabStopsForLevel = function () {
  return [{ type: TabStopType.RIGHT, position: CONTENT_W, leader: "dot" }];
};

function buildDoc(pages) {
  const toc = new TableOfContents(JA ? "目次" : "Contents", {
    headingStyleRange: "1-3",
    beginDirty: !pages,
    cachedEntries: bodyToc.map((e) => ({ title: e.title, level: e.level, page: pages ? (pages[e.key] ?? "") : "00" })),
  });
  const tocHead = new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 120, line: 480, lineRule: EXACT },
    children: [new TextRun({ text: JA ? "目次" : "Contents", bold: true, size: HP(14), font: F_HEAD })] });
  const pageFooter = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
    children: [new TextRun({ children: ["-", PageNumber.CURRENT, "-"], size: HP(11), font: F_BODY })] })] });
  const draftHeader = new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
    children: [new TextRun({ text: JA ? "下書き　【実測】青　【計算】緑　【文献】紫　【予測】赤　〔 〕未記入・要確認"
                                      : "Draft — [MEAS] blue, [CALC] green, [LIT] purple, [PRED] red, [to be …] yellow",
                             size: HP(8), color: "808080", font: F_BODY })] })] });
  const tocStyle = (id, level) => ({
    id, name: `toc ${level}`, basedOn: "Normal", next: "Normal",
    run: { font: F_BODY, size: HP(BODY_PT) },
    paragraph: { indent: { left: (level - 1) * 220 }, spacing: { before: 0, after: 0, line: LINE, lineRule: EXACT } },
  });
  const headingStyle = (id, name, size, before, after, outlineLevel, indentLeft = 0) => ({
    id, name, basedOn: "Normal", next: "Normal", quickFormat: true,
    run: { font: F_HEAD, size: HP(size), bold: true, color: "000000" },
    paragraph: { spacing: { before, after, line: Math.max(LINE, HP(size) * 30), lineRule: EXACT }, indent: { left: indentLeft },
                 keepNext: true, keepLines: true, outlineLevel },
  });
  return new Document({
    creator: M.name,
    title: M.title,
    features: { updateFields: !pages },
    styles: {
      default: { document: { run: { font: F_BODY, size: HP(BODY_PT) } } },
      paragraphStyles: [
        headingStyle("Heading1", "Heading 1", HEAD_SIZE[0], 0, 120, 0, 560),
        headingStyle("Heading2", "Heading 2", HEAD_SIZE[1], 200, 0, 1),
        headingStyle("Heading3", "Heading 3", HEAD_SIZE[2], 120, 0, 2),
        tocStyle("TOC1", 1), tocStyle("TOC2", 2), tocStyle("TOC3", 3),
      ],
    },
    numbering: { config: [{ reference: "bullet", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•",
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 440, hanging: 440 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: PAGE_W, height: PAGE_H },
        margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, header: 850, footer: 1191 },
        pageNumbers: { start: 1 } } },
      footers: { default: pageFooter },
      headers: DRAFT ? { default: draftHeader } : undefined,
      children: [...frontPages, tocHead, toc, ...bodyBlocks],
    }],
  });
}

// ---------------------------------------------------------------- 2パス組版（目次の頁番号を埋める）
const norm = (s) => s.normalize("NFKC").replace(/\s+/g, "");
bodyToc.forEach((e) => { e.key = norm(e.title); });

function findPages(pdfText) {
  const pages = pdfText.split("\f").map((p) => p.split("\n").map(norm).filter(Boolean));
  const out = {};
  // 目次の頁を飛ばすため、最初の章見出しと完全に一致する行がある頁から探し始める
  let cur = pages.findIndex((ls) => ls.includes(bodyToc[0].key));
  if (cur < 0) return null;
  for (const e of bodyToc) {
    const num = e.key.match(/^(第\d+章|Chapter\d+|\d+(?:\.\d+)*)/);
    for (let p = cur; p < pages.length; p++) {
      const hit = pages[p].some((l) => l === e.key ||
        (num && l.startsWith(num[1]) && l.length >= Math.min(12, e.key.length) && e.key.startsWith(l)));
      if (hit) { out[e.key] = String(p + 1); cur = p; break; }
    }
  }
  return out;
}

async function main() {
  let pages = null;
  if (PAGINATE) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "thesis_"));
    try {
      const pass1 = path.join(tmp, "pass1.docx");
      fs.writeFileSync(pass1, await Packer.toBuffer(buildDoc(null)));
      const cmd = (process.env.SOFFICE_CMD || "soffice").split(" ");
      execFileSync(cmd[0], [...cmd.slice(1), `-env:UserInstallation=file://${tmp}/profile`, "--headless",
        "--convert-to", "pdf", "--outdir", tmp, pass1], { stdio: "ignore", env: { ...process.env, SAL_USE_VCLPLUGIN: "svp" } });
      execFileSync("pdftotext", [path.join(tmp, "pass1.pdf"), path.join(tmp, "pass1.txt")]);
      pages = findPages(fs.readFileSync(path.join(tmp, "pass1.txt"), "utf8"));
      const missing = bodyToc.filter((e) => !pages || !pages[e.key]).map((e) => e.title);
      if (missing.length) console.warn("頁番号が見つからない見出し:", missing.join(" / "));
    } catch (err) {
      console.warn("2パス組版を省略しました（LibreOfficeまたはpdftotextが使えません）:", err.message.split("\n")[0]);
      pages = null;
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
  const buf = await Packer.toBuffer(buildDoc(pages));
  fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
  fs.writeFileSync(OUT, buf);
  console.log("wrote", OUT, buf.length, "bytes", pages ? "(目次の頁番号入り)" : "(目次は Word で更新)");
}
main();
