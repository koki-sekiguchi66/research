// thesis/ja または thesis/en の章別Markdownから修論のWord（.docx）を作る。
// 使い方: node thesis/scripts/build_docx.js ja <出力.docx>
//         node thesis/scripts/build_docx.js en <出力.docx>
// 対応する記法: 見出し(#〜###)、段落、**太字**、`コード`、$数式$/$$数式$$、表、
// 引用ブロック（図の枠／注記）、箇条書き、番号付きリスト、区分タグ（【予測】・[PRED] など）。
"use strict";
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType,
  AlignmentType, HeadingLevel, BorderStyle, ShadingType, PageNumber, Footer, Header,
  NumberFormat, TableOfContents, LevelFormat, TabStopType, PageBreak, VerticalAlign,
} = require("docx");

const LANG = process.argv[2];
const OUT = process.argv[3];
if (!["ja", "en"].includes(LANG) || !OUT) {
  console.error("usage: node build_docx.js ja|en out.docx");
  process.exit(1);
}
const SRC = path.join(__dirname, "..", LANG);
const JA = LANG === "ja";

// ---------------------------------------------------------------- 体裁
const PAGE_W = 11906, MARGIN_L = 1701, MARGIN_R = 1417; // A4, 左30 mm（綴じ代）・右25 mm
const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R;
const BODY_PT = JA ? 11 : 12;
const TABLE_PT = JA ? 9 : 9.5;
const LINE = JA ? 340 : 360;            // 行間（240 = 1行）
const F_BODY = JA ? { ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia: "Yu Mincho", cs: "Times New Roman" }
                  : { ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia: "Yu Mincho", cs: "Times New Roman" };
const F_HEAD = JA ? { ascii: "Arial", hAnsi: "Arial", eastAsia: "Yu Gothic", cs: "Arial" }
                  : { ascii: "Arial", hAnsi: "Arial", eastAsia: "Yu Gothic", cs: "Arial" };
const COLORS = { pred: "C00000", meas: "1F4E9F", calc: "2E7D32", lit: "6A3D9A" };
const HP = (pt) => Math.round(pt * 2); // half-points

// ---------------------------------------------------------------- 数式（LaTeXの一部）→ 文字列ランの配列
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
  // 戻り値: [{t, italic, sub, sup}]
  let i = 0;
  const out = [];
  const push = (t, o = {}) => out.push({ t, italic: !!o.italic, sub: !!o.sub, sup: !!o.sup });
  function readGroup() {
    // { ... } または単一トークンを読み、その部分文字列を返す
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
  function emitSub(content, kind) {
    for (const r of parseMath(content)) out.push({ ...r, sub: kind === "sub", sup: kind === "sup" });
  }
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
      if (name === "," || name === ";" || name === ":") { push(" "); continue; }
      if (name === " ") { push(" "); continue; }
      if (name === "quad") { push(" "); continue; }
      if (name === "%" || name === "_" || name === "{" || name === "}" || name === "#") { push(name); continue; }
      if (UPRIGHT_FUNCS.has(name)) { push(name); continue; }
      if (SYM[name] !== undefined) {
        const s = SYM[name];
        const isGreekLower = /[α-ωε]/.test(s) && !GREEK_UPPER.has(s);
        push(s, { italic: isGreekLower });
        continue;
      }
      push(name); // 未知のコマンドはそのまま
      continue;
    }
    if (c === "_" || c === "^") {
      i++;
      const g = readGroup();
      if (c === "^" && (g === "\\circ")) { push("°"); continue; }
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
  // 隣接する同書式ランを結合
  const merged = [];
  for (const r of out) {
    const last = merged[merged.length - 1];
    if (last && last.italic === r.italic && last.sub === r.sub && last.sup === r.sup) last.t += r.t;
    else merged.push({ ...r });
  }
  return merged;
}

// ---------------------------------------------------------------- インライン書式 → TextRun
function tagColor(tag) {
  if (/予測|PRED/.test(tag)) return COLORS.pred;
  if (/実測|MEAS/.test(tag)) return COLORS.meas;
  if (/計算|CALC/.test(tag)) return COLORS.calc;
  if (/文献|LIT/.test(tag)) return COLORS.lit;
  return null;
}

const TAG_RE = JA
  ? /(【[^】]*(?:実測|予測|計算|文献)[^】]*】|〔[^〕]*〕)/
  : /(\[[^\]]*\b(?:MEAS|PRED|CALC|LIT)\b[^\]]*\]|\[(?:to be filled|to be verified|first page to be verified)[^\]]*\])/;

function runsFromInline(text, base = {}) {
  // base: {bold, size, color, font}
  const runs = [];
  const size = HP(base.size || BODY_PT);
  const font = base.font || F_BODY;
  const mk = (t, o = {}) => new TextRun({
    text: t, size, font: o.font || font,
    bold: o.bold ?? base.bold, italics: o.italic, subScript: o.sub, superScript: o.sup,
    color: o.color || base.color, highlight: o.highlight,
  });
  // リンク [text](url) → text、<br> は呼び出し側で分割済み
  text = text.replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, "$1");
  // トークン化: **bold**, `code`, $math$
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
    // 区分タグに色を付ける
    const parts = s.split(TAG_RE);
    for (const p of parts) {
      if (!p) continue;
      if (TAG_RE.test(p) && new RegExp("^" + TAG_RE.source + "$").test(p)) {
        const col = tagColor(p);
        if (col) runs.push(mk(p, { color: col, bold: true }));
        else runs.push(mk(p, { highlight: "yellow" }));
      } else runs.push(mk(p, { bold }));
    }
  };
  for (const pc of pieces) {
    if (pc.kind === "text") emitText(pc.s, undefined);
    else if (pc.kind === "bold") {
      // 太字の中に数式が入ることがある
      const inner = pc.s.split(/(\$[^$]+\$)/);
      for (const p of inner) {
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
const SMALL_GAP = { before: 0, after: 60, line: LINE };

function bodyParagraph(text) {
  return new Paragraph({
    children: runsFromInline(text),
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: JA ? HP(BODY_PT) * 10 : 360 },
    spacing: { before: 0, after: JA ? 0 : 120, line: LINE },
  });
}

function captionParagraph(text, { keepNext = false, before = 60, after = 160 } = {}) {
  return new Paragraph({
    children: runsFromInline(text, { size: BODY_PT - 1 }),
    alignment: AlignmentType.CENTER,
    keepNext,
    spacing: { before, after, line: 280 },
  });
}

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|")) s = s.slice(0, -1);
  return s.split("|").map((c) => c.trim());
}

function colWidths(rows, total) {
  const n = rows[0].length;
  const len = (s) => [...s.replace(/\$[^$]*\$/g, "xx").replace(/\*\*/g, "").replace(/<br>/g, " ")]
    .reduce((a, ch) => a + (/[　-鿿＀-￯]/.test(ch) ? 2 : 1), 0);
  const w = new Array(n).fill(0);
  for (const r of rows) for (let k = 0; k < n; k++) w[k] = Math.max(w[k], Math.min(len(r[k] || ""), 90));
  const weights = w.map((x) => Math.max(Math.sqrt(Math.max(x, 4)), 2.2));
  const sum = weights.reduce((a, b) => a + b, 0);
  const cols = weights.map((x) => Math.floor((total * x) / sum));
  cols[n - 1] += total - cols.reduce((a, b) => a + b, 0);
  return cols;
}

function cellParas(text, { bold = false, size = TABLE_PT, align = AlignmentType.LEFT } = {}) {
  const parts = (text || "").split(/<br\s*\/?>/);
  return parts.map((p) => new Paragraph({
    children: runsFromInline(p, { size, bold: bold || undefined }),
    alignment: align,
    spacing: { before: 20, after: 20, line: 260 },
  }));
}

function buildTable(lines, { figure = false } = {}) {
  const rows = lines.map(splitRow);
  const sep = rows[1] || [];
  const aligns = sep.map((s) => (/^:-+:$/.test(s) ? AlignmentType.CENTER : AlignmentType.LEFT));
  const header = rows[0];
  const body = rows.slice(2);
  const all = [header, ...body];
  const n = header.length;
  for (const r of all) while (r.length < n) r.push("");
  const widths = colWidths(all, CONTENT_W);
  const border = figure
    ? { style: BorderStyle.DASHED, size: 6, color: "7F7F7F" }
    : { style: BorderStyle.SINGLE, size: 4, color: "808080" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const mkRow = (r, isHead) => new TableRow({
    tableHeader: isHead && !figure,
    cantSplit: true,
    children: r.map((c, k) => new TableCell({
      width: { size: widths[k], type: WidthType.DXA },
      borders,
      verticalAlign: VerticalAlign.CENTER,
      shading: isHead ? { type: ShadingType.CLEAR, color: "auto", fill: figure ? "E7E6E6" : "D9E2F3" }
                      : (figure ? { type: ShadingType.CLEAR, color: "auto", fill: "F7F7F7" } : undefined),
      margins: { top: 40, bottom: 40, left: 80, right: 80 },
      children: cellParas(c, { bold: isHead, align: isHead ? AlignmentType.CENTER : aligns[k],
                               size: figure ? TABLE_PT - 0.5 : TABLE_PT }),
    })),
  });
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: widths,
    rows: [mkRow(header, true), ...body.map((r) => mkRow(r, false))],
  });
}

function displayMath(src) {
  const tagM = src.match(/\\tag\{([^}]*)\}/);
  const tag = tagM ? tagM[1] : null;
  const runs = parseMath(src).map((r) => new TextRun({
    text: r.t, size: HP(BODY_PT), font: F_BODY, italics: r.italic, subScript: r.sub, superScript: r.sup,
  }));
  if (tag) {
    runs.push(new TextRun({ text: `\t(${tag})`, size: HP(BODY_PT), font: F_BODY }));
  }
  return new Paragraph({
    children: [new TextRun({ text: "\t", size: HP(BODY_PT) }), ...runs],
    tabStops: [
      { type: TabStopType.CENTER, position: Math.round(CONTENT_W / 2) },
      { type: TabStopType.RIGHT, position: CONTENT_W },
    ],
    spacing: { before: 120, after: 120, line: LINE },
  });
}

let listInstance = 0;
function listParagraph(text, ordered, inst) {
  return new Paragraph({
    children: runsFromInline(text),
    numbering: { reference: ordered ? "num" : "bullet", level: 0, instance: inst },
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 0, after: 40, line: LINE },
  });
}

function referenceParagraph(num, text) {
  return new Paragraph({
    children: [new TextRun({ text: `[${num}]\t`, size: HP(BODY_PT - 1), font: F_BODY }),
               ...runsFromInline(text, { size: BODY_PT - 1 })],
    tabStops: [{ type: TabStopType.LEFT, position: 567 }],
    indent: { left: 567, hanging: 567 },
    spacing: { before: 0, after: 60, line: 280 },
  });
}

function noteBox(lines) {
  // 注記の引用ブロック → 網掛けの段落
  const text = lines.join(" ");
  return new Paragraph({
    children: runsFromInline(text, { size: BODY_PT - 1 }),
    shading: { type: ShadingType.CLEAR, color: "auto", fill: "FFF8E1" },
    border: {
      top: { style: BorderStyle.SINGLE, size: 6, color: "BF9000", space: 4 },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: "BF9000", space: 4 },
      left: { style: BorderStyle.SINGLE, size: 6, color: "BF9000", space: 4 },
      right: { style: BorderStyle.SINGLE, size: 6, color: "BF9000", space: 4 },
    },
    spacing: { before: 120, after: 200, line: 300 },
  });
}

// ---------------------------------------------------------------- Markdown → ブロック
function convert(md, { skipH1 = false, demote = 0, refs = false, skipSections = [], firstNoBreak = false } = {}) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  let skipping = false;
  let firstH1 = true;
  while (i < lines.length) {
    let line = lines[i];
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      let level = h[1].length - demote;
      const text = h[2];
      if (skipSections.some((s) => text.startsWith(s))) { skipping = true; i++; continue; }
      skipping = false;
      if (h[1].length === 1 && skipH1) { i++; continue; }
      level = Math.max(level, 1);
      const hl = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3, HeadingLevel.HEADING_4][level - 1];
      blocks.push(new Paragraph({
        heading: hl,
        children: runsFromInline(text, { font: F_HEAD, size: [16, 13, 11.5, 11][level - 1], bold: true }),
        pageBreakBefore: level === 1 && !(firstNoBreak && firstH1),
      }));
      if (level === 1) firstH1 = false;
      i++;
      continue;
    }
    if (skipping) { i++; continue; }
    if (/^---\s*$/.test(line) || /^<\/?div/.test(line.trim())) { i++; continue; }
    if (line.trim() === "") { i++; continue; }

    // 引用ブロック
    if (line.startsWith(">")) {
      const q = [];
      while (i < lines.length && lines[i].startsWith(">")) { q.push(lines[i].replace(/^>\s?/, "")); i++; }
      const content = q.filter((l) => l.trim() !== "");
      const isFig = /^\*\*(図|Figure)\s*[0-9]/.test(content[0] || "");
      if (isFig) {
        const caption = content[0];
        const tbl = content.filter((l) => l.trim().startsWith("|"));
        if (tbl.length >= 2) blocks.push(buildTable(tbl, { figure: true }));
        blocks.push(captionParagraph(caption));
      } else {
        // 段落ごとに分ける（空行区切り）
        let buf = [];
        for (const l of q) {
          if (l.trim() === "") { if (buf.length) { blocks.push(noteBox(buf)); buf = []; } }
          else buf.push(l);
        }
        if (buf.length) blocks.push(noteBox(buf));
      }
      continue;
    }
    // 表
    if (line.trim().startsWith("|")) {
      const tbl = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) { tbl.push(lines[i]); i++; }
      blocks.push(buildTable(tbl));
      blocks.push(new Paragraph({ children: [], spacing: { before: 0, after: 120 } }));
      continue;
    }
    // 表題（表は上に表題）
    if (/^\*\*(表|Table)\s*[0-9]/.test(line)) {
      blocks.push(captionParagraph(line, { keepNext: true, before: 160, after: 60 }));
      i++;
      continue;
    }
    // 別行立て数式
    if (line.trim().startsWith("$$")) {
      let s = line.trim();
      while (!(s.length > 2 && s.endsWith("$$"))) { i++; s += " " + lines[i].trim(); }
      blocks.push(displayMath(s.slice(2, -2).trim()));
      i++;
      continue;
    }
    // リスト
    const lm = line.match(/^(\s*)(-|\d+\.)\s+(.*)$/);
    if (lm) {
      const ordered = lm[2] !== "-";
      const inst = ++listInstance;
      while (i < lines.length) {
        const mm = lines[i].match(/^(\s*)(-|\d+\.)\s+(.*)$/);
        if (!mm) break;
        if (refs && mm[2] !== "-") blocks.push(referenceParagraph(mm[2].replace(".", ""), mm[3]));
        else blocks.push(listParagraph(mm[3], mm[2] !== "-", inst));
        i++;
      }
      continue;
    }
    // 通常段落（次の空行まで）
    const para = [];
    while (i < lines.length && lines[i].trim() !== "" && !/^(#|>|\||\$\$|-\s|\d+\.\s)/.test(lines[i].trim())) {
      para.push(lines[i].trim());
      i++;
    }
    if (para.length) blocks.push(bodyParagraph(para.join(JA ? "" : " ")));
    else i++;
  }
  return blocks;
}

// ---------------------------------------------------------------- 文書の組み立て
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const T = JA ? {
  noteTitle: "この文書について",
  legend: [
    ["【実測】", COLORS.meas, "本研究で測定済みの値"],
    ["【文献】", COLORS.lit, "文献値"],
    ["【計算】", COLORS.calc, "計算・推定値"],
    ["【予測】", COLORS.pred, "今後の実験の予測値（引用不可。実験後に必ず置き換える）"],
    ["〔要記載〕〔要確認〕", null, "装置名などの書き込み箇所、書誌情報の未確認箇所（黄色）"],
  ],
  noteBody: [
    "本書は修士論文の仮完成版 v0.1（2026年12月4日）である。2026年12月4日時点の実測データに、今後の実験（粗大粒材の700℃時効系列、DSCによる Ms 測定、中断引張後のEBSD、実験室XRD、TEM、SPring-8データの再解析）の結果を予測して書き込んでいる。",
    "【予測】の値の一覧は、リポジトリの thesis/predictions_ledger.md（P1〜P20）にある。図は点線の枠と説明文で示している。枠の説明に従って図を作り、枠と差し替えること。",
    "目次は自動目次である。開いたときに「フィールドを更新しますか」と表示されたら「はい」を選ぶ。表示されない場合は、目次を右クリックして「フィールド更新」→「目次をすべて更新する」を選ぶ。",
    "このページは提出前に削除する。",
  ],
  title: [
    { t: "令和8年度　修士論文", size: 14 },
    { t: "", size: 12 },
    { t: "V添加Fe-24Ni-0.5C準安定オーステナイト鋼における", size: 18, bold: true },
    { t: "VC析出状態が変形誘起マルテンサイト変態に及ぼす影響", size: 18, bold: true },
    { t: "", size: 12 },
    { t: "Effect of VC Precipitation State on Deformation-Induced Martensitic Transformation", size: 11.5 },
    { t: "in a V-Added Fe-24Ni-0.5C Metastable Austenitic Steel", size: 11.5 },
    { t: "", size: 12 }, { t: "", size: 12 }, { t: "", size: 12 },
    { t: "京都大学大学院工学研究科　材料工学専攻", size: 13 },
    { t: "構造物性学研究室", size: 13 },
    { t: "", size: 12 },
    { t: "指導教員　辻 伸泰 教授", size: 13 },
    { t: "", size: 12 },
    { t: "関口 恒輝（Kouki Sekiguchi）", size: 15, bold: true },
    { t: "", size: 12 }, { t: "", size: 12 },
    { t: "提出　令和9年2月〔要記載：提出日〕", size: 12 },
  ],
  tocTitle: "目次",
  header: "修士論文 仮完成版 v0.1",
  frontSkip: ["目次"],
} : {
  noteTitle: "About this document",
  legend: [
    ["[MEAS]", COLORS.meas, "measured in this study"],
    ["[LIT]", COLORS.lit, "literature value"],
    ["[CALC]", COLORS.calc, "calculated or estimated"],
    ["[PRED]", COLORS.pred, "predicted result of a future experiment (not citable; must be replaced)"],
    ["[to be filled] [to be verified]", null, "information to be added, or bibliographic data not yet checked (yellow)"],
  ],
  noteBody: [
    "This is provisional complete draft v0.1 of the master's thesis (4 December 2026). It combines the data measured up to 4 December 2026 with predicted results of the remaining experiments (700 °C aging series of the coarse-grained material, DSC measurement of Ms, EBSD after interrupted tensile tests, laboratory XRD, TEM, and re-analysis of the SPring-8 data).",
    "The predicted values are listed in thesis/predictions_ledger.md (P1–P20) in the repository. Figures are shown as dashed boxes with a description; draw each figure as described and replace the box.",
    "The table of contents is an automatic field. If Word asks whether to update fields when the file is opened, choose Yes. Otherwise right-click the table of contents and choose Update Field → Update entire table.",
    "Delete this page before submission.",
  ],
  title: [
    { t: "Master's Thesis, Academic Year 2026", size: 14 },
    { t: "", size: 12 }, { t: "", size: 12 },
    { t: "Effect of VC Precipitation State on", size: 18, bold: true },
    { t: "Deformation-Induced Martensitic Transformation", size: 18, bold: true },
    { t: "in a V-Added Fe-24Ni-0.5C Metastable Austenitic Steel", size: 18, bold: true },
    { t: "", size: 12 }, { t: "", size: 12 }, { t: "", size: 12 }, { t: "", size: 12 },
    { t: "Department of Materials Science and Engineering", size: 13 },
    { t: "Graduate School of Engineering, Kyoto University", size: 13 },
    { t: "Laboratory of Structural Materials Science", size: 13 },
    { t: "", size: 12 },
    { t: "Supervisor: Prof. Nobuhiro Tsuji", size: 13 },
    { t: "", size: 12 },
    { t: "Kouki Sekiguchi", size: 15, bold: true },
    { t: "", size: 12 }, { t: "", size: 12 },
    { t: "Submitted February 2027 [to be filled: date]", size: 12 },
  ],
  tocTitle: "Contents",
  header: "Master's thesis — provisional draft v0.1",
  frontSkip: ["Contents"],
};

// 注記ページ
const notePage = [
  new Paragraph({ children: [new TextRun({ text: T.noteTitle, bold: true, size: HP(16), font: F_HEAD })],
                  spacing: { after: 240 } }),
  ...T.noteBody.map((s) => new Paragraph({ children: runsFromInline(s), spacing: { after: 160, line: LINE } })),
  new Paragraph({ children: [new TextRun({ text: JA ? "数値の区分（文字色）" : "Classification of values (text color)",
                  bold: true, size: HP(BODY_PT), font: F_HEAD })], spacing: { before: 240, after: 120 } }),
  ...T.legend.map(([tag, col, desc]) => new Paragraph({
    children: [new TextRun({ text: tag, bold: true, color: col || undefined, highlight: col ? undefined : "yellow",
                             size: HP(BODY_PT), font: F_BODY }),
               new TextRun({ text: "　" + desc, size: HP(BODY_PT), font: F_BODY })],
    spacing: { after: 80 },
  })),
];

// 表紙
const titlePage = [
  new Paragraph({ children: [], spacing: { before: 1800 } }),
  ...T.title.map((l) => new Paragraph({
    alignment: AlignmentType.CENTER,
    children: l.t ? runsFromInline(l.t, { size: l.size, bold: l.bold, font: l.bold ? F_HEAD : F_BODY }) : [],
    spacing: { after: 80 },
  })),
];

// 前付け（要旨・記号・試料記号）。ファイル先頭の注記・表紙・手動目次は除く
let front = read("00_front_matter.md");
front = front.replace(/^#\s.*\n/, "");                               // ファイル見出し
front = front.replace(/^>.*\n(?:>.*\n)*/m, "");                      // 冒頭の注記
front = front.replace(/<div align="center">[\s\S]*?<\/div>/, "");    // 表紙
front = front.replace(/^- .*08_references\.md.*$/gm, "");             // 参照先の注記（Markdown用）
// 目次を要旨の後に入れる
const tocBlocks = [
  new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true,
                  children: [new TextRun({ text: T.tocTitle, bold: true, size: HP(16), font: F_HEAD })] }),
  new TableOfContents(T.tocTitle, { hyperlink: true, headingStyleRange: "1-2" }),
];
// 要旨の後に目次を入れる（要旨の範囲は Markdown の見出しで切り分ける）
const abstractMd = front.split(/\n## /)[1] ? "## " + front.split(/\n## /)[1] : "";
const restMd = front.split(/\n## /).slice(2).map((s) => "## " + s).join("\n");
const abstractBlocks = convert(abstractMd, { demote: 1, firstNoBreak: true });
const restBlocks = convert(restMd, { demote: 1, skipSections: T.frontSkip });

// 本文
const chapters = ["01_introduction.md", "02_methods.md", "03_process_constraint.md", "04_fine_grained.md",
  "05_coarse_grained.md", "06_discussion.md", "07_conclusions.md"];
const bodyBlocks = [];
chapters.forEach((f, k) => bodyBlocks.push(...convert(read(f), { firstNoBreak: k === 0 })));
bodyBlocks.push(...convert(read("08_references.md"), { refs: true }));

// ---------------------------------------------------------------- スタイルと番号
const headingStyle = (size, before, after, outlineLevel) => ({
  run: { font: F_HEAD, size: HP(size), bold: true, color: "000000" },
  paragraph: { spacing: { before, after }, keepNext: true, keepLines: true, outlineLevel },
});
const footer = () => new Footer({
  children: [new Paragraph({ alignment: AlignmentType.CENTER,
    children: [new TextRun({ children: [PageNumber.CURRENT], size: HP(10), font: F_BODY })] })],
});
const header = new Header({
  children: [new Paragraph({ alignment: AlignmentType.RIGHT,
    children: [new TextRun({ text: T.header, size: HP(8), color: "808080", font: F_BODY })] })],
});
const pageProps = (extra = {}) => ({
  page: { size: { width: PAGE_W, height: 16838 },
          margin: { top: 1418, bottom: 1418, left: MARGIN_L, right: MARGIN_R, header: 709, footer: 709 },
          ...extra },
});

const doc = new Document({
  creator: "Kouki Sekiguchi",
  title: JA ? "修士論文 仮完成版 v0.1" : "Master's thesis provisional draft v0.1",
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: F_BODY, size: HP(BODY_PT) } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        ...headingStyle(16, 0, 360, 0) },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        ...headingStyle(13, 360, 160, 1) },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        ...headingStyle(11.5, 240, 120, 2) },
      { id: "Heading4", name: "Heading 4", basedOn: "Normal", next: "Normal", quickFormat: true,
        ...headingStyle(11, 200, 80, 3) },
    ],
  },
  numbering: {
    config: [
      { reference: "bullet", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
      { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 567, hanging: 397 } } } }] },
    ],
  },
  sections: [
    { properties: pageProps(), children: notePage },
    { properties: pageProps(), children: titlePage },
    { properties: { ...pageProps({ pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } }) },
      footers: { default: footer() }, headers: { default: header },
      children: [...abstractBlocks, ...tocBlocks, ...restBlocks] },
    { properties: { ...pageProps({ pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } }) },
      footers: { default: footer() }, headers: { default: header },
      children: bodyBlocks },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
  fs.writeFileSync(OUT, buf);
  console.log("wrote", OUT, buf.length, "bytes");
});
