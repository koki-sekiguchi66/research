#!/usr/bin/env node
/*
 * 2026/12 Discussion のスライド構成案（.pptx）を生成する。
 *
 * 使い方（pptxgenjs が require できる環境で）:
 *   NODE_PATH=<pptxgenjs を入れた node_modules> \
 *     node 台本/scripts/build_2026-12_discussion_deck.js [12/4 ResearchReport の PDF パス]
 *
 * - 出力: 台本/build/Sekiguchi_Discussion_2026-12_slide-plan.pptx（.gitignore 済み、コミットしない）
 * - 既存スライド（12/4 ResearchReport）を流用するページは「12/04 p.X」のカードで示す。
 *   PDF のパスを渡すと pdftoppm でサムネイルを作って貼る（渡さなければ枠だけ）。
 * - 各スライドのノートには 台本/2026-12_Discussion_台本とスライド構成案.md の「読み上げ」を入れる。
 * - 環境変数 PPTX_APPLY_THEME に apply_theme.js（pptx スキル付属）のパスを入れると、
 *   テーマの色・名前も書き込む（無くてもスライドの見た目は同じ）。
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const pptxgen = require('pptxgenjs');

const ROOT = path.resolve(__dirname, '..', '..');
const SCRIPT_MD = path.join(ROOT, '台本', '2026-12_Discussion_台本とスライド構成案.md');
const OUT_DIR = path.join(ROOT, '台本', 'build');
const OUT = path.join(OUT_DIR, 'Sekiguchi_Discussion_2026-12_slide-plan.pptx');
const PDF = process.argv[2];

// ---------------------------------------------------------------- 台本の読み上げ
function loadReadouts(md) {
  const map = {};
  for (const part of md.split(/^## /m)) {
    const id = part.match(/^(S\d\d|B\d)\b/);
    if (!id) continue;
    const r = part.match(/### 読み上げ\n([\s\S]*?)(?=\n### |\n---|$)/);
    if (r) {
      map[id[1]] = r[1].trim()
        .replace(/\*\*/g, '')
        .replace(/`/g, '')
        .replace(/\$M_s\$/g, 'Ms')
        .replace(/\$([^$]*)\$/g, '$1');
    }
  }
  return map;
}
const READ = loadReadouts(fs.readFileSync(SCRIPT_MD, 'utf8'));

// ---------------------------------------------------------------- 12/4 のサムネイル
let thumbDir = null;
if (PDF && fs.existsSync(PDF)) {
  thumbDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rr1204-'));
  execFileSync('pdftoppm', ['-jpeg', '-r', '80', PDF, path.join(thumbDir, 'p')]);
}
function thumb(n) {
  if (!thumbDir) return null;
  for (const name of [`p-${String(n).padStart(2, '0')}.jpg`, `p-${n}.jpg`]) {
    const f = path.join(thumbDir, name);
    if (fs.existsSync(f)) return f;
  }
  return null;
}

// ---------------------------------------------------------------- 色・テーマ
const COL = {
  blue: '0070C0', navy: '1F3864', band: 'BDD7EE', text: '262626', grey: '7F7F7F',
  pale: 'F2F2F2', red: 'C00000', fill: 'FF0000',
  s1: '806000', s1f: 'FFF2CC', s2: '385723', s2f: 'E2F0D9', s3: '1F4E79', s3f: 'DEEBF7',
  chem: 'C55A11', chemf: 'FBE5D6', mech: '5B3F8C', mechf: 'E6E0EF',
};
const STEP = { 1: [COL.s1, COL.s1f, 'ST'], 2: [COL.s2, COL.s2f, 'CG'], 3: [COL.s3, COL.s3f, 'FG'] };
const FONT = 'Yu Gothic UI';
const THEME = {
  name: 'Sekiguchi Lab',
  headFontFace: FONT,
  bodyFontFace: FONT,
  colors: {
    dk1: '000000', lt1: 'FFFFFF', dk2: COL.navy, lt2: 'E7E6E6',
    accent1: COL.blue, accent2: COL.red, accent3: COL.s2, accent4: COL.s1,
    accent5: COL.mech, accent6: COL.chem, hlink: '0563C1', folHlink: '954F72',
  },
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
pres.author = 'Koki Sekiguchi';
pres.title = '2026/12 Discussion slide plan';
const SH = pres.shapes;

pres.defineSlideMaster({
  title: 'TITLE_SLIDE',
  background: { color: 'FFFFFF' },
  objects: [
    { rect: { x: 0, y: 2.0, w: 13.333, h: 2.75, fill: { color: COL.band } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.5, y: 2.05, w: 12.33, h: 2.65, fontSize: 34, bold: true, color: '000000', align: 'center', valign: 'middle' }, text: '' } },
    { placeholder: { options: { name: 'sub', type: 'body', x: 0.5, y: 5.0, w: 12.33, h: 1.3, fontSize: 22, color: COL.text, align: 'center', valign: 'top' }, text: '' } },
  ],
});
pres.defineSlideMaster({
  title: 'CONTENT',
  background: { color: 'FFFFFF' },
  objects: [
    { rect: { x: 0, y: 0, w: 13.333, h: 0.72, fill: { color: COL.blue } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.3, y: 0.04, w: 11.8, h: 0.64, fontSize: 24, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: 12.25, y: 0.13, w: 0.85, h: 0.46, color: 'FFFFFF', fontSize: 18, bold: true, align: 'right' },
});
pres.defineSlideMaster({
  title: 'SECTION',
  background: { color: COL.navy },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.7, w: 11.7, h: 1.2, fontSize: 40, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.8, y: 4.0, w: 11.7, h: 0.9, fontSize: 18, color: COL.s3f, align: 'center', valign: 'top' }, text: '' } },
  ],
});

// ---------------------------------------------------------------- 部品
// 【 】（実測値を入れる欄）と †（暫定値）を赤で示す
function rich(str, base = {}) {
  return String(str).split(/(【[^】]*】|†)/).filter((t) => t !== '').map((t) => {
    const hot = /^【/.test(t) || t === '†';
    return { text: t, options: Object.assign({}, base, hot ? { color: COL.fill, bold: true } : {}) };
  });
}
// 箇条書き（各項目に rich を適用）。段落の書式は先頭の run にだけ付ける。
// pptxgenjs は段落内の run ごとに <a:pPr> を書き、2つ目以降の run の <a:buNone/> が
// 箇条記号を消してしまうので、書き出し後に dedupePPr() で先頭以外の <a:pPr> を消す。
function bullets(items, base = {}, bulletOpt = { indent: 14 }) {
  const runs = [];
  items.forEach((it, i) => {
    const r = rich(it, base);
    r[0].options = Object.assign({}, r[0].options, { bullet: bulletOpt, paraSpaceAfter: 4 });
    if (i < items.length - 1) r[r.length - 1].options = Object.assign({}, r[r.length - 1].options, { breakLine: true });
    runs.push(...r);
  });
  return runs;
}
// 行ごとに段落（箇条記号なし）
function lines(items, base = {}) {
  const runs = [];
  items.forEach((it, i) => {
    const r = typeof it === 'string' ? rich(it, base) : rich(it.t, Object.assign({}, base, it.o));
    r[0].options = Object.assign({}, r[0].options, { paraSpaceAfter: 4 });
    if (i < items.length - 1) r[r.length - 1].options = Object.assign({}, r[r.length - 1].options, { breakLine: true });
    runs.push(...r);
  });
  return runs;
}
// 1つの段落に <a:pPr> が複数あれば先頭だけ残す
function dedupePPr(xml) {
  return xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (m, inner) => {
    let seen = false;
    const out = inner.replace(/<a:pPr\b[^>]*?\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/g, (pp) => {
      if (seen) return '';
      seen = true;
      return pp;
    });
    return `<a:p>${out}</a:p>`;
  });
}
function box(s, x, y, w, h, opt = {}) {
  s.addShape(opt.rounded ? SH.ROUNDED_RECTANGLE : SH.RECTANGLE, Object.assign({
    x, y, w, h, fill: { color: opt.fill || 'FFFFFF' }, line: { color: opt.line || COL.grey, width: opt.lw || 1 },
  }, opt.rounded ? { rectRadius: 0.08 } : {}, opt.dash ? { line: { color: opt.line || COL.grey, width: opt.lw || 1, dashType: 'dash' } } : {}, opt.name ? { objectName: opt.name } : {}));
}
function txt(s, runs, x, y, w, h, opt = {}) {
  s.addText(typeof runs === 'string' ? rich(runs) : runs, Object.assign({
    x, y, w, h, fontSize: 14, color: COL.text, valign: 'top', margin: 0.06, isTextBox: true,
  }, opt));
}
// 図の差し込み枠
function figPH(s, x, y, w, h, label, detail) {
  box(s, x, y, w, h, { fill: 'F7F7F7', line: '8C8C8C', dash: true, name: 'figure placeholder' });
  const runs = [{ text: '【図】' + label, options: { bold: true, fontSize: 14, color: '595959', breakLine: !!detail } }];
  if (detail) runs.push({ text: detail, options: { fontSize: 11, color: COL.grey } });
  s.addText(runs, { x: x + 0.15, y: y + 0.1, w: w - 0.3, h: h - 0.2, align: 'center', valign: 'middle', isTextBox: true });
}
// 見出しつきカード
function card(s, x, y, w, h, head, headColor, bodyFill, runs, opt = {}) {
  box(s, x, y, w, h, { fill: bodyFill || 'FFFFFF', line: headColor, lw: 1.25 });
  s.addShape(SH.RECTANGLE, { x, y, w, h: opt.headH || 0.5, fill: { color: headColor }, line: { color: headColor, width: 1.25 } });
  s.addText(head, { x: x + 0.1, y, w: w - 0.2, h: opt.headH || 0.5, fontSize: opt.headSize || 16, bold: true, color: 'FFFFFF', valign: 'middle', margin: 0, isTextBox: true });
  if (runs) txt(s, runs, x + 0.12, y + (opt.headH || 0.5) + 0.08, w - 0.24, h - (opt.headH || 0.5) - 0.14, opt.body || {});
}
// 主張の枠（赤）
function message(s, x, y, w, h, str, size = 16) {
  box(s, x, y, w, h, { fill: 'FFFFFF', line: COL.red, lw: 2 });
  txt(s, rich(str, { bold: true, fontSize: size, color: '000000' }), x + 0.15, y, w - 0.3, h, { valign: 'middle', align: 'center' });
}
function arrowDown(s, x, y, w = 0.4, h = 0.35) {
  s.addShape(SH.DOWN_ARROW, { x, y, w, h, fill: { color: COL.navy }, line: { color: COL.navy } });
}
function arrowRight(s, x, y, w = 0.32, h = 0.42) {
  s.addShape(SH.RIGHT_ARROW, { x, y, w, h, fill: { color: COL.navy }, line: { color: COL.navy } });
}
// 現在地の目印（Step 1〜3）
function tracker(s, step) {
  [1, 2, 3].forEach((i) => {
    const on = i === step;
    const x = 9.05 + (i - 1) * 1.38;
    s.addShape(SH.ROUNDED_RECTANGLE, { x, y: 7.08, w: 1.3, h: 0.3, rectRadius: 0.06, fill: { color: on ? STEP[i][0] : COL.pale }, line: { color: on ? STEP[i][0] : 'D9D9D9', width: 0.75 }, objectName: `tracker step ${i}` });
    s.addText(`Step ${i}  ${STEP[i][2]}`, { x, y: 7.08, w: 1.3, h: 0.3, fontSize: 11, bold: on, color: on ? 'FFFFFF' : 'A6A6A6', align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  });
}
// 表（文字列の 【 】 も赤にする）
function table(s, rows, opt) {
  const head = opt.headFill || COL.s3f;
  const data = rows.map((r, ri) => r.map((c, ci) => {
    const cell = typeof c === 'object' && c !== null && !Array.isArray(c) ? c : { t: c };
    const base = { fontSize: opt.fontSize || 13, color: COL.text, bold: ri === 0 || (opt.boldFirstCol && ci === 0) };
    return {
      text: rich(cell.t, base),
      options: Object.assign({
        fill: { color: ri === 0 ? head : (cell.fill || 'FFFFFF') },
        align: opt.align || 'center', valign: 'middle', margin: 0.05,
      }, cell.o || {}),
    };
  }));
  s.addTable(data, {
    x: opt.x, y: opt.y, w: opt.w, colW: opt.colW, rowH: opt.rowH,
    border: { type: 'solid', pt: 0.75, color: '7F7F7F' }, autoPage: false,
  });
}
function notes(s, id, header) {
  s.addNotes(`[${id}] ${header}\n\n${READ[id] || '（読み上げは台本を参照）'}`);
}
function content(section, title) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: section });
  s.addText(title, { placeholder: 'title' });
  return s;
}

// 既存スライドの流用
function reuse({ id, page, section, title, step, changes, key }) {
  const s = content(section, title);
  const ix = 0.45, iy = 0.95, iw = 7.6, ih = iw * 9 / 16;
  const img = thumb(page);
  if (img) {
    // 灰色の枠を先に描き、その内側にサムネイルを置く
    box(s, ix, iy, iw, ih, { fill: 'FFFFFF', line: 'A6A6A6', lw: 0.75 });
    s.addImage({ path: img, x: ix + 0.03, y: iy + 0.03, w: iw - 0.06, h: ih - 0.06, altText: `12/04 ResearchReport p.${page}` });
  } else {
    figPH(s, ix, iy, iw, ih, `12/04 ResearchReport p.${page}`, 'PDF を渡すとサムネイルが入る');
  }
  // 下段：このスライドで言うこと
  box(s, ix, iy + ih + 0.2, iw, 6.95 - (iy + ih + 0.2), { fill: COL.pale, line: COL.pale });
  txt(s, [
    { text: 'Key point  ', options: { bold: true, color: COL.blue, fontSize: 14 } },
    ...rich(key, { fontSize: 15, color: '000000' }),
  ], ix + 0.15, iy + ih + 0.25, iw - 0.3, 6.95 - (iy + ih + 0.2) - 0.1, { valign: 'middle' });
  // 右：流用カード
  const cx = 8.35, cw = 4.55;
  box(s, cx, 0.95, cw, 6.0, { fill: 'FFFFFF', line: COL.blue, lw: 1.5, rounded: true });
  txt(s, [
    { text: '既存スライドを流用', options: { fontSize: 14, bold: true, color: COL.grey, breakLine: true } },
    { text: `12/04 p.${page}`, options: { fontSize: 40, bold: true, color: COL.blue } },
  ], cx + 0.2, 1.05, cw - 0.4, 1.3);
  txt(s, [{ text: '変更点', options: { fontSize: 15, bold: true, color: '000000' } }], cx + 0.2, 2.45, cw - 0.4, 0.4);
  txt(s, bullets(changes, { fontSize: 14 }), cx + 0.2, 2.85, cw - 0.4, 4.0);
  if (step) tracker(s, step);
  notes(s, id, `12/04 ResearchReport p.${page} を流用。${changes.join(' / ')}`);
  return s;
}

// ================================================================ スライド
// ---- S01 Title
pres.addSection({ title: 'Introduction' });
{
  const s = pres.addSlide({ masterName: 'TITLE_SLIDE', sectionTitle: 'Introduction' });
  s.addText('Effect of VC Precipitation State on DIMT and Tensile Behavior of V-added Fe-Ni-C Metastable Austenitic Steel', { placeholder: 'title' });
  const dateRuns = rich('2026/12/【  】  Discussion');
  dateRuns[dateRuns.length - 1].options.breakLine = true;
  s.addText([...dateRuns, { text: 'M2  Koki Sekiguchi', options: {} }], { placeholder: 'sub' });
  notes(s, 'S01', '新規（12/04 p.1 の題目と日付を変更）。題目は主軸が伝わる形に変えた案。');
}

// ---- S02–S04 Background
reuse({ id: 'S02', page: 2, section: 'Introduction', title: 'Background: Metastable Austenitic Steel and DIMT',
  changes: ['変更なし'], key: 'DIMT keeps the work-hardening rate high and delays necking, but austenite has a low yield strength' });
reuse({ id: 'S03', page: 3, section: 'Introduction', title: 'Background: Strengthening Austenite by Grain Refinement',
  changes: ['変更なし', '短縮版では省略し、S02 で一言触れる'], key: 'Grain refinement raises YS but also changes DIMT → another route: precipitation hardening' });
reuse({ id: 'S04', page: 4, section: 'Introduction', title: 'Background: Strengthening Austenite by VC Precipitates',
  changes: ['変更なし'], key: 'Fine VC strengthens stable γ, but its effect on DIMT in metastable γ is unknown' });

// ---- S05 Objective
{
  const s = content('Introduction', 'Objective: Separate the Chemical and Mechanical Effects of VC');
  const flow = [
    ['Background', 'DIMT gives strength–ductility, but γ has a low YS'],
    ['Problem', 'Grain refinement raises YS but also suppresses DIMT'],
    ['VC', 'Fine VC is an effective strengthener of stable γ'],
    ['Gap', 'Effect of VC on DIMT in metastable γ: unknown'],
    ['Objective', 'How does the VC precipitation state control DIMT and the strength–ductility balance?'],
  ];
  let y = 0.95;
  flow.forEach(([k, v], i) => {
    const last = i === flow.length - 1;
    box(s, 0.45, y, 5.4, 0.8, { fill: last ? 'FFFFFF' : COL.pale, line: last ? COL.red : 'BFBFBF', lw: last ? 2 : 1 });
    txt(s, [{ text: k + '  ', options: { bold: true, color: last ? COL.red : COL.blue, fontSize: 14 } }, { text: v, options: { fontSize: 14, bold: last } }], 0.55, y, 5.2, 0.8, { valign: 'middle' });
    if (!last) arrowDown(s, 2.95, y + 0.82, 0.36, 0.16);
    y += 0.98;
  });
  // 右：考え方の図
  box(s, 6.15, 0.95, 6.75, 0.9, { fill: COL.s3f, line: COL.s3, lw: 1.25 });
  txt(s, lines([{ t: '700℃ aging → VC precipitation state', o: { bold: true, fontSize: 16 } }, { t: 'size · distribution · number density · volume fraction', o: { fontSize: 13 } }]), 6.25, 0.95, 6.55, 0.9, { valign: 'middle', align: 'center' });
  arrowDown(s, 7.55, 1.9);
  arrowDown(s, 11.1, 1.9);
  card(s, 6.15, 2.3, 3.2, 2.25, 'Chemical effect', COL.chem, COL.chemf,
    bullets(['VC takes up C → matrix C ↓', 'γ destabilized → Ms ↑', 'DIMT promoted'], { fontSize: 14 }));
  card(s, 9.7, 2.3, 3.2, 2.25, 'Mechanical effect', COL.mech, COL.mechf,
    bullets(['Fine VC → precipitation strengthening', 'Flow stress (YS) ↑', 'DIMT suppressed? (unknown)'], { fontSize: 14 }));
  arrowDown(s, 7.55, 4.6);
  arrowDown(s, 11.1, 4.6);
  box(s, 6.15, 5.0, 6.75, 0.65, { fill: COL.pale, line: 'BFBFBF' });
  txt(s, [{ text: 'Tensile behavior: DIMT kinetics · work hardening · strength–ductility', options: { bold: true, fontSize: 15 } }], 6.25, 5.0, 6.55, 0.65, { valign: 'middle', align: 'center' });
  txt(s, [
    { text: 'Indicators  ', options: { bold: true, color: COL.blue } },
    { text: 'Chemical: ', options: { bold: true, color: COL.chem } }, { text: 'Ms (DSC), matrix C (XRD)    ' },
    { text: 'Mechanical: ', options: { bold: true, color: COL.mech } }, { text: 'HV, YS' },
  ], 6.15, 5.72, 6.75, 0.45, { fontSize: 13, valign: 'middle' });
  message(s, 0.45, 6.3, 12.45, 0.65, 'Question: which effect controls DIMT, and do the two effects act differently on thermal martensite (Ms) and on DIMT?', 15);
  notes(s, 'S05', '新規（12/04 p.5 を置き換え）。左は原田フォーマットの縦の流れ、右は発表全体で使う「化学的効果 vs 力学的効果」の図。');
}

// ---- S06 Today's message
{
  const s = content('Introduction', "Today's Message: Aging-Controlled VC Changes Tensile Behavior");
  const cards = [
    [1, 'Step 1 | ST series', 'What does 700℃ aging do to γ itself?',
      ['HV: 160 → 330 HV (peak, 300 min) → 312 HV', 'Ms: 【 】 → 【 】 ℃ (ΔMs = 【 】 K)', 'Two indicators: HV (mechanical), Ms (chemical)']],
    [2, 'Step 2 | CG series', 'From a VC-free start, does tensile behavior change?',
      ['CG-0: early fracture at ~650 MPa', 'Aged: YS 240 → ~690 MPa†', 'Hardening until fracture, UTS ~1220 MPa† (A600)']],
    [3, 'Step 3 | FG series', 'With VC-containing fine grains, how does DIMT change?',
      ['Matrix C: 0.42 → 0.31 mass% (XRD)', 'UTS 770 → 910 MPa; α′ after fracture 【 】 → 【 】', 'vs V-free 0.3C (same matrix C): same onset, no late acceleration']],
  ];
  cards.forEach(([st, head, q, items], i) => {
    const x = 0.45 + i * 4.22;
    box(s, x, 0.95, 3.85, 4.45, { fill: 'FFFFFF', line: STEP[st][0], lw: 1.5 });
    s.addShape(SH.RECTANGLE, { x, y: 0.95, w: 3.85, h: 0.5, fill: { color: STEP[st][0] }, line: { color: STEP[st][0] } });
    txt(s, [{ text: head, options: { bold: true, color: 'FFFFFF', fontSize: 16 } }], x + 0.1, 0.95, 3.65, 0.5, { valign: 'middle' });
    s.addShape(SH.RECTANGLE, { x, y: 1.45, w: 3.85, h: 0.85, fill: { color: STEP[st][1] }, line: { color: STEP[st][0] } });
    txt(s, [{ text: q, options: { italic: true, bold: true, fontSize: 14, color: STEP[st][0] } }], x + 0.1, 1.45, 3.65, 0.85, { valign: 'middle' });
    txt(s, bullets(items, { fontSize: 14 }), x + 0.12, 2.4, 3.61, 2.95);
    if (i < 2) arrowRight(s, x + 3.88, 2.95, 0.3, 0.42);
  });
  message(s, 0.45, 5.6, 12.45, 1.1, 'Aging changes the VC precipitation state, which acts through both a chemical effect (matrix C ↓, Ms ↑) and a mechanical effect (strengthening); their balance sets the tensile behavior', 16);
  txt(s, '† provisional (2026-12-09, n = 1)    【 】 to be filled with measured values', 0.45, 6.75, 8.0, 0.3, { fontSize: 11, color: COL.grey });
  notes(s, 'S06', '新規。結論を先に言うスライド（12/4の指摘への直接の対策）。【 】は実測値に差し替える。');
}

// ---- Experimental
pres.addSection({ title: 'Experimental' });
reuse({ id: 'S07', page: 6, section: 'Experimental', title: 'Experimental Procedure: Material and Matrix Design',
  changes: ['変更なし'], key: 'If all V forms VC, the matrix becomes Fe-24Ni-0.32C ≈ V-free 0.3C steel (basis of the Step 3 comparison)' });
reuse({ id: 'S08', page: 9, section: 'Experimental', title: 'Process Design: 1250℃ Solution, 1100℃ γ+VC, 700℃ Aging',
  changes: ['タイトルを上記に変更', '1250 / 1100 / 700℃ に横線とラベル（Solution / γ+VC annealing / Aging）を追加'],
  key: 'Solution-treat above the VC solvus (~1210℃), anneal in γ+VC, age at 700℃ (~99% of V → VC)' });
{
  const s = content('Experimental', 'Three Sample Series, Each Answering One Question');
  const cols = [
    [1, 'Step 1 | ST series', '1250℃×30 min WQ → 700℃ × 0 / 100 / 300 / 600 min', '12/04 p.7 右下の工程図（500/600℃ は除いてよい）',
      ['d ≈ 150–300 µm (too coarse for tensile)', 'VC fully dissolved → precipitates on aging', 'HV1 (n = 10), DSC Ms (n = 【 】)', 'Role: two indicators (HV, Ms)']],
    [2, 'Step 2 | CG series', '80%CR → 1250℃×2 min WQ → 700℃ × 0 / 100 / 300 / 600 min', '12/04 p.7 右上の工程図（2 min のみ）',
      ['d ≈ 85 µm, VC almost dissolved', 'Tensile (crosshead; GL 10 mm†)', 'Planned: EBSD, lab XRD, HV', 'Role: tensile change from a VC-free start']],
    [3, 'Step 3 | FG series', '1250℃×30 min → 90%CR → 1100℃×10 min → 700℃ × 0–600 min', '12/04 p.7 左上の工程図',
      ['d ≈ 6 µm, coarse VC (~100 nm) retained', 'EBSD, BSE, tensile, post-fracture EBSD, SPring-8 XRD', 'Role: quantify DIMT; compare with V-free 0.3C']],
  ];
  cols.forEach(([st, head, proc, ph, items], i) => {
    const x = 0.45 + i * 4.22;
    box(s, x, 0.95, 3.85, 5.15, { fill: 'FFFFFF', line: STEP[st][0], lw: 1.5 });
    s.addShape(SH.RECTANGLE, { x, y: 0.95, w: 3.85, h: 0.5, fill: { color: STEP[st][0] }, line: { color: STEP[st][0] } });
    txt(s, [{ text: head, options: { bold: true, color: 'FFFFFF', fontSize: 16 } }], x + 0.1, 0.95, 3.65, 0.5, { valign: 'middle' });
    txt(s, [{ text: proc, options: { bold: true, fontSize: 13, color: STEP[st][0] } }], x + 0.1, 1.5, 3.65, 0.62, { valign: 'middle' });
    figPH(s, x + 0.15, 2.15, 3.55, 1.35, '工程図', ph);
    txt(s, bullets(items, { fontSize: 14 }), x + 0.12, 3.6, 3.61, 2.45);
  });
  box(s, 0.45, 6.25, 12.45, 0.7, { fill: COL.pale, line: COL.pale });
  txt(s, 'Tensile: RT, 8.3×10⁻⁴ s⁻¹  |  HV: 9.8 N, 10 s  |  DSC: cooling 【 】 ℃/min to 【 】 ℃, Ms = onset of the first exotherm  |  EBSD: unindexed fraction reported', 0.55, 6.25, 12.25, 0.7, { fontSize: 13, valign: 'middle' });
  notes(s, 'S09', '新規（12/04 p.7 の工程図を3列に分けて使う）。各系列が「何を答えるための試料か」を示す。');
}

// ---- Step 1
pres.addSection({ title: 'Step 1  ST' });
reuse({ id: 'S10', page: 19, section: 'Step 1  ST', step: 1, title: 'Step 1 | 700℃ Aging of ST: Hardness Peaks at ~300 min',
  changes: ['タイトルを上記に変更', '対数軸の0分（溶体化材）を1分の位置に置いたことを注記', '500/600℃ の結果は温度選定の根拠として残す'],
  key: '330 HV peak at 300 min, overaged at 600 min → 100 / 300 / 600 min chosen as under-, peak- and over-aged' });
{
  const s = content('Step 1  ST', 'Step 1 | 700℃ Aging Raises Ms of Solution-treated γ');
  figPH(s, 0.45, 0.95, 6.2, 4.35, 'DSC cooling curves (ST, A100, A300, A600)', '横軸 温度・縦軸 熱流（発熱を上）。各曲線に Ms の矢印（最初の発熱の立ち上がり）。代表1本ずつを縦にずらして重ねる');
  table(s, [
    ['Sample', 'Aging', 'HV1', 'Ms (℃)', 'ΔMs (K)'],
    ['ST', '0 min', '160 ± 4', '【 】', '0'],
    ['A100', '100 min', '278 ± 22', '【 】', '【 】'],
    ['A300', '300 min', '330 ± 5', '【 】', '【 】'],
    ['A600', '600 min', '312 ± 10', '【 】', '【 】'],
  ], { x: 6.9, y: 0.95, w: 6.0, colW: [1.1, 1.1, 1.3, 1.3, 1.2], rowH: 0.42, fontSize: 14, headFill: COL.s1f });
  txt(s, 'Ms: mean ± SD (n = 【 】), cooling 【 】 ℃/min;  HV1: mean ± SD (n = 10)', 6.9, 3.13, 6.0, 0.35, { fontSize: 11, color: COL.grey });
  card(s, 6.9, 3.6, 6.0, 1.7, 'If only matrix C changes (all V → VC: 0.49 → 0.32 mass%)', COL.chem, COL.chemf,
    bullets(['Lab calibration (V-free, DSC): ΔMs ≈ +35 K', 'Andrews (−423 K per mass% C): ΔMs ≈ +70 K', 'Estimates; use the change, not the absolute value'], { fontSize: 13 }), { headSize: 13, headH: 0.42 });
  message(s, 0.45, 5.5, 12.45, 1.2, 'ΔMs (A600) = 【 】 K, 【within / below】 the estimate from matrix C depletion → the Ms change is 【mainly a chemical effect】', 16);
  tracker(s, 1);
  notes(s, 'S11', '新規。DSC 結果のスライド。結果に応じたタイトル・言い方は台本 S11 の「分岐」を参照。');
}
{
  const s = content('Step 1  ST', 'Step 1 | Hardness and Ms Follow Different Time Courses');
  figPH(s, 0.45, 0.95, 6.0, 4.4, 'HV and Ms vs aging time (ST, 700℃)', 'Origin 2軸：左軸 HV1（黒■）、右軸 Ms（赤●）、横軸 時効時間（対数、0分は1分の位置）');
  table(s, [
    ['', 'Under-aged\n100 min', 'Peak\n300 min', 'Over-aged\n600 min'],
    [{ t: 'HV (mechanical)', o: { color: COL.mech } }, '278 ↑', '330 (max)', '312 ↓'],
    [{ t: 'Ms (chemical)', o: { color: COL.chem } }, '【 】', '【 】', '【 】'],
    ['Matrix C (expected)', 'partly depleted', 'further depleted', 'near equilibrium (~0.32)'],
    ['Used for CG tensile', 'A100', 'A300', 'A600'],
  ], { x: 6.7, y: 0.95, w: 6.2, colW: [1.7, 1.5, 1.5, 1.5], rowH: [0.62, 0.5, 0.5, 0.62, 0.5], fontSize: 13, boldFirstCol: true, headFill: COL.s1f });
  card(s, 6.7, 3.95, 6.2, 1.4, 'Two indicators see different things', COL.s1, COL.s1f,
    bullets(['HV: rises, peaks, then falls as particles coarsen', 'Ms: keeps rising while precipitation continues'], { fontSize: 14 }), { headSize: 14, headH: 0.42 });
  message(s, 0.45, 5.55, 12.45, 1.15, 'A300 vs A600: similar strength, different matrix C → comparing their tensile behavior isolates the chemical effect (Step 2)', 16);
  tracker(s, 1);
  notes(s, 'S12', '新規。Step 1 を「前提情報」で終わらせず、A300 vs A600 の対照を予告する構成の核。');
}

// ---- Step 2
pres.addSection({ title: 'Step 2  CG' });
reuse({ id: 'S13', page: 17, section: 'Step 2  CG', step: 2, title: 'Step 2 | CG Start: ~85 µm, VC Almost Fully Dissolved',
  changes: ['タイトルを上記に変更', '1250℃×2 min の列だけに絞ってもよい（1.5 / 3 min は予備へ）', '粒径の算出法を明記', '短縮版では省略し、S14 で一言触れる'],
  key: 'CG-0: equiaxed ~85 µm with almost no VC → a clean starting state for aging' });
{
  const s = content('Step 2  CG', 'Step 2 | Aging Turns Early Fracture into Sustained Hardening');
  figPH(s, 0.45, 0.95, 6.3, 4.95, 'Nominal SS curves: CG-0 and 700℃-aged CG', 'CG-0（黒）, A100, A300, A600。色は右の表と共通。「strain: crosshead-based (provisional)」と図中に明記');
  table(s, [
    ['', 'CG-0', 'A100', 'A300', 'A600'],
    ['YS (MPa)', '240', '【 】', '~690†', '~680†'],
    ['UTS (MPa)', '670', '【 】', '【 】', '~1220†'],
    ['Uniform elong.', '0.30', '【 】', '【 】', '【 】'],
    ['Serration onset', 'none', '【 】', '【 】', '【 】'],
    ['Fracture', 'early (~0.3)', '【 】', '【 】', '【 】'],
  ], { x: 7.0, y: 0.95, w: 5.9, colW: [1.7, 1.05, 1.05, 1.05, 1.05], rowH: 0.45, fontSize: 13, boldFirstCol: true, headFill: COL.s2f });
  txt(s, bullets([
    '† 2026-12-09, n = 1, crosshead-based (A300: jig slip, YS only)',
    'Gauge length: aged 10 mm, CG-0 【 】 mm → elongation provisional',
    'Serrations alone ≠ DIMT → confirm by EBSD',
  ], { fontSize: 12, color: '595959' }), 7.0, 3.85, 5.9, 2.0);
  message(s, 0.45, 6.05, 12.45, 0.85, 'Aging raises YS by ~450 MPa and sustains work hardening until fracture → the early fracture of CG-0 disappears', 16);
  tracker(s, 2);
  notes(s, 'S14', '新規。CG 時効材の SS 曲線。数値の † は 2026-12-09 の暫定値。');
}
{
  const s = content('Step 2  CG', 'Step 2 | Why Aging Rescues CG: DIMT Onset vs Instability');
  card(s, 0.45, 0.95, 6.05, 2.75, 'CG-0 (no aging)', '595959', COL.pale, lines([
    { t: 'σ_onset (DIMT)  >  σ_instab (θ = σ)', o: { bold: true, fontSize: 16 } },
    '→ necking starts before DIMT',
    '→ no extra work hardening',
    '→ early fracture at ~650 MPa',
  ], { fontSize: 15 }));
  card(s, 6.85, 0.95, 6.05, 2.75, 'Aged CG', COL.s2, COL.s2f, lines([
    { t: 'Chemical: Ms ↑ → σ_onset ↓', o: { bold: true, color: COL.chem } },
    { t: 'Mechanical: VC strengthening → flow stress ↑', o: { bold: true, color: COL.mech } },
    '→ DIMT starts before instability',
    '→ θ stays high → UTS ~1220 MPa†',
  ], { fontSize: 15 }));
  table(s, [
    ['Check: does ST represent CG?', 'Value', 'Meaning'],
    ['ΔYS, CG (A300, A600)', '+440–450 MPa†', 'strengthening in CG'],
    ['ΔHV × 3.27, ST (Tabor)', '+460–560 MPa', '~8% flow stress in ST'],
    ['→ same order', '', 'ST is a proxy for CG (verify: HV on CG grips)'],
  ], { x: 0.45, y: 3.95, w: 7.4, colW: [2.6, 1.7, 3.1], rowH: 0.45, fontSize: 13, boldFirstCol: true, headFill: COL.s2f });
  txt(s, 'Working hypothesis (σ_onset not yet measured)', 0.45, 5.85, 7.4, 0.3, { fontSize: 11, color: COL.grey });
  box(s, 8.1, 3.95, 4.8, 2.95, { fill: 'FFFFFF', line: COL.red, lw: 2 });
  txt(s, [
    { text: 'Key test: A300 vs A600', options: { bold: true, fontSize: 16, color: COL.red, breakLine: true } },
    ...bullets([
      'YS ~690 vs ~680 MPa† (similar)',
      'Ms 【 】 vs 【 】 ℃',
      'If DIMT starts earlier in A600 → DIMT onset is set by the chemical effect',
      'Interrupted tests (e = 0.10, 0.20) + EBSD',
    ], { fontSize: 14 }),
  ], 8.25, 4.05, 4.5, 2.8);
  tracker(s, 2);
  notes(s, 'S15', '新規。早期破断の解消を σ_onset–σ_instab の競合で説明する作業仮説と、ST→CG の当てはめの確認。');
}

// ---- Step 3
pres.addSection({ title: 'Step 3  FG' });
reuse({ id: 'S16', page: 11, section: 'Step 3  FG', step: 3, title: 'Step 3 | FG: Grain Size Unchanged by Aging (~6 µm)',
  changes: ['タイトルを上記に変更'], key: 'Grain size is fixed (~6 µm), so aging changes only the precipitation state and the matrix C' });
reuse({ id: 'S17', page: 12, section: 'Step 3  FG', step: 3, title: 'Step 3 | FG: Coarse VC in Both, Fine VC Added by Aging',
  changes: ['タイトルを上記に変更', '「<60 nm VC 数密度 ×2.2（面積率 0.68 → 1.02%）」を図中に追記', '短縮版では省略し、S16 で一言触れる'],
  key: 'Coarse VC (~100 nm) remains from annealing; aging adds fine VC (<60 nm number density ×2.2)' });
reuse({ id: 'S18', page: 8, section: 'Step 3  FG', step: 3, title: 'Step 3 | In-situ XRD at SPring-8 BL13XU',
  changes: ['Samples 欄を「Static scan: as-annealed & as-aged / In-situ tensile: as-aged」に修正', '短縮版では省略し、S20 で一言触れる'],
  key: 'Transmission XRD (30 keV) gives bulk-averaged VC peaks, γ lattice parameter and α′ during tension' });
reuse({ id: 'S19', page: 10, section: 'Step 3  FG', step: 3, title: 'Step 3 | Precipitates Identified as VC (Static XRD)',
  changes: ['タイトルを上記に変更', '時効材で VC 311・420 も検出したこと（独立4本で同定）を1行追記', '短縮版では省略し、S20 で一言触れる'],
  key: 'VC identified by 4 independent peaks; no graphite or cementite detected' });
reuse({ id: 'S20', page: 14, section: 'Step 3  FG', step: 3, title: 'Step 3 | Aging Lowers Matrix C to ~0.31 mass%',
  changes: ['表の Matrix C を 0.42 (0.40–0.45) → 0.31 (0.30–0.32) mass% に更新（V無し4点検量線による3段階法）', '式の枠を検量線 a = 3.5793 + 0.0322[C] に差し替え（Dyson–Holmes 式は予備へ）'],
  key: 'Δa = −0.0044 Å → matrix C 0.42 → 0.31 mass%: the aged matrix ≈ V-free Fe-24Ni-0.3C' });
reuse({ id: 'S21', page: 13, section: 'Step 3  FG', step: 3, title: 'Step 3 | FG Tensile: Aging Raises UTS from 770 to 910 MPa',
  changes: ['タイトルを上記に変更', '焼鈍材と 600 min 材を太線で強調（100/300 min は細線）', '可能なら加工硬化率 θ–ε を右に追加'],
  key: 'Same grain size, but aging raises YS 340 → 380 MPa and UTS 770 → 910 MPa with hardening until fracture' });
{
  const s = content('Step 3  FG', 'Step 3 | Aging Increases α′ in Fractured FG Specimens');
  figPH(s, 0.45, 0.95, 6.05, 3.3, 'As-annealed (1100℃×10 min): phase map + IPF', 'くびれを避けた平行部・板厚中央。γ / α′ の色を凡例に');
  figPH(s, 6.85, 0.95, 6.05, 3.3, 'As-aged (+700℃×600 min): phase map + IPF', '同じ倍率・同じステップサイズ');
  table(s, [
    ['', 'Local true strain', 'f_α′ (EBSD)', 'Unindexed (%)', 'Step (µm)', 'Grip f_α′'],
    ['As-annealed', '【 】', '【 】', '【 】', '【 】', '【 】'],
    ['As-aged', '【 】', '【 】', '【 】', '【 】', '【 】'],
  ], { x: 0.45, y: 4.45, w: 8.3, colW: [1.6, 1.45, 1.35, 1.4, 1.1, 1.4], rowH: 0.45, fontSize: 13, boldFirstCol: true });
  card(s, 9.0, 4.45, 3.9, 1.4, 'Caution', '595959', COL.pale,
    bullets(['UE differs (0.80 vs 0.68) → compare at equal local strain', 'EBSD < XRD → no cross-method comparison'], { fontSize: 12 }), { headSize: 13, headH: 0.38 });
  message(s, 0.45, 6.05, 12.45, 0.85, 'Aged FG transforms 【more】 at 【a similar】 local strain → consistent with the chemical effect (matrix C ↓)', 16);
  tracker(s, 3);
  notes(s, 'S22', '新規。破断後 EBSD。結果に応じた言い方は台本 S22 の「分岐」を参照。');
}
{
  const s = content('Step 3  FG', 'Step 3 | In-situ XRD Captures DIMT in the Aged FG Sample');
  figPH(s, 0.45, 0.95, 4.0, 3.7, 'SS curves: SPring-8 vs lab (aged only)', '12/04 p.15 左図から焼鈍材の2本を削除');
  figPH(s, 4.67, 0.95, 4.0, 3.7, 'XRD profiles: before vs late stage', '12/04 p.15 中央図（γ111・α′110・γ200 のラベル付き）');
  figPH(s, 8.89, 0.95, 4.0, 3.7, 'f_α′ vs true strain (aged)', '規約 C（方位求積重み）。開始ひずみは再 fit 中と注記');
  txt(s, bullets([
    'SPring-8 ≈ lab until fracture → in-situ data represent the lab test',
    'α′(110) appears on the high-angle side of γ(111) in the late stage',
    'f_α′ (convention C): 0.06 (ε = 0.25) → 0.19 (0.40) → 0.325 (0.49, max)',
  ], { fontSize: 15 }), 0.45, 4.85, 12.45, 1.45);
  txt(s, 'Onset strain (0.10 or 0.22) is being re-fitted.  As-annealed in-situ data → Backup B1.  Conventions → Backup B2.', 0.45, 6.4, 12.45, 0.35, { fontSize: 12, color: COL.grey });
  tracker(s, 3);
  notes(s, 'S23', '新規（12/04 p.15 の図を時効材だけにして使う）。');
}
{
  const s = content('Step 3  FG', 'Step 3 | Same Matrix C as V-free Steel, No Late Acceleration');
  const eps = [0.25, 0.30, 0.35, 0.40, 0.45, 0.49];
  s.addChart(pres.charts.SCATTER, [
    { name: 'True strain', values: eps },
    { name: 'This study: aged FG (VC, ~6 µm)', values: [0.06, 0.10, 0.17, 0.19, 0.28, 0.32] },
    { name: 'Kang: V-free 0.3C (~8 µm)', values: [0.04, 0.07, 0.13, 0.20, 0.34, 0.43] },
  ], {
    x: 0.45, y: 0.95, w: 6.6, h: 4.75, objectName: 'f_alpha vs strain chart',
    chartColors: [COL.s3, 'A6A6A6'], lineSize: 2, lineDataSymbol: 'circle', lineDataSymbolSize: 8,
    valAxisMinVal: 0, valAxisMaxVal: 0.5, valAxisMajorUnit: 0.1, valAxisLabelFormatCode: '0.0',
    catAxisMinVal: 0.2, catAxisMaxVal: 0.6, catAxisMajorUnit: 0.1, catAxisLabelFormatCode: '0.0',
    showValAxisTitle: true, valAxisTitle: 'Volume fraction of α′', showCatAxisTitle: true, catAxisTitle: 'True strain, ε',
    valAxisTitleFontSize: 13, catAxisTitleFontSize: 13, valAxisLabelFontSize: 12, catAxisLabelFontSize: 12,
    valAxisTitleColor: '404040', catAxisTitleColor: '404040', valAxisLabelColor: '404040', catAxisLabelColor: '404040',
    valAxisLabelFontFace: '+mn-lt', catAxisLabelFontFace: '+mn-lt', valAxisTitleFontFace: '+mn-lt', catAxisTitleFontFace: '+mn-lt',
    valGridLine: { color: 'E7E6E6', size: 0.5 }, catGridLine: { style: 'none' },
    showLegend: true, legendPos: 't', legendFontSize: 12, legendFontFace: '+mn-lt', showTitle: false,
  });
  txt(s, 'Kang: read from M.Sc. thesis Fig. 3.8(a) (±0.02).  This study: convention C.', 0.45, 5.75, 6.6, 0.3, { fontSize: 11, color: COL.grey });
  table(s, [
    ['', 'This study', 'Kang (V-free)'],
    ['Matrix C (mass%)', '~0.31', '0.30'],
    ['Grain size', '~6 µm', '~8 µm'],
    ['VC', 'yes', 'none'],
    ['f_α′ at ε = 0.40', '0.19', '0.20'],
    ['f_α′ at end of UE', '0.32', '0.43'],
  ], { x: 7.35, y: 0.95, w: 5.55, colW: [2.15, 1.7, 1.7], rowH: 0.4, fontSize: 13, boldFirstCol: true });
  txt(s, bullets([
    'ε ≲ 0.40: same f_α′ → same chemical driving force',
    'ε > 0.40: Kang accelerates, this study levels off at ~0.32',
    "Same result with Kang's reflection set (0.320)",
  ], { fontSize: 14 }), 7.35, 3.5, 5.55, 2.2);
  message(s, 0.45, 6.15, 12.45, 0.8, 'VC may suppress the late stage of DIMT (mechanical effect) — suggested, not proven (confounders → Backup B3)', 16);
  tracker(s, 3);
  notes(s, 'S24', '新規。数値は docs/09 §4.5（本試料は規約 C、Kang は修論 Fig.3.8(a) の読み取り）。グラフはネイティブなので、そのまま編集できる。');
}

// ---- Summary
pres.addSection({ title: 'Summary' });
{
  const s = content('Summary', 'Summary: Effects of Aging-Controlled VC Precipitation');
  table(s, [
    ['Series', 'VC precipitation state', 'Chemical (matrix C, Ms)', 'Mechanical (HV, YS)', 'Tensile / DIMT'],
    [{ t: 'Step 1\nST', fill: COL.s1f }, 'dissolved → fine intragranular VC', 'Ms 【 】 → 【 】 ℃', 'HV 160 → 330 (300 min) → 312', '—'],
    [{ t: 'Step 2\nCG', fill: COL.s2f }, 'almost dissolved → fine VC', '(Ms from ST)', 'YS 240 → ~690 MPa†', 'early fracture → hardening until fracture, UTS ~1220 MPa†'],
    [{ t: 'Step 3\nFG', fill: COL.s3f }, 'coarse VC (~100 nm) + fine VC (<60 nm, ×2.2)', 'matrix C 0.42 → 0.31 mass%', 'YS 340 → 380 MPa', 'UTS 770 → 910 MPa; α′ 【 】 → 【 】; no late acceleration vs V-free'],
  ], { x: 0.45, y: 0.95, w: 12.45, colW: [1.25, 2.8, 2.55, 2.55, 3.3], rowH: [0.5, 0.85, 0.85, 0.95], fontSize: 13, headFill: COL.pale });
  card(s, 0.45, 4.35, 6.05, 1.35, 'Chemical effect', COL.chem, COL.chemf,
    lines(['matrix C ↓ → Ms ↑ → DIMT promoted (Steps 1–3)'], { fontSize: 15 }), { headH: 0.45 });
  card(s, 6.85, 4.35, 6.05, 1.35, 'Mechanical effect', COL.mech, COL.mechf,
    lines(['strengthening (+40 to +450 MPa); may suppress late-stage DIMT (Step 3)'], { fontSize: 15 }), { headH: 0.45 });
  message(s, 0.45, 5.95, 12.45, 1.0, 'Aging-controlled VC precipitation changes the tensile behavior through both effects; their balance, set by the aging stage, governs DIMT and the strength–ductility balance', 16);
  notes(s, 'S25', '新規。3系列 × 2つの効果の表でまとめる。');
}
{
  const s = content('Summary', 'Next Steps and Points for Discussion');
  card(s, 0.45, 0.95, 6.6, 6.0, 'Next experiments (priority order)', COL.navy, 'FFFFFF', lines([
    '1.  CG A300 vs A600: interrupted (e = 0.10, 0.20) and fractured EBSD → α′ at equal strain',
    '2.  CG: HV on tensile grips; repeat tensile with DIC (n ≥ 2)',
    '3.  Lab XRD: matrix C of aged ST / CG → Ms vs matrix C',
    '4.  SPring-8: re-fit 0–420 s (onset); compare with Kang on true stress',
    '5.  TEM: FG as-aged, CG peak-aged (size, density, coherency)',
  ], { fontSize: 15 }), { body: { paraSpaceAfter: 8 } });
  card(s, 7.3, 0.95, 5.6, 6.0, 'Points for discussion', COL.red, 'FFFFFF', lines([
    { t: 'Q1', o: { bold: true, color: COL.red } }, 'Can Ms measured on ST (150–300 µm) be used for CG (~85 µm)?',
    { t: 'Q2', o: { bold: true, color: COL.red } }, 'Is A300 vs A600 an adequate test of the chemical vs mechanical effect?',
    { t: 'Q3', o: { bold: true, color: COL.red } }, "V-free coarse-grained 0.3C reference (Kang's remaining plate?)",
    { t: 'Q4', o: { bold: true, color: COL.red } }, 'How to treat the as-annealed SPring-8 data in the thesis',
  ], { fontSize: 15 }));
  notes(s, 'S26', '新規（12/04 p.20 を置き換え）。右は教授に意見をもらいたい点。');
}

// ---- Backup
pres.addSection({ title: 'Backup' });
{
  const s = pres.addSlide({ masterName: 'SECTION', sectionTitle: 'Backup' });
  s.addText('Backup', { placeholder: 'title' });
  s.addText('B1–B5: slides for expected questions', { placeholder: 'body' });
  s.addNotes('予備スライドの区切り。');
}
reuse({ id: 'B1', page: 15, section: 'Backup', title: 'Backup | As-annealed FG Fractured Early at SPring-8',
  changes: ['予備としてそのまま使う（本編からは削除）'], key: 'All as-annealed specimens fractured just after ~760 MPa without α′ peaks (systematic difference; not yet verified)' });
{
  const s = content('Backup', 'Backup | α′ Fraction Depends on the Reflection Convention');
  table(s, [
    ['Convention', 'Reflections', 'Weighting', 'max f_α′'],
    [{ t: 'C (adopted)', o: { bold: true, color: COL.s3 } }, 'γ{111,200,220,311} / α′{110,211}', 'orientation-space quadrature', '0.325'],
    ['A', 'same as C', 'equal', '0.338'],
    ['B (lab)', 'γ{111,200,311} / α′{110,211,200 = 0}', 'equal; α′200 counted as 0', '0.204'],
    ["Kang's set", 'γ 5 / α′ 4 (raw CSV fit)', 'equal', '0.320'],
  ], { x: 0.45, y: 0.95, w: 8.7, colW: [1.7, 3.4, 2.4, 1.2], rowH: 0.55, fontSize: 13, boldFirstCol: true });
  box(s, 9.5, 0.95, 3.4, 2.75, { fill: COL.s3f, line: COL.s3f, rounded: true });
  txt(s, [
    { text: '0.325', options: { fontSize: 54, bold: true, color: COL.s3, breakLine: true } },
    { text: 'max f_α′, convention C', options: { fontSize: 14, bold: true, breakLine: true } },
    { text: '(ε = 0.49; range 0.16–0.82*)', options: { fontSize: 12, color: '595959' } },
  ], 9.6, 1.05, 3.2, 2.55, { align: 'center', valign: 'middle' });
  txt(s, bullets([
    'Strong fiber texture: I/R of γ differs by ~560× between reflections',
    '* Range: one reflection removed at a time (6 cases), not a confidence interval',
    'Homologous ratio (I/R)γ111 / (I/R)γ222 = 4.5–5.9 (≠ 1) → detector response vs angle not calibrated',
    'Always quote f_α′ together with its convention',
  ], { fontSize: 15 }), 0.45, 4.0, 12.45, 2.8);
  notes(s, 'B2', '新規。docs/09 §4.3 の3規約。');
}
{
  const s = content('Backup', 'Backup | Confounders in the Comparison with Kang');
  table(s, [
    ['Factor', 'This study', 'Kang', 'Possible effect'],
    ['Matrix C', '~0.31 (0.30–0.32) mass%', '0.30 mass%', 'matched'],
    ['Grain size', '~6 µm', '~8 µm', 'small; refinement would delay the onset (Mao), not seen'],
    ['Beam position', 'gauge center, outside neck', 'necking region (final 0.80)', "may inflate Kang's late f_α′"],
    ['Specimens', 'n = 1', 'n = 1 (0.50 vs 0.80 between specimens)', 'scatter ≈ the difference'],
    ['Beamline / detector', 'BL13XU, 30 keV, MYTHEN', 'BL46XU', 'intensity response'],
    ['Strain', 'DIC virtual extensometer', 'not stated', 'strain scale'],
  ], { x: 0.45, y: 0.95, w: 12.45, colW: [2.1, 3.0, 3.3, 4.05], rowH: 0.55, fontSize: 13, boldFirstCol: true, align: 'left' });
  message(s, 0.45, 5.15, 12.45, 0.95, 'Next: compare on true stress (lab load data + Kang Fig. 3.8a) and measure shear-band density (KAM) by interrupted EBSD', 16);
  notes(s, 'B3', '新規。docs/09 §4.5 の交絡。');
}
reuse({ id: 'B4', page: 18, section: 'Backup', title: 'Backup | Tensile Behavior of CG-0 and ST',
  changes: ['予備としてそのまま使う'], key: 'CG-0 fractures early (UE ~0.3) regardless of holding time; ST is ductile (UE 0.63) but too coarse-grained' });
{
  const s = content('Backup', 'Backup | DSC Samples and Expected Ms Change');
  card(s, 0.45, 0.95, 5.9, 4.1, 'Why ST for DSC', COL.s1, COL.s1f, bullets([
    'Same thermal history as HV → Ms and HV paired at each aging time',
    'd = 150–300 µm → absolute Ms differs from CG / FG',
    'Ms set by the weakest grain → n ≥ 3, mean ± SD',
    'Discuss ΔMs (from ST), not absolute Ms',
  ], { fontSize: 15 }));
  table(s, [
    ['Basis', 'Cm 0.49', 'Cm 0.32', 'ΔMs'],
    ['Lab calibration\nMs = −25 − 210 (Cm − 0.30)', '−65 ℃', '−29 ℃', '+35 K'],
    ['Andrews\n(−423 K per mass% C)', '—', '—', '+71 K'],
  ], { x: 6.65, y: 0.95, w: 6.25, colW: [3.0, 1.1, 1.1, 1.05], rowH: [0.45, 0.85, 0.85], fontSize: 13, boldFirstCol: true });
  txt(s, 'Calibration: Mao 0.3C (~40 µm, −25 ℃) and Nakatani 0.6C (13 µm, −88 ℃); includes grain-size difference (±10 K)', 6.65, 3.25, 6.25, 0.6, { fontSize: 11, color: COL.grey });
  message(s, 0.45, 5.35, 12.45, 1.1, 'If measured ΔMs < +35 K → precipitation incomplete or mechanical stabilization → measure matrix C by lab XRD', 16);
  notes(s, 'B5', '新規。DSC の試料選択の理由と、母相 C だけから見込まれる Ms の変化。');
}

// ---------------------------------------------------------------- 書き出し
(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const JSZip = require('jszip'); // pptxgenjs の依存パッケージ
  const zip = await JSZip.loadAsync(await pres.write({ outputType: 'nodebuffer' }));
  for (const name of Object.keys(zip.files).filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n))) {
    zip.file(name, dedupePPr(await zip.file(name).async('string')));
  }
  fs.writeFileSync(OUT, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  if (process.env.PPTX_APPLY_THEME) {
    const { applyTheme } = require(process.env.PPTX_APPLY_THEME);
    await applyTheme(OUT, THEME);
  }
  if (thumbDir) fs.rmSync(thumbDir, { recursive: true, force: true });
  console.log(`wrote ${OUT}`);
  console.log(`readouts: ${Object.keys(READ).length} (${Object.keys(READ).join(' ')})`);
})();
