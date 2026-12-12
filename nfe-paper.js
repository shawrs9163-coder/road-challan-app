window.NFE_DEFAULT_SETTINGS = {
  name: 'New Friends Electric',
  sub: '(R.G. Group)',
  reg: '1774',
  lic: '2022176510574',
  desc: 'Digital Lighting Gate, Digital Lighting, Name Plate Board & All Types of Electrical Decoration Light.',
  addr: 'Bas Bagan, Kolkata, Teleni Para, West Bengal 700121',
  phone: '9143190892 / 9831470370',
  signame: 'Rakesh Shaw',
  body1: 'This is to confirm that Truck No. {vehicle} transporting materials belonging to "{company}", based in Kolkata.',
  body2: 'The truck is coming from {from}, and is proceeding towards {to} for the occasion of {occasion}.',
  body3: 'The vehicle is carrying electrical lighting and decoration materials required for the event. This notice is provided for your kind reference and necessary action.',
  stamp: 'NOT FOR SALE\nONLY DISPLAY',
  title: 'ROAD CHALLAN',
  cHeader: '#14225a',
  cTitle: '#8a6408',
  cHl: '#ffe87a',
  cStamp: '#b00000',
  fontSize: 14,
  stampSize: 13,
  sigSize: 90
};

window.NFE_DEFAULT_CAT = [
  { n: 'LED Board', u: 'Pcs', f: 6 }, { n: 'Iron Module Gate', u: 'Set', f: 6 }, { n: 'SMPS', u: 'Pcs', f: 6 },
  { n: '12V Transformer', u: 'Pcs', f: 5 }, { n: 'Cable', u: 'Coil', f: 5 }, { n: 'Aluminium Wire', u: 'Coil', f: 5 },
  { n: 'LED Module Tree', u: 'Pcs', f: 4 }, { n: 'Module Jhalar', u: 'Pcs', f: 4 }, { n: 'LED Metal', u: 'Pcs', f: 4 }, { n: '12mm Wire', u: 'Coil', f: 4 },
  { n: 'Iron Pipe', u: 'Pcs', f: 3 }, { n: 'Mechanical (Full Set)', u: 'Set', f: 3 }, { n: 'Ladder', u: 'Pcs', f: 3 },
  { n: 'LED Street Light', u: 'Pcs', f: 2 }, { n: 'LED Module Trolley Set', u: 'Set', f: 2 }, { n: '40W LED Tube', u: 'Pcs', f: 2 },
  { n: 'Sodium Pole Light', u: 'Pcs', f: 2 }, { n: 'Gear Box', u: 'Pcs', f: 2 }, { n: 'Pole Box', u: 'Pcs', f: 2 },
  { n: 'RGB Dropping', u: 'Pcs', f: 2 }, { n: 'LED Belt', u: 'Mtr', f: 2 }, { n: 'LED Diamond', u: 'Pcs', f: 2 },
  { n: 'LED Small Bell', u: 'Pcs', f: 2 }, { n: 'LED Big Bell', u: 'Pcs', f: 2 }, { n: 'LED Star', u: 'Pcs', f: 2 },
  { n: '1.5mm Copper Wire', u: 'Coil', f: 2 },
  { n: '300A Panel', u: 'Pcs', f: 1 }, { n: '250W Amplifier', u: 'Pcs', f: 1 }, { n: 'Iron Tast', u: 'Pcs', f: 1 },
  { n: 'Metal Poll', u: 'Pcs', f: 1 }, { n: '1000W Twin Metal', u: 'Pcs', f: 1 }, { n: '200W LED Metal', u: 'Pcs', f: 1 },
  { n: '400W Metal', u: 'Pcs', f: 1 }
];

window.nfeGetSettings = () => {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('challan_settings') || '{}') || {}; } catch (e) { }
  const merged = { ...window.NFE_DEFAULT_SETTINGS, ...saved };
  if (merged.stamp === 'NOT FOR SALEONLY DISPLAY') {
    merged.stamp = 'NOT FOR SALE\nONLY DISPLAY';
    try { localStorage.setItem('challan_settings', JSON.stringify(merged)); } catch (e) { }
  }
  return merged;
};

window.nfeSaveSettingsObj = obj => {
  try { localStorage.setItem('challan_settings', JSON.stringify(obj)); } catch (e) { }
  return obj;
};

window.nfeGetQuickItems = () => {
  try {
    const raw = localStorage.getItem('quick_items');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) { }
  return JSON.parse(JSON.stringify(window.NFE_DEFAULT_CAT));
};

window.nfeSaveQuickItems = cat => {
  try { localStorage.setItem('quick_items', JSON.stringify(cat)); } catch (e) { }
};

window.nfeEsc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
window.nfeColor = (v, fb) => /^#[0-9a-fA-F]{3,8}$/.test(String(v || '').trim()) ? String(v).trim() : fb;
window.nfeClampSigSize = v => Math.min(220, Math.max(40, parseInt(v, 10) || 90));
window.nfeGetSavedSig = () => { try { return localStorage.getItem('nfe_default_sig') || ''; } catch (e) { return ''; } };
window.nfeGetSigSize = () => {
  try {
    const s = JSON.parse(localStorage.getItem('challan_settings') || '{}');
    return window.nfeClampSigSize(s.sigSize);
  } catch (e) { return 90; }
};
window.nfeSaveSigSize = size => {
  const sz = window.nfeClampSigSize(size);
  try {
    const s = JSON.parse(localStorage.getItem('challan_settings') || '{}');
    s.sigSize = sz;
    localStorage.setItem('challan_settings', JSON.stringify(s));
  } catch (e) { }
  return sz;
};
window.nfeSaveDefaultSig = (dataUrl, size) => {
  const sz = window.nfeSaveSigSize(size);
  try {
    if (dataUrl) localStorage.setItem('nfe_default_sig', dataUrl);
    else localStorage.removeItem('nfe_default_sig');
    return { ok: true, size: sz };
  } catch (e) {
    return { ok: false, size: sz, err: e.message || 'Storage quota exceeded' };
  }
};

let _nfeLogoSeq = 0;
window.nfeLogo = (size, idPrefix = 'l', extra = '', brand = 'NEW FRIENDS ELECTRIC', bg = '#14225a') => {
  const uid = `${idPrefix}${++_nfeLogoSeq}`;
  const label = window.nfeEsc((brand || 'NEW FRIENDS ELECTRIC').toUpperCase());
  const fill = window.nfeColor(bg, '#14225a');
  const fs = label.length > 22 ? Math.max(6.5, 9.5 - (label.length - 22) * 0.22).toFixed(2) : '9.5';
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" style="${extra}"><circle cx="60" cy="60" r="58" fill="${fill}" stroke="#c9961a" stroke-width="3"/><circle cx="60" cy="60" r="37" fill="none" stroke="#c9961a" stroke-width="1.5"/><path id="${uid}t" d="M15 60A45 45 0 0 1 105 60" fill="none"/><path id="${uid}b" d="M8 60A52 52 0 0 0 112 60" fill="none"/><g fill="#f2c14e" font-size="${fs}" font-weight="700" text-anchor="middle"><text><textPath href="#${uid}t" startOffset="50%">${label}</textPath></text><text><textPath href="#${uid}b" startOffset="50%">BARRACKPORE</textPath></text></g><g fill="none" stroke="#f2c14e" stroke-width="3"><path d="M52 72V66C45 61 43 55 45 48C49 36 71 36 75 48C77 55 75 61 68 66V72Z"/><path d="M53 78H67M55 84H65M60 28V33M33 56H39M81 56H87M41 36L45 40M79 36L75 40"/></g></svg>`;
};

const td = 'border:1px solid #9a9fb5;padding:4px 8px;height:25px';
window.nfeTd = td;

window.nfeTable = (heads, rows, foot = '') => `<div class="nfe-tbl-wrap"><table class="nfe-tbl" style="width:100%;border-collapse:collapse;margin-top:12px;font-size:13px;color:#111"><tr>${heads.map((h, i) => {
  const isTextCol = (heads.length === 6 ? (i % 3 === 1) : i === 1);
  const st = isTextCol ? 'min-width:125px' : 'width:1%;white-space:nowrap';
  return `<th style="${td};color:var(--nfe-hdr,#14225a);text-align:left;${st}">${h}</th>`;
}).join('')}</tr>${rows.map(r => `<tr>${r.map((c, i) => {
  const isTextCol = (heads.length === 6 ? (i % 3 === 1) : i === 1);
  return `<td style="${td};${isTextCol ? '' : 'white-space:nowrap'}">${c}</td>`;
}).join('')}</tr>`).join('')}${foot}</table></div>`;

window.nfePaper = ({ s = {}, title, noLabel, no, date, body, leftSign, sigImg, sigSize, stamp }) => {
  const e = nfeEsc, c = nfeColor, W = 'width:100%;border-collapse:collapse;border:0';
  const hdrCol = c(s.cHeader, '#14225a');
  const ttlCol = c(s.cTitle, '#8a6408');
  const stpCol = c(s.cStamp, '#b00000');
  const stpSize = Math.min(40, Math.max(10, parseInt(s.stampSize, 10) || 13));
  const sigH = window.nfeClampSigSize(sigSize ?? s.sigSize);
  const brand = s.name || 'New Friends Electric';
  const sign = (top, label) => `<div class="nfe-sign-top" style="min-height:${sigImg ? sigH : 54}px;display:flex;align-items:flex-end;justify-content:center;text-align:center;font:italic 22px cursive">${top}</div><div style="border-top:1.5px solid #333;text-align:center;font-size:12px;font-weight:700;padding-top:4px">${label}</div>`;
  const stampHtml = stamp ? String(stamp).split(/\r?\n/).map(line => e(line)).join('<br>') : '';
  return `<div class="nfe-doc" style="--nfe-hdr:${hdrCol};color-scheme:light;background:#fff;color:#111;font-family:Arial,'Noto Sans',sans-serif;border:3px solid ${hdrCol};outline:1.5px solid #c9961a;outline-offset:-9px;padding:24px;position:relative;text-align:left;line-height:1.5;max-width:100%;overflow:hidden">
  ${nfeLogo(300, 'w', 'position:absolute;left:calc(50% - 150px);top:38%;opacity:.06;pointer-events:none', brand, hdrCol)}
  <table style="${W};border-bottom:3px solid #c9961a"><tr><td style="padding-bottom:10px;font-size:12px;color:#111">
  <div class="nfe-co-name" style="font-size:30px;font-weight:700;color:${hdrCol};line-height:1.15">${e(brand)}</div><b style="font-size:14px">${e(s.sub || '(R.G. Group)')}</b><br>Trade Reg No.: ${e(s.reg || '1774')} | Electrical License No: ${e(s.lic || '2022176510574')}<br>${e(s.desc || 'Digital Lighting Gate, Digital Lighting, Name Plate Board & All Types of Electrical Decoration Light.')}<br>${e(s.addr || 'Bas Bagan, Kolkata, Teleni Para, West Bengal 700121')}<br><b>Ph: ${e(s.phone || '9143190892 / 9831470370')}</b></td><td class="nfe-seal" style="width:100px;text-align:right;vertical-align:middle">${nfeLogo(95, 'h', '', brand, hdrCol)}</td></tr></table>
  <table class="nfe-meta-row" style="${W};margin:12px 0;font-size:13px;color:#111"><tr><td style="width:30%">${e(noLabel)}<br><b>${e(no)}</b></td><td class="nfe-meta-title" style="text-align:center;font-size:23px;font-weight:700;color:${ttlCol}">${e(title)}</td><td style="width:30%;text-align:right">Date<br><b>${e(date)}</b></td></tr></table>
  ${body}
  <table style="${W};margin-top:32px;color:#111"><tr><td style="width:42%;vertical-align:bottom">${sign('', leftSign)}</td><td></td><td style="width:42%;vertical-align:bottom">${sign(sigImg ? `<img src="${sigImg}" alt="Signature" style="height:${sigH}px;width:auto;max-width:100%;object-fit:contain;object-position:center bottom;display:block">` : `<span>${e(s.signame || 'Rakesh Shaw')}</span>`, 'Authorized Signatory<br>' + e(brand.toUpperCase()))}</td></tr></table>
  ${stampHtml ? `<div style="text-align:center;margin-top:12px;color:${stpCol};font-weight:700;font-size:${stpSize}px;line-height:1.35">${stampHtml}</div>` : ''}</div>`;
};

addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('nfe-paper-css')) {
    const pcss = document.createElement('style');
    pcss.id = 'nfe-paper-css';
    pcss.textContent = `
      .nfe-tbl-wrap{width:100%;overflow-x:auto;max-width:100%}
      .nfe-tbl td{overflow-wrap:break-word}
      .nfe-tbl th{white-space:nowrap}
      @media screen and (max-width:640px){
        .nfe-doc{padding:14px !important;outline-offset:-5px !important}
        .nfe-co-name{font-size:20px !important}
        .nfe-seal{width:68px !important}
        .nfe-seal svg{width:62px !important;height:62px !important}
        .nfe-meta-title{font-size:16px !important}
        .nfe-meta-row{font-size:11.5px !important}
        .nfe-tbl{font-size:11.5px !important}
        .nfe-tbl td,.nfe-tbl th{padding:3px 5px !important;height:22px !important}
        .nfe-sign-top{font-size:17px !important}
      }
      @media print{
        .nfe-tbl-wrap{overflow:visible !important}
      }
    `;
    document.head.appendChild(pcss);
  }

  const left = document.querySelector('.editor') || document.querySelector('aside');
  if (!left) return;
  const box = left.parentElement;
  const splitKey = 'nfe_split_' + (location.pathname.includes('billdoc') ? 'bill' : 'challan');
  const clamp = w => Math.round(Math.max(350, Math.min(w, Math.max(350, innerWidth * 0.58))));
  const set = w => { const v = clamp(w); box.style.setProperty('--left', v + 'px'); return v; };
  const css = document.createElement('style');
  css.textContent = '@media screen and (min-width:781px){#v-create.active,main{grid-template-columns:var(--left,430px) 6px minmax(320px,1fr) !important}.split{cursor:col-resize;background:#2a3050;touch-action:none}.split:hover{background:#00c6ff}}@media print,(max-width:780px){.split{display:none!important}}';
  document.head.appendChild(css);
  const bar = document.createElement('div'); bar.className = 'split no'; bar.title = 'Drag to resize';
  left.after(bar);
  try { const w = +localStorage.getItem(splitKey); if (w) set(w); } catch (e) { }
  bar.onpointerdown = e => {
    e.preventDefault(); bar.setPointerCapture(e.pointerId);
    bar.onpointermove = m => { const w = set(m.clientX - box.getBoundingClientRect().left); try { localStorage.setItem(splitKey, w) } catch (x) { } };
  };
  bar.onpointerup = bar.onpointercancel = () => bar.onpointermove = null;
});

// ── PNG EXPORT (pure offline 2x HiDPI canvas) ────────────────────────────────
function drawNfeSeal(ctx, cx, cy, size, brand, fillCol, alpha = 1) {
  const scale = size / 120;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.fillStyle = fillCol;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#c9961a';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 37, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const drawArcText = (text, radius, top) => {
    const chars = [...String(text || '')];
    if (!chars.length) return;
    const fs = chars.length > 22 ? Math.max(6.5, 9.5 - (chars.length - 22) * 0.22) : 9.5;
    ctx.font = `700 ${fs}px Arial, sans-serif`;
    ctx.fillStyle = '#f2c14e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const widths = chars.map(ch => ctx.measureText(ch).width);
    const totalAngle = widths.reduce((a, b) => a + b, 0) / radius;
    let angle = top ? (-Math.PI / 2 - totalAngle / 2) : (Math.PI / 2 + totalAngle / 2);
    for (let i = 0; i < chars.length; i++) {
      const charAngle = widths[i] / radius;
      const mid = top ? (angle + charAngle / 2) : (angle - charAngle / 2);
      ctx.save();
      ctx.rotate(mid + (top ? Math.PI / 2 : -Math.PI / 2));
      ctx.fillText(chars[i], 0, top ? -radius : radius);
      ctx.restore();
      angle = top ? (angle + charAngle) : (angle - charAngle);
    }
  };
  drawArcText((brand || 'NEW FRIENDS ELECTRIC').toUpperCase(), 45, true);
  drawArcText('BARRACKPORE', 52, false);

  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, 12);
  ctx.lineTo(-8, 6);
  ctx.bezierCurveTo(-15, 1, -17, -5, -15, -12);
  ctx.bezierCurveTo(-11, -24, 11, -24, 15, -12);
  ctx.bezierCurveTo(17, -5, 15, 1, 8, 6);
  ctx.lineTo(8, 12);
  ctx.closePath();
  ctx.stroke();
  for (const [x1, y1, x2, y2] of [[-7, 18, 7, 18], [-5, 24, 5, 24], [0, -32, 0, -27], [-27, -4, -21, -4], [21, -4, 27, -4], [-19, -24, -15, -20], [19, -24, 15, -20]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  ctx.restore();
}

function wrapCanvasText(ctx, text, maxW) {
  const s = String(text ?? '');
  if (!s) return [''];
  const lines = [];
  for (const para of s.split(/\r?\n/)) {
    const words = para.split(/(\s+)/);
    let cur = '';
    for (const w of words) {
      if (!w) continue;
      if (ctx.measureText(cur + w).width <= maxW) {
        cur += w;
      } else {
        if (cur.trim()) lines.push(cur.trimEnd());
        if (ctx.measureText(w.trimStart()).width <= maxW) {
          cur = w.trimStart();
        } else {
          cur = '';
          for (const ch of w.trimStart()) {
            if (ctx.measureText(cur + ch).width > maxW && cur) {
              lines.push(cur);
              cur = ch;
            } else {
              cur += ch;
            }
          }
        }
      }
    }
    if (cur || !lines.length) lines.push(cur.trimEnd());
  }
  return lines;
}

function layoutRuns(ctx, runs, x, startY, maxW, fontSize, lineH, paint) {
  const tokens = [];
  for (const r of runs) {
    for (const part of String(r.text ?? '').split(/(\s+)/)) {
      if (part) tokens.push({ ...r, text: part });
    }
  }
  const lines = [[]];
  let lineW = 0;
  const setFont = t => { ctx.font = `${t.bold ? '700 ' : ''}${fontSize}px Arial, sans-serif`; };
  for (const tok of tokens) {
    setFont(tok);
    const w = ctx.measureText(tok.text).width;
    if (lineW > 0 && lineW + w > maxW && tok.text.trim()) {
      lines.push([]);
      lineW = 0;
    }
    if (lines[lines.length - 1].length === 0 && !tok.text.trim()) continue;
    lines[lines.length - 1].push({ ...tok, w });
    lineW += w;
  }
  let y = startY;
  for (const line of lines) {
    if (paint) {
      let cx = x;
      for (const tok of line) {
        setFont(tok);
        if (tok.hl) {
          ctx.fillStyle = tok.hl;
          ctx.fillRect(cx - 1, y - fontSize * 0.85, tok.w + 2, fontSize * 1.15);
        }
        ctx.fillStyle = '#111111';
        ctx.fillText(tok.text, cx, y);
        if (tok.underline) {
          ctx.fillRect(cx, y + 2, tok.w, 1.2);
        }
        cx += tok.w;
      }
    }
    y += lineH;
  }
  return y - startY;
}

window.nfeExportPng = async ({ s = {}, title, noLabel, no, date, leftSign, sigImg, sigSize, stamp, _export = {} }, filename = 'nfe-document.png') => {
  const W = 794, PAD = 28, CONTENT_W = W - PAD * 2, SCALE = 2;
  const hdrCol = nfeColor(s.cHeader, '#14225a');
  const ttlCol = nfeColor(s.cTitle, '#8a6408');
  const stpCol = nfeColor(s.cStamp, '#b00000');
  const stpSize = Math.min(40, Math.max(10, parseInt(s.stampSize, 10) || 13));
  const sigH = window.nfeClampSigSize(sigSize ?? s.sigSize);
  const brand = s.name || 'New Friends Electric';
  const bodyFont = Math.min(24, Math.max(12, parseInt(_export.fontSize ?? s.fontSize, 10) || 14));

  const sigElement = await new Promise(resolve => {
    if (!sigImg) return resolve(null);
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = sigImg;
  });

  const renderPass = (ctx, paint) => {
    let y = PAD;
    ctx.textBaseline = 'alphabetic';

    // Header text left + seal right
    const hdrMaxW = CONTENT_W - 115;
    let hy = y + 26;
    ctx.font = '700 30px Arial, sans-serif';
    for (const ln of wrapCanvasText(ctx, brand, hdrMaxW)) {
      if (paint) { ctx.fillStyle = hdrCol; ctx.fillText(ln, PAD, hy); }
      hy += 34;
    }
    ctx.font = '700 14px Arial, sans-serif';
    if (paint) { ctx.fillStyle = '#111111'; ctx.fillText(s.sub || '(R.G. Group)', PAD, hy - 4); }
    hy += 18;
    const infoLines = [
      `Trade Reg No.: ${s.reg || '1774'} | Electrical License No: ${s.lic || '2022176510574'}`,
      s.desc || 'Digital Lighting Gate, Digital Lighting, Name Plate Board & All Types of Electrical Decoration Light.',
      s.addr || 'Bas Bagan, Kolkata, Teleni Para, West Bengal 700121'
    ];
    ctx.font = '12px Arial, sans-serif';
    for (const info of infoLines) {
      for (const ln of wrapCanvasText(ctx, info, hdrMaxW)) {
        if (paint) { ctx.fillStyle = '#111111'; ctx.fillText(ln, PAD, hy); }
        hy += 17;
      }
    }
    ctx.font = '700 12px Arial, sans-serif';
    if (paint) { ctx.fillStyle = '#111111'; ctx.fillText(`Ph: ${s.phone || '9143190892 / 9831470370'}`, PAD, hy); }
    hy += 12;

    const sealY = y + Math.max(48, (hy - y) / 2);
    if (paint) drawNfeSeal(ctx, W - PAD - 48, sealY, 95, brand, hdrCol, 1);
    y = Math.max(hy, y + 105);

    if (paint) {
      ctx.fillStyle = '#c9961a';
      ctx.fillRect(PAD, y, CONTENT_W, 3);
    }
    y += 22;

    // Meta row (No. | Title | Date)
    ctx.font = '13px Arial, sans-serif';
    if (paint) {
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ctx.fillText(String(noLabel || ''), PAD, y);
      ctx.font = '700 13px Arial, sans-serif';
      ctx.fillText(String(no || ''), PAD, y + 19);

      ctx.font = '700 23px Arial, sans-serif';
      ctx.fillStyle = ttlCol;
      ctx.textAlign = 'center';
      ctx.fillText(String(title || ''), W / 2, y + 14);

      ctx.font = '13px Arial, sans-serif';
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'right';
      ctx.fillText('Date', W - PAD, y);
      ctx.font = '700 13px Arial, sans-serif';
      ctx.fillText(String(date || ''), W - PAD, y + 19);
      ctx.textAlign = 'left';
    }
    y += 42;

    // Body rich lines
    const lineH = Math.round(bodyFont * 1.65);
    for (const runs of (_export.lines || [])) {
      y += layoutRuns(ctx, runs, PAD, y, CONTENT_W, bodyFont, lineH, paint);
    }

    // Table
    const heads = _export.heads || [];
    const rows = _export.rows || [];
    const foot = _export.foot || [];
    if (heads.length) {
      y += 8;
      const colW = heads.length === 6
        ? [40, CONTENT_W / 2 - 108, 68, 40, CONTENT_W / 2 - 108, 68]
        : heads.length === 5
          ? [46, CONTENT_W - 296, 65, 92, 93]
          : [48, CONTENT_W - 144, 96];

      const drawCellRow = (cells, isHead) => {
        ctx.font = `${isHead ? '700 ' : ''}13px Arial, sans-serif`;
        const wrapped = cells.map((c, idx) => wrapCanvasText(ctx, String(c ?? ''), colW[idx] - 16));
        const maxLines = Math.max(1, ...wrapped.map(w => w.length));
        const rowH = Math.max(25, maxLines * 17 + 8);
        let cx = PAD;
        for (let idx = 0; idx < cells.length; idx++) {
          if (paint) {
            ctx.strokeStyle = '#9a9fb5';
            ctx.lineWidth = 1;
            ctx.strokeRect(cx, y, colW[idx], rowH);
            ctx.fillStyle = isHead ? hdrCol : '#111111';
            let ty = y + 17;
            for (const ln of wrapped[idx]) {
              ctx.fillText(ln, cx + 8, ty);
              ty += 17;
            }
          }
          cx += colW[idx];
        }
        y += rowH;
      };

      drawCellRow(heads, true);
      for (const r of rows) drawCellRow(r, false);
      for (const f of foot) {
        const spanW = colW.slice(0, colW.length - 1).reduce((a, b) => a + b, 0);
        const lastW = colW[colW.length - 1];
        const rowH = 26;
        if (paint) {
          ctx.strokeStyle = '#9a9fb5';
          ctx.lineWidth = 1;
          ctx.strokeRect(PAD, y, spanW, rowH);
          ctx.strokeRect(PAD + spanW, y, lastW, rowH);
          ctx.font = '700 13px Arial, sans-serif';
          ctx.fillStyle = '#111111';
          ctx.textAlign = 'right';
          ctx.fillText(String(f.label), PAD + spanW - 8, y + 17);
          ctx.textAlign = 'left';
          ctx.fillText(String(f.value), PAD + spanW + 8, y + 17);
        }
        y += rowH;
      }
    }

    // Optional note
    if (_export.note) {
      y += 18;
      ctx.font = '13px Arial, sans-serif';
      for (const ln of wrapCanvasText(ctx, _export.note, CONTENT_W)) {
        if (paint) { ctx.fillStyle = '#111111'; ctx.fillText(ln, PAD, y); }
        y += 19;
      }
    }

    // Signatures block
    y += 32;
    const sigColW = Math.round(CONTENT_W * 0.42);
    const sigBoxH = sigElement ? sigH : 54;
    const leftX = PAD;
    const rightX = W - PAD - sigColW;

    const leftLines = wrapCanvasText(ctx, leftSign || '', sigColW);
    const rightLines = ['Authorized Signatory', ...wrapCanvasText(ctx, brand.toUpperCase(), sigColW)];
    if (paint) {
      if (sigElement) {
        const ratio = Math.min(sigColW / sigElement.width, sigH / sigElement.height);
        const dw = sigElement.width * ratio;
        const dh = sigElement.height * ratio;
        ctx.drawImage(sigElement, rightX + (sigColW - dw) / 2, y + sigBoxH - dh, dw, dh);
      } else {
        ctx.font = 'italic 22px Georgia, cursive';
        ctx.fillStyle = '#111111';
        ctx.textAlign = 'center';
        ctx.fillText(s.signame || 'Rakesh Shaw', rightX + sigColW / 2, y + sigBoxH - 8);
      }

      ctx.fillStyle = '#333333';
      ctx.fillRect(leftX, y + sigBoxH + 2, sigColW, 1.5);
      ctx.fillRect(rightX, y + sigBoxH + 2, sigColW, 1.5);

      ctx.font = '700 12px Arial, sans-serif';
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'center';
      let ly = y + sigBoxH + 17;
      for (const ln of leftLines) {
        ctx.fillText(ln, leftX + sigColW / 2, ly);
        ly += 15;
      }
      let ry = y + sigBoxH + 17;
      for (const ln of rightLines) {
        ctx.fillText(ln, rightX + sigColW / 2, ry);
        ry += 15;
      }
      ctx.textAlign = 'left';
    }
    y += sigBoxH + 17 + Math.max(leftLines.length, rightLines.length) * 15;

    // Footer stamp
    if (stamp) {
      y += 10;
      const stpLH = Math.round(stpSize * 1.35);
      ctx.font = `700 ${stpSize}px Arial, sans-serif`;
      for (const ln of String(stamp).split(/\r?\n/)) {
        if (paint) {
          ctx.fillStyle = stpCol;
          ctx.textAlign = 'center';
          ctx.fillText(ln, W / 2, y);
        }
        y += stpLH;
      }
      ctx.textAlign = 'left';
    }

    return y + PAD;
  };

  // Pass 1: measure height
  const mCanvas = document.createElement('canvas');
  mCanvas.width = W;
  mCanvas.height = 100;
  const totalH = Math.ceil(renderPass(mCanvas.getContext('2d'), false));

  // Pass 2: render at 2x HiDPI
  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE;
  canvas.height = totalH * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, totalH);
  drawNfeSeal(ctx, W / 2, totalH * 0.48, 300, brand, hdrCol, 0.06);
  renderPass(ctx, true);

  // Outer & inner frames drawn on top
  ctx.strokeStyle = hdrCol;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, W - 8, totalH - 8);
  ctx.strokeStyle = '#c9961a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(13, 13, W - 26, totalH - 26);

  return new Promise((resolve, reject) => {
    const safeName = String(filename || 'nfe-document.png').replace(/[\\/:*?"<>|]+/g, '-');
    canvas.toBlob(blob => {
      if (!blob) return reject(new Error('PNG export failed'));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = safeName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      resolve();
    }, 'image/png');
  });
};

// ── COMMON SETTINGS COMPONENT (shared by Challan, Bill & Quotation) ──────────
window.nfeMountSettings = (root, { onSettingsChange = () => {}, onQuickItemsChange = () => {}, onToast = () => {} } = {}) => {
  if (!root) return;
  const getWs = () => localStorage.getItem('ws_code') || '';
  if (!document.getElementById('nfe-settings-css')) {
    const css = document.createElement('style');
    css.id = 'nfe-settings-css';
    css.textContent = `
      .nfe-stg-wrap{max-width:760px;margin:0 auto;padding:22px}
      .nfe-stg-h{font-family:'Rajdhani',sans-serif;font-size:22px;font-weight:700;color:var(--accent);margin-bottom:16px}
      .nfe-stabs{display:flex;gap:4px;background:var(--card);border-radius:9px;padding:3px;margin-bottom:20px;width:fit-content;flex-wrap:wrap}
      .stab{font-family:'Rajdhani',sans-serif;font-size:13px;font-weight:700;padding:6px 14px;border-radius:6px;border:none;cursor:pointer;color:var(--muted);background:none;transition:all .2s}
      .stab.on{background:var(--gold);color:#111;color-scheme:light}
      .stg-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:18px;margin-bottom:18px}
      .stg-sec{font-family:'Rajdhani',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;color:var(--accent);text-transform:uppercase;margin-bottom:14px}
      .stg-wrap label{font-size:12px;color:var(--muted);display:block;margin-bottom:4px}
      .stg-wrap input.f,.stg-wrap textarea.f{width:100%;background:var(--surf);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:9px 12px;font-size:14px;font-family:inherit;outline:none;margin-bottom:10px;color-scheme:dark}
      .stg-wrap textarea.f{resize:vertical;line-height:1.45}
      .stg-wrap input.f:focus,.stg-wrap textarea.f:focus{border-color:var(--accent)}
      .stg-color{height:40px;padding:4px 6px;cursor:pointer}
      .stg-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      .ws-copy-card{background:var(--bg);border:2px solid var(--gold);border-radius:12px;padding:20px;text-align:center;margin-bottom:14px;cursor:pointer;transition:border-color .15s}
      .ws-copy-card:hover{border-color:var(--accent)}
      @media(max-width:480px){.nfe-stg-wrap{padding:14px}.stg-g2{grid-template-columns:1fr}}
    `;
    document.head.appendChild(css);
  }

  root.innerHTML = `<div class="nfe-stg-wrap stg-wrap">
    <div class="nfe-stg-h">⚙️ Settings</div>
    <div class="nfe-stabs">
      <button type="button" class="stab on" data-stab="challan">📄 Company &amp; Style</button>
      <button type="button" class="stab" data-stab="items">⚡ Quick Items</button>
      <button type="button" class="stab" data-stab="workspace">🔗 Workspace</button>
    </div>

    <div id="stab-challan" class="stabview">
      <div class="stg-card">
        <div class="stg-sec">🏢 Company Info (All Documents)</div>
        <div class="stg-g2">
          <div><label for="s-name">Company Name</label><input class="f" id="s-name"/></div>
          <div><label for="s-sub">Sub Name (e.g. R.G. Group)</label><input class="f" id="s-sub"/></div>
        </div>
        <label for="s-reg">Trade Reg No.</label><input class="f" id="s-reg"/>
        <label for="s-lic">Electrical License No.</label><input class="f" id="s-lic"/>
        <label for="s-desc">Business Description</label><input class="f" id="s-desc"/>
        <label for="s-addr">Address</label><input class="f" id="s-addr"/>
        <label for="s-phone">Phone(s)</label><input class="f" id="s-phone"/>
        <label for="s-signame">Signature Name (shown when no image)</label><input class="f" id="s-signame"/>
      </div>

      <div class="stg-card">
        <div class="stg-sec">🎨 Colors &amp; Text Size</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:12px;margin-bottom:14px">
          <div><label for="s-c-header">Header Color</label><input type="color" class="f stg-color" id="s-c-header"/></div>
          <div><label for="s-c-title">Title Color</label><input type="color" class="f stg-color" id="s-c-title"/></div>
          <div><label for="s-c-hl">Highlight Color</label><input type="color" class="f stg-color" id="s-c-hl"/></div>
          <div><label for="s-c-stamp">Stamp Color</label><input type="color" class="f stg-color" id="s-c-stamp"/></div>
        </div>
        <label for="s-fontsize">Body Text Size: <span id="s-fontsize-val">14</span>px</label>
        <input type="range" id="s-fontsize" min="12" max="24" step="1" value="14" style="width:100%;accent-color:var(--accent);margin-bottom:10px"/>
        <label for="s-stampsize">Stamp Size (NOT FOR SALE): <span id="s-stampsize-val">13</span>px</label>
        <input type="range" id="s-stampsize" min="10" max="40" step="1" value="13" style="width:100%;accent-color:var(--accent);margin-bottom:10px"/>
        <label for="s-sigsize">Signature Image Size: <span id="s-sigsize-val">90</span>px</label>
        <input type="range" id="s-sigsize" min="40" max="220" step="2" value="90" style="width:100%;accent-color:var(--accent);margin-bottom:12px"/>
        <button type="button" class="btn b-rst" id="s-reset-btn" style="font-size:12px;background:var(--surf);color:var(--muted);border:1px solid var(--border);padding:8px 12px;border-radius:8px;cursor:pointer;font-weight:700">↺ Reset to Defaults</button>
      </div>

      <div class="stg-card">
        <div class="stg-sec">📝 Road Challan Body Text</div>
        <p style="font-size:11px;color:var(--muted);margin-bottom:10px">Use <code style="background:var(--bg);padding:1px 5px;border-radius:4px;color:var(--accent)">{vehicle}</code> <code style="background:var(--bg);padding:1px 5px;border-radius:4px;color:var(--accent)">{from}</code> <code style="background:var(--bg);padding:1px 5px;border-radius:4px;color:var(--accent)">{to}</code> <code style="background:var(--bg);padding:1px 5px;border-radius:4px;color:var(--accent)">{occasion}</code> <code style="background:var(--bg);padding:1px 5px;border-radius:4px;color:var(--accent)">{company}</code> as placeholders.</p>
        <label for="s-title">Challan Title</label><input class="f" id="s-title"/>
        <label for="s-body1">Line 1</label><textarea class="f" id="s-body1" rows="2"></textarea>
        <label for="s-body2">Line 2</label><textarea class="f" id="s-body2" rows="2"></textarea>
        <label for="s-body3">Line 3</label><textarea class="f" id="s-body3" rows="2"></textarea>
        <label for="s-stamp">Footer Stamp</label><textarea class="f" id="s-stamp" rows="2"></textarea>
      </div>
    </div>

    <div id="stab-items" class="stabview" style="display:none">
      <div class="stg-card">
        <div class="stg-sec">Add New Quick Item</div>
        <div style="display:grid;grid-template-columns:minmax(0,1fr) 110px auto;gap:8px;align-items:center">
          <input class="mf" id="qi-name" aria-label="Quick item name" placeholder="Item name e.g. LED Panel" style="width:100%;min-width:0;background:var(--surf);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:8px 10px"/>
          <select class="mf" id="qi-unit" aria-label="Quick item unit" style="width:100%;background:var(--surf);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:8px 10px">
            <option>Pcs</option><option>Set</option><option>Coil</option><option>Mtr</option><option>Box</option>
            <option>Roll</option><option>Kg</option><option>Ltr</option><option>Pair</option><option>Unit</option>
          </select>
          <button type="button" id="qi-add-btn" style="background:var(--gold);color:#111;color-scheme:light;border:none;border-radius:7px;padding:8px 14px;font-size:14px;font-family:'Rajdhani',sans-serif;font-weight:700;cursor:pointer">+ Add</button>
        </div>
      </div>
      <div class="stg-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap">
          <div class="stg-sec" style="margin-bottom:0">Current Items (<span id="qi-count">0</span>)</div>
          <button type="button" id="qi-reset-btn" style="padding:5px 10px;font-size:12px;background:var(--surf);color:var(--muted);border:1px solid var(--border);border-radius:7px;cursor:pointer;font-weight:700">↺ Reset Defaults</button>
        </div>
        <div id="qi-list"></div>
      </div>
    </div>

    <div id="stab-workspace" class="stabview" style="display:none">
      <div class="stg-card">
        <div class="stg-sec">🔗 Your Workspace</div>
        <p style="font-size:13px;color:var(--muted);margin-bottom:16px">Share this code with your team so they can join and see all bills, quotations, and challans in real-time.</p>
        <div class="ws-copy-card" id="ws-copy-card" role="button" tabindex="0">
          <div style="font-size:11px;color:var(--muted);font-weight:700;letter-spacing:2px;margin-bottom:8px">WORKSPACE CODE</div>
          <div id="ws-code-display" style="font-family:'Rajdhani',sans-serif;font-size:42px;font-weight:700;color:var(--gold);letter-spacing:6px"></div>
          <div id="ws-copy-hint" style="font-size:11px;color:var(--muted);margin-top:6px">Tap to copy</div>
        </div>
        <button type="button" id="ws-copy-btn" style="width:100%;display:flex;justify-content:center;align-items:center;gap:6px;background:var(--green);color:#fff;border:none;border-radius:9px;padding:11px;font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:700;cursor:pointer">📋 Copy Code</button>
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">
          <button type="button" id="ws-leave-btn" style="width:100%;display:flex;justify-content:center;align-items:center;gap:6px;background:var(--surf);color:var(--red);border:1px solid #ff4e4e33;border-radius:9px;padding:11px;font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:700;cursor:pointer">🚪 Leave Workspace</button>
        </div>
      </div>
    </div>
  </div>`;

  const $ = id => root.querySelector('#' + id);
  const fields = [
    ['s-name', 'name'], ['s-sub', 'sub'], ['s-reg', 'reg'], ['s-lic', 'lic'],
    ['s-desc', 'desc'], ['s-addr', 'addr'], ['s-phone', 'phone'], ['s-signame', 'signame'],
    ['s-title', 'title'], ['s-body1', 'body1'], ['s-body2', 'body2'], ['s-body3', 'body3'],
    ['s-stamp', 'stamp'], ['s-c-header', 'cHeader'], ['s-c-title', 'cTitle'], ['s-c-hl', 'cHl'], ['s-c-stamp', 'cStamp']
  ];

  const renderQuickItems = () => {
    const cat = window.nfeGetQuickItems();
    const e = window.nfeEsc;
    $('qi-count').textContent = cat.length;
    if (!cat.length) {
      $('qi-list').innerHTML = `<div style="text-align:center;padding:30px;color:var(--muted);font-size:14px">No quick items yet. Add one above!</div>`;
      return;
    }
    $('qi-list').innerHTML = cat.map((c, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surf);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;gap:8px">
        <div style="min-width:0;word-break:break-word">
          <span style="font-size:14px;font-weight:600;color:var(--text)">${e(c.n)}</span>
          <span style="font-size:12px;color:var(--muted);margin-left:8px">· ${e(c.u)}</span>
        </div>
        <button type="button" data-qi-del="${i}" style="background:#1a0a0a;border:1px solid #ff4e4e33;color:var(--red);border-radius:7px;padding:5px 12px;cursor:pointer;font-size:12px;font-family:'Rajdhani',sans-serif;font-weight:700;white-space:nowrap">🗑 Remove</button>
      </div>`).join('');
  };

  window.nfeRefreshSettingsUI = () => {
    const s = window.nfeGetSettings();
    for (const [elId, key] of fields) $(elId).value = s[key] ?? '';
    const fs = Math.min(24, Math.max(12, parseInt(s.fontSize, 10) || 14));
    const stp = Math.min(40, Math.max(10, parseInt(s.stampSize, 10) || 13));
    const sig = window.nfeClampSigSize(s.sigSize);
    $('s-fontsize').value = fs; $('s-fontsize-val').textContent = fs;
    $('s-stampsize').value = stp; $('s-stampsize-val').textContent = stp;
    $('s-sigsize').value = sig; $('s-sigsize-val').textContent = sig;
    $('ws-code-display').textContent = getWs();
    renderQuickItems();
  };

  window.nfeShowStab = tabName => {
    root.querySelectorAll('.stabview').forEach(v => { v.style.display = 'none'; });
    root.querySelectorAll('.stab').forEach(b => b.classList.toggle('on', b.dataset.stab === tabName));
    $('stab-' + tabName).style.display = 'block';
    if (tabName === 'items') renderQuickItems();
    if (tabName === 'workspace') $('ws-code-display').textContent = getWs();
  };

  const readAndSave = () => {
    const s = window.nfeGetSettings();
    for (const [elId, key] of fields) s[key] = $(elId).value;
    s.fontSize = parseInt($('s-fontsize').value, 10) || 14;
    s.stampSize = parseInt($('s-stampsize').value, 10) || 13;
    s.sigSize = window.nfeClampSigSize($('s-sigsize').value);
    $('s-fontsize-val').textContent = s.fontSize;
    $('s-stampsize-val').textContent = s.stampSize;
    $('s-sigsize-val').textContent = s.sigSize;
    window.nfeSaveSettingsObj(s);
    onSettingsChange(s);
  };

  root.querySelector('.nfe-stabs').onclick = e => {
    const btn = e.target.closest('[data-stab]');
    if (btn) window.nfeShowStab(btn.dataset.stab);
  };
  for (const [elId] of fields) $(elId).oninput = readAndSave;
  $('s-fontsize').oninput = readAndSave;
  $('s-stampsize').oninput = readAndSave;
  $('s-sigsize').oninput = readAndSave;

  $('s-reset-btn').onclick = () => {
    if (!confirm('Reset all settings to defaults?')) return;
    const def = { ...window.NFE_DEFAULT_SETTINGS };
    window.nfeSaveSettingsObj(def);
    window.nfeRefreshSettingsUI();
    onSettingsChange(def);
    onToast('Settings reset to defaults');
  };

  $('qi-add-btn').onclick = () => {
    const name = $('qi-name').value.trim();
    const unit = $('qi-unit').value || 'Pcs';
    if (!name) { onToast('Enter an item name', true); return; }
    const cat = window.nfeGetQuickItems();
    if (cat.some(c => c.n.toLowerCase() === name.toLowerCase())) { onToast('Item already exists!', true); return; }
    cat.push({ n: name, u: unit, f: 0 });
    window.nfeSaveQuickItems(cat);
    $('qi-name').value = '';
    renderQuickItems();
    onQuickItemsChange(cat);
  };

  $('qi-list').onclick = e => {
    const btn = e.target.closest('[data-qi-del]');
    if (!btn) return;
    const i = Number(btn.dataset.qiDel);
    const cat = window.nfeGetQuickItems();
    if (!cat[i] || !confirm(`Remove "${cat[i].n}"?`)) return;
    cat.splice(i, 1);
    window.nfeSaveQuickItems(cat);
    renderQuickItems();
    onQuickItemsChange(cat);
  };

  $('qi-reset-btn').onclick = () => {
    if (!confirm('Reset quick items list to defaults?')) return;
    const def = JSON.parse(JSON.stringify(window.NFE_DEFAULT_CAT));
    window.nfeSaveQuickItems(def);
    renderQuickItems();
    onQuickItemsChange(def);
    onToast('Quick items reset');
  };

  const copyCode = () => {
    const code = getWs();
    if (!code) return;
    const hint = $('ws-copy-hint');
    const mark = () => {
      if (hint) hint.textContent = '✅ Copied!';
      setTimeout(() => { if (hint) hint.textContent = 'Tap to copy'; }, 2000);
      onToast('Workspace code copied: ' + code);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(mark).catch(() => onToast('Workspace code: ' + code));
    else onToast('Workspace code: ' + code);
  };
  $('ws-copy-card').onclick = copyCode;
  $('ws-copy-card').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyCode(); } };
  $('ws-copy-btn').onclick = copyCode;
  $('ws-leave-btn').onclick = () => {
    if (!confirm('Leave this workspace? You will need the code to rejoin.')) return;
    localStorage.removeItem('ws_code');
    location.href = './index.html';
  };

  window.nfeRefreshSettingsUI();
};
