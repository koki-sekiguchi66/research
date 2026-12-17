#!/usr/bin/env node
/*
 * 2026/12 Discussion のスライド構成案（.pptx）を生成する。
 *
 * 使い方（pptxgenjs が require できる環境で）:
 *   NODE_PATH=<pptxgenjs を入れた node_modules> \
 *     node 台本/scripts/build_2026-12_discussion_deck.js [12/4 ResearchReport の PDF パス、またはそのサムネイル p-XX.jpg のフォルダ]
 *
 * - 出力: 台本/build/Sekiguchi_Discussion_2026-12_slide-plan.pptx（.gitignore 済み、コミットしない）
 * - 既存スライド（12/4 ResearchReport）を流用するページは「12/04 p.X」のカードで示す。
 *   PDF のパスを渡すと pdftoppm でサムネイルを作って貼る（渡さなければ枠だけ）。
 * - 各スライドのノートには 台本/2026-12_Discussion_読み上げ台本.md の読み上げ文を入れる。
 * - Today's Message（冒頭で結論を先に言うスライド）は置かない（CLAUDE.md §1-4）。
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
const SCRIPT_MD = path.join(ROOT, '台本', '2026-12_Discussion_読み上げ台本.md');
const OUT_DIR = path.join(ROOT, '台本', 'build');
const OUT = path.join(OUT_DIR, 'Sekiguchi_Discussion_2026-12_slide-plan.pptx');
const PDF = process.argv[2];

// ---------------------------------------------------------------- 台本の読み上げ
function loadReadouts(md) {
  // 読み上げ台本は「## Sxx タイトル」の下に読み上げ文だけが続く形式
  const map = {};
  for (const part of md.split(/^## /m)) {
    const id = part.match(/^(S\d\d|B\d)\b/);
    if (!id) continue;
    const body = part.split('\n').slice(1).join('\n')
      .split(/^---\s*$/m)[0]
      .trim();
    if (body) map[id[1]] = body.replace(/\*\*/g, '').replace(/`/g, '');
  }
  return map;
}
const READ = loadReadouts(fs.readFileSync(SCRIPT_MD, 'utf8'));

// ---------------------------------------------------------------- 12/4 のサムネイル
let thumbDir = null;
let thumbTmp = false; // 自分で作った一時フォルダだけを最後に消す
if (PDF && fs.existsSync(PDF) && fs.statSync(PDF).isDirectory()) {
  thumbDir = PDF; // 既に作ったサムネイル（p-01.jpg …）のフォルダ
} else if (PDF && fs.existsSync(PDF)) {
  thumbDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rr1204-'));
  thumbTmp = true;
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
const STEPNAME = { 1: 'ST  solution-treated', 2: 'CG  ~85 µm' };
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
  [1, 2].forEach((i) => {
    const on = i === step;
    const x = 9.43 + (i - 1) * 1.88;
    s.addShape(SH.ROUNDED_RECTANGLE, { x, y: 7.08, w: 1.8, h: 0.3, rectRadius: 0.06, fill: { color: on ? STEP[i][0] : COL.pale }, line: { color: on ? STEP[i][0] : 'D9D9D9', width: 0.75 }, objectName: `tracker step ${i}` });
    s.addText(STEPNAME[i], { x, y: 7.08, w: 1.8, h: 0.3, fontSize: 11, bold: on, color: on ? 'FFFFFF' : 'A6A6A6', align: 'center', valign: 'middle', margin: 0, isTextBox: true });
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
  const s = content('Introduction', 'Objective: How Aging-Controlled VC Precipitation Changes DIMT');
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
    { text: 'Chemical: ', options: { bold: true, color: COL.chem } }, { text: 'Ms (DSC)    ' },
    { text: 'Mechanical: ', options: { bold: true, color: COL.mech } }, { text: 'HV, YS' },
  ], 6.15, 5.72, 6.75, 0.45, { fontSize: 13, valign: 'middle' });
  message(s, 0.45, 6.3, 12.45, 0.65, 'Today: two series aged from a VC-dissolved state (ST, CG) — how Ms, hardness and tensile behavior change with aging', 15);
  notes(s, 'S05', '新規（12/04 p.5 を置き換え）。左は原田フォーマットの縦の流れ、右は発表全体で使う「化学的効果 vs 力学的効果」の図。');
}

// ---- Experimental
pres.addSection({ title: 'Experimental' });
reuse({ id: 'S06', page: 6, section: 'Experimental', title: 'Experimental Procedure: Material and Matrix Design',
  changes: ['変更なし'], key: 'If all V forms VC, the matrix becomes Fe-24Ni-0.32C ≈ V-free 0.3C steel (basis of the comparison with V-free steel)' });
reuse({ id: 'S07', page: 9, section: 'Experimental', title: 'Process Design: Solution Treatment, CG Annealing, and 700℃ Aging',
  changes: ['タイトルを上記に変更', '1250 / 700℃ に横線とラベル（Solution & CG annealing / Aging）を追加', '「Fine grains + dissolved VC: no single annealing window → today: CG (VC dissolved); FG (γ+VC, 1100℃) reported on 12/04」を1行追記'],
  key: 'Solution-treat and anneal CG above the VC solvus (~1210℃), then age at 700℃ (~99% of V → VC)' });
{
  const s = content('Experimental', 'Two Sample Series Aged from a VC-dissolved State');
  const cols = [
    [1, '① Solution-treated (ST)', '1250℃×30 min WQ → 700℃ × 0 / 100 / 300 / 600 min', '12/04 p.7 右下の工程図（500/600℃ は除いてよい）',
      ['d ≈ several 100 µm (too coarse for tensile)', 'VC fully dissolved → precipitates on aging', 'HV1 (n = 10), DSC Ms (n = 1, n ≥ 3 planned)', 'Role: two indicators (HV, Ms)']],
    [2, '② Coarse-grained (CG)', '80%CR → 1250℃×2 min WQ → 700℃ × 0 / 100 / 300 / 600 min', '12/04 p.7 右上の工程図（2 min のみ）',
      ['d ≈ 85 µm, VC almost dissolved', 'Tensile (crosshead; GL 10 mm†)', 'Planned: EBSD, lab XRD, HV', 'Role: tensile change from a VC-free start']],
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
  // 3列目：微細粒材は次回
  {
    const x = 0.45 + 2 * 4.22;
    box(s, x, 0.95, 3.85, 5.15, { fill: COL.pale, line: 'BFBFBF', lw: 1, dash: 'dash' });
    txt(s, lines([
      { t: 'Fine-grained (FG, ~6 µm)', o: { bold: true, fontSize: 16, color: '7F7F7F' } },
      { t: '90%CR → 1100℃×10 min (γ+VC) → 700℃ aging', o: { fontSize: 13, color: '7F7F7F' } },
      { t: ' ', o: { fontSize: 8 } },
      { t: 'Reported on 12/04 (microstructure, matrix C, lab tensile)', o: { fontSize: 14, color: '595959' } },
      { t: 'Post-fracture EBSD and SPring-8 in-situ XRD: analysis in progress → next report', o: { fontSize: 14, color: '595959', bold: true } },
    ]), x + 0.15, 1.1, 3.55, 4.8, { valign: 'top' });
  }
  box(s, 0.45, 6.25, 12.45, 0.7, { fill: COL.pale, line: COL.pale });
  txt(s, 'Tensile: RT, 8.3×10⁻⁴ s⁻¹  |  HV: 9.8 N, 10 s  |  DSC: cooling 【 】 ℃/min to 【 】 ℃, Ms = onset of the first exotherm  |  SEM: SE / BSE', 0.55, 6.25, 12.25, 0.7, { fontSize: 13, valign: 'middle' });
  notes(s, 'S08', '新規（12/04 p.7 の工程図を使う）。今回使う2系列の役割を示し、微細粒材は次回報告と明記する。');
}

// ---- Step 1
pres.addSection({ title: 'Solution-treated (ST)' });
reuse({ id: 'S09', page: 19, section: 'Solution-treated (ST)', step: 1, title: '700℃ Aging of ST: Peak Hardness at ~300 min',
  changes: ['タイトルを上記に変更', '対数軸の0分（溶体化材）を1分の位置に置いたことを注記', '700℃の100 / 300 / 600 minに under- / peak- / over-aged のラベル', '500/600℃ の結果は温度選定の根拠として残す'],
  key: '330 HV peak at 300 min, overaged at 600 min → 100 / 300 / 600 min chosen as under-, peak- and over-aged' });
{
  const s = content('Solution-treated (ST)', '700℃ Aging Lowers Matrix C and Raises Ms');
  figPH(s, 0.45, 0.95, 6.2, 4.35, 'DSC cooling curves (ST, A100, A300, A600)', '横軸 温度・縦軸 熱流（発熱を上）。各曲線に Ms の矢印（最初の発熱の立ち上がり）。代表1本ずつを縦にずらして重ねる');
  table(s, [
    ['Sample', 'Aging', 'HV1', 'Ms (℃)', 'ΔMs (K)'],
    ['ST', '0 min', '160 ± 4', '−62', '0'],
    ['A100', '100 min', '278 ± 22', '−45', '+17'],
    ['A300', '300 min', '330 ± 5', '−26', '+36'],
    ['A600', '600 min', '312 ± 10', '−22', '+40'],
  ], { x: 6.9, y: 0.95, w: 6.0, colW: [1.1, 1.1, 1.3, 1.3, 1.2], rowH: 0.42, fontSize: 14, headFill: COL.s1f });
  txt(s, 'Ms: n = 1 (n ≥ 3 planned), cooling 【 】 ℃/min, bulk;  HV1: mean ± SD (n = 10)', 6.9, 3.13, 6.0, 0.35, { fontSize: 11, color: COL.grey });
  card(s, 6.9, 3.6, 6.0, 1.75, 'A600: all V → VC (inferred) → matrix ≈ Fe-24Ni-0.32C', COL.chem, COL.chemf,
    bullets(['Why: Ms ~flat 300→600 min; HV past peak (coarsening); Thermo-Calc: ~all V as VC', 'V-free Fe-24Ni-0.3C (Mao [1], ~40 µm, DSC 1 ℃/min): Ms ≈ −25 ℃  vs  A600: −22 ℃', 'Matrix C not yet measured (lab XRD planned)'], { fontSize: 12 }), { headSize: 13, headH: 0.42 });
  message(s, 0.45, 5.5, 12.45, 1.05, 'VC precipitation lowers matrix C → Ms rises with aging; A600 matrix ≈ Fe-24Ni-0.32C, close to V-free 0.3C (Mao) in composition and Ms (n = 1)', 16);
  txt(s, '[1] W. Mao et al., J. Mater. Res. Technol. 17 (2022) 2690–2700, Fig. 8.', 0.45, 6.6, 12.45, 0.3, { fontSize: 11, color: COL.grey, align: 'right' });
  tracker(s, 1);
  notes(s, 'S10', '新規。DSC 結果のスライド（2026-12-16 実測、各 n=1）。');
}
{
  const s = content('Solution-treated (ST)', 'Ms Saturates by 300 min, While Hardness Peaks and Then Falls');
  figPH(s, 0.45, 0.95, 6.0, 4.4, 'HV and Ms vs aging time (ST, 700℃)', 'Origin 2軸：左軸 HV1（黒■）、右軸 Ms（赤●）、横軸 時効時間（対数、0分は1分の位置）');
  table(s, [
    ['', 'Under-aged\n100 min', 'Peak\n300 min', 'Over-aged\n600 min'],
    [{ t: 'HV (mechanical)', o: { color: COL.mech } }, '278 ↑', '330 (max)', '312 ↓'],
    [{ t: 'Ms (chemical)', o: { color: COL.chem } }, '−45 ℃', '−26 ℃', '−22 ℃'],
    ['Matrix C (inferred)', 'partly depleted', 'nearly depleted', '≈ same (~0.32)'],
    ['Used for CG tensile', 'A100', 'A300', 'A600'],
  ], { x: 6.7, y: 0.95, w: 6.2, colW: [1.7, 1.5, 1.5, 1.5], rowH: [0.62, 0.5, 0.5, 0.62, 0.5], fontSize: 13, boldFirstCol: true, headFill: COL.s1f });
  card(s, 6.7, 3.95, 6.2, 1.4, 'Two indicators see different things', COL.s1, COL.s1f,
    bullets(['Ms: rises until precipitation ends (~300 min), then flat', 'HV: peaks at 300 min, then falls as particles coarsen'], { fontSize: 14 }), { headSize: 14, headH: 0.42 });
  message(s, 0.45, 5.55, 12.45, 1.15, 'A300 vs A600: matrix C ≈ same, particle size differs → comparing their tensile behavior isolates the precipitate (mechanical) effect (CG series)', 16);
  tracker(s, 1);
  notes(s, 'S11', '新規。溶体化材を「前提情報」で終わらせず、A300 vs A600 の対照を予告する構成の核。');
}

// ---- Step 2
pres.addSection({ title: 'Coarse-grained (CG)' });
reuse({ id: 'S12', page: 17, section: 'Coarse-grained (CG)', step: 2, title: 'CG Start: ~85 µm, VC Almost Fully Dissolved',
  changes: ['タイトルを上記に変更', '1250℃×2 min の列だけに絞ってもよい（1.5 / 3 min は予備へ）', '粒径の算出法を明記', '短縮版では省略し、S13 で一言触れる'],
  key: 'CG-0: equiaxed ~85 µm with almost no VC → a clean starting state for aging' });
{
  const s = content('Coarse-grained (CG)', 'Aging Turns Early Fracture into Sustained Hardening');
  figPH(s, 0.45, 0.95, 6.3, 4.95, 'Nominal SS curves: CG-0 and 700℃-aged CG', 'CG-0（黒）, A100, A300, A600。色は右の表と共通。「strain: crosshead-based (provisional)」と図中に明記');
  table(s, [
    ['', 'CG-0', 'A100', 'A300', 'A600'],
    ['YS (MPa)', '~240', '~550', '~690†', '~680†'],
    ['UTS (MPa)', '~680', '~900', '~1160', '~1220'],
    ['e at UTS (ref.)', '【 】', '0.61', '0.57', '0.49'],
    ['Serration onset (e)', 'none', '~0.2', '~0.05', '~0.05'],
    ['Hardening to fracture', 'no', 'yes', 'yes', 'yes'],
  ], { x: 7.0, y: 0.95, w: 5.9, colW: [1.7, 1.05, 1.05, 1.05, 1.05], rowH: 0.45, fontSize: 13, boldFirstCol: true, headFill: COL.s2f });
  txt(s, bullets([
    'n = 1 per condition (retests), crosshead-based; † YS from raw data (0.2% offset)',
    'Gauge length: aged 10 mm, CG-0 【 】 mm → strains for reference only',
    'A300 vs A600: same YS, but A600 hardens more (UTS +60 MPa)',
    'Serrations alone ≠ DIMT → confirm by EBSD',
  ], { fontSize: 12, color: '595959' }), 7.0, 3.85, 5.9, 2.0);
  message(s, 0.45, 6.05, 12.45, 0.85, 'Aging raises YS by ~450 MPa and sustains work hardening until fracture → the early fracture of CG-0 disappears', 16);
  tracker(s, 2);
  notes(s, 'S13', '新規。CG 時効材の SS 曲線（2026-12 再試験、各 n=1）。A100 の YS・UTS とひずみ・セレーション開始は画像読み取り。');
}
{
  const s = content('Coarse-grained (CG)', 'Why Aging Removes Early Fracture: DIMT Onset vs Necking');
  card(s, 0.45, 0.95, 6.05, 2.75, 'CG-0 (no aging)', '595959', COL.pale, lines([
    { t: 'σ_onset (DIMT)  >  σ_instab (θ = σ)', o: { bold: true, fontSize: 16 } },
    '→ necking starts before DIMT',
    '→ no extra work hardening',
    '→ early fracture at ~650 MPa',
  ], { fontSize: 15 }));
  card(s, 6.85, 0.95, 6.05, 2.75, 'Aged CG', COL.s2, COL.s2f, lines([
    { t: 'Chemical: Ms ↑ (~+40 K, ST) → σ_onset ↓', o: { bold: true, color: COL.chem } },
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
  txt(s, 'Working hypothesis (σ_onset not yet measured)', 0.45, 6.55, 7.4, 0.3, { fontSize: 11, color: COL.grey });
  box(s, 8.1, 3.95, 4.8, 2.95, { fill: 'FFFFFF', line: COL.red, lw: 2 });
  txt(s, [
    { text: 'Key test: A300 vs A600', options: { bold: true, fontSize: 16, color: COL.red, breakLine: true } },
    ...bullets([
      'Ms (ST) −26 vs −22 ℃ → matrix C ≈ same',
      'YS ~690 vs ~680 MPa† → strength ≈ same',
      'Differ in VC size / number density',
      'DIMT differs → effect of VC dispersion (mechanical)',
      'Interrupted tests (e = 0.10, 0.20) + EBSD',
    ], { fontSize: 14 }),
  ], 8.25, 4.05, 4.5, 2.8);
  tracker(s, 2);
  notes(s, 'S14', '新規。早期破断の解消を σ_onset–σ_instab の競合で説明する作業仮説と、ST→CG の当てはめの確認。');
}

// ---- Summary
pres.addSection({ title: 'Summary' });
{
  const s = content('Summary', 'Summary: Effects of Aging-Controlled VC Precipitation');
  table(s, [
    ['Series', 'VC precipitation state', 'Chemical (matrix C, Ms)', 'Mechanical (HV, YS)', 'Tensile / DIMT'],
    [{ t: 'ST', fill: COL.s1f }, 'dissolved → fine intragranular VC (done by ~300 min)', 'Ms −62 → −26 (300 min) → −22 ℃ (n = 1); ≈ V-free 0.3C', 'HV 160 → 330 (300 min) → 312', '—'],
    [{ t: 'CG', fill: COL.s2f }, 'almost dissolved → fine VC', '(Ms from ST)', 'YS 240 → ~690 MPa†', 'early fracture → hardening until fracture, UTS ~1220 MPa†'],
  ], { x: 0.45, y: 0.95, w: 12.45, colW: [1.25, 2.8, 2.9, 2.4, 3.1], rowH: [0.5, 1.0, 0.95], fontSize: 13, headFill: COL.pale });
  txt(s, '† n = 1 per condition (crosshead strain); DIMT amount not yet measured', 0.45, 3.5, 12.45, 0.35, { fontSize: 11, color: COL.grey });
  card(s, 0.45, 4.35, 6.05, 1.35, 'Chemical effect', COL.chem, COL.chemf,
    lines(['matrix C ↓ → Ms ↑ (+40 K) → DIMT onset stress ↓'], { fontSize: 15 }), { headH: 0.45 });
  card(s, 6.85, 4.35, 6.05, 1.35, 'Mechanical effect', COL.mech, COL.mechf,
    lines(['precipitation strengthening → YS +450 MPa (CG)'], { fontSize: 15 }), { headH: 0.45 });
  message(s, 0.45, 5.95, 12.45, 1.0, 'Aging from a VC-dissolved state changes the tensile behavior qualitatively (early fracture → sustained hardening) through both effects', 16);
  notes(s, 'S15', '新規。2系列 × 2つの効果の表でまとめる。');
}
{
  const s = content('Summary', 'Next Steps and Points for Discussion');
  card(s, 0.45, 0.95, 6.6, 6.0, 'Next experiments (priority order)', COL.navy, 'FFFFFF', lines([
    '1.  CG A300 vs A600: interrupted (e = 0.10, 0.20) and fractured EBSD → α′ at equal strain',
    '2.  CG: HV on tensile grips; repeat tensile with DIC (n ≥ 2)',
    '3.  DSC: n ≥ 3 per condition; grain size of the DSC samples',
    '4.  Lab XRD: matrix C of aged ST / CG → Ms vs matrix C',
    '5.  FG: post-fracture EBSD and SPring-8 in-situ XRD → next report',
    '6.  TEM: CG peak-aged and over-aged (size, density, coherency)',
  ], { fontSize: 15 }), { body: { paraSpaceAfter: 8 } });
  card(s, 7.3, 0.95, 5.6, 6.0, 'Points for discussion', COL.red, 'FFFFFF', lines([
    { t: 'Q1', o: { bold: true, color: COL.red } }, 'Can Ms measured on ST (several 100 µm) be used for CG (~85 µm)?',
    { t: 'Q2', o: { bold: true, color: COL.red } }, 'Is A300 vs A600 (same matrix C, same YS) an adequate test of the VC-dispersion effect?',
    { t: 'Q3', o: { bold: true, color: COL.red } }, "V-free coarse-grained 0.3C reference (Kang's remaining plate?)",
  ], { fontSize: 15 }));
  notes(s, 'S16', '新規（12/04 p.20 を置き換え）。右は教授に意見をもらいたい点。');
}

// ---- Backup
pres.addSection({ title: 'Backup' });
{
  const s = pres.addSlide({ masterName: 'SECTION', sectionTitle: 'Backup' });
  s.addText('Backup', { placeholder: 'title' });
  s.addText('B1–B2: slides for expected questions', { placeholder: 'body' });
  s.addNotes('予備スライドの区切り。');
}
reuse({ id: 'B1', page: 18, section: 'Backup', title: 'Backup | Tensile Behavior of CG-0 and ST',
  changes: ['予備としてそのまま使う'], key: 'CG-0 fractures early (UE ~0.3) regardless of holding time; ST is ductile (UE 0.63) but too coarse-grained' });
{
  const s = content('Backup', 'Backup | DSC Samples and Expected Ms Change');
  card(s, 0.45, 0.95, 5.9, 4.1, 'Why ST for DSC', COL.s1, COL.s1f, bullets([
    'Same thermal history as HV → Ms and HV paired at each aging time',
    'd = several 100 µm → absolute Ms differs from CG',
    'Ms set by the weakest grain → n ≥ 3 planned (now n = 1)',
    'Discuss ΔMs (from ST), not absolute Ms',
  ], { fontSize: 15 }));
  table(s, [
    ['Basis', 'Cm 0.49', 'Cm 0.32', 'ΔMs'],
    ['Lab calibration\nMs = −25 − 210 (Cm − 0.30)', '−65 ℃', '−29 ℃', '+35 K'],
    ['Andrews\n(−423 K per mass% C)', '—', '—', '+71 K'],
    [{ t: 'Measured (ST → A600, n = 1)', o: { color: COL.red } }, '−62 ℃', '−22 ℃', { t: '+40 K', o: { color: COL.red, bold: true } }],
  ], { x: 6.65, y: 0.95, w: 6.25, colW: [3.0, 1.1, 1.1, 1.05], rowH: [0.45, 0.85, 0.85, 0.6], fontSize: 13, boldFirstCol: true });
  txt(s, 'Calibration: Mao 0.3C (~40 µm, −25 ℃) and Nakatani 0.6C (13 µm, −88 ℃); includes grain-size difference (±10 K)', 6.65, 3.9, 6.25, 0.6, { fontSize: 11, color: COL.grey });
  message(s, 0.45, 5.35, 12.45, 1.1, 'Measured +40 K ≈ calibration (+35 K), but n = 1 → claim only the trend (rise, then saturation by 300 min); confirm matrix C by lab XRD', 16);
  notes(s, 'B2', '新規。DSC の試料選択の理由と、母相 C だけから見込まれる Ms の変化と実測の比較。');
}

// ---- 構成案の一覧（発表では使わない）
pres.addSection({ title: 'Plan (not presented)' });
{
  const s = content('Plan (not presented)', 'Slide Plan: New Order and Reused 12/04 Slides');
  const rows = [
    ['S01', 'Title', 'p.1（題目・日付を変更）'],
    ['S02', 'Background: DIMT', 'p.2'],
    ['S03', 'Background: Grain refinement', 'p.3'],
    ['S04', 'Background: VC precipitates', 'p.4'],
    ['S05', 'Objective (two effects of VC)', '新規（p.5 を置換）'],
    ['S06', 'Material and matrix design', 'p.6'],
    ['S07', 'Process design', 'p.9（追記あり）'],
    ['S08', 'Two sample series (ST, CG)', '新規（p.7 の工程図）'],
    ['S09', 'ST: age hardening', 'p.19'],
    ['S10', 'ST: Ms by DSC', '新規'],
    ['S11', 'ST: hardness vs Ms', '新規'],
    ['S12', 'CG: starting microstructure', 'p.17'],
    ['S13', 'CG: SS curves of aged CG', '新規'],
    ['S14', 'CG: why early fracture disappears', '新規'],
    ['S15', 'Summary', '新規'],
    ['S16', 'Next steps / discussion', '新規（p.20 を置換）'],
    ['B1', 'CG-0 and ST tensile', 'p.18'],
    ['B2', 'DSC samples / expected Ms', '新規'],
  ];
  const head = ['No.', 'Content', 'Source'];
  const colW = [0.6, 3.15, 2.3];
  const tint = (r) => /^新規/.test(r[2]) ? { t: r[2], fill: 'FFF2CC' } : r[2];
  table(s, [head, ...rows.slice(0, 9).map((r) => [r[0], { t: r[1], o: { align: 'left' } }, tint(r)])],
    { x: 0.45, y: 0.9, w: 6.05, colW, rowH: 0.37, fontSize: 11, headFill: COL.band });
  table(s, [head, ...rows.slice(9).map((r) => [r[0], { t: r[1], o: { align: 'left' } }, tint(r)])],
    { x: 6.85, y: 0.9, w: 6.05, colW, rowH: 0.37, fontSize: 11, headFill: COL.band });
  txt(s, '12/04 から今回使わないもの：p.5（S05 に置換）、p.7（S08 に組込み）、p.8・p.10–16（微細粒材・SPring-8：次回報告）、p.20（S16 に置換）。黄色＝新規作成。', 0.45, 6.95, 12.45, 0.4, { fontSize: 11, color: '595959' });
  s.addNotes('構成案の一覧。発表では使わない。');
}

// ---------------------------------------------------------------- 書き出し
(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const JSZip = require('jszip'); // pptxgenjs の依存パッケージ
  const zip = await JSZip.loadAsync(await pres.write({ outputType: 'nodebuffer' }));
  // フォルダ項目を含めずに詰め直す（フォルダ項目があるとクラウド経由で開けないことがある）
  const out = new JSZip();
  for (const [name, f] of Object.entries(zip.files)) {
    if (f.dir) continue;
    if (/^ppt\/slides\/slide\d+\.xml$/.test(name)) {
      out.file(name, dedupePPr(await f.async('string')), { createFolders: false });
    } else {
      out.file(name, await f.async('nodebuffer'), { createFolders: false });
    }
  }
  fs.writeFileSync(OUT, await out.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  if (process.env.PPTX_APPLY_THEME) {
    const { applyTheme } = require(process.env.PPTX_APPLY_THEME);
    await applyTheme(OUT, THEME);
  }
  if (thumbTmp) fs.rmSync(thumbDir, { recursive: true, force: true });
  console.log(`wrote ${OUT}`);
  console.log(`readouts: ${Object.keys(READ).length} (${Object.keys(READ).join(' ')})`);
})();
