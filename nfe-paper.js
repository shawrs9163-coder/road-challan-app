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
  } catch (e) {}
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

window.nfePaper=({s={},title,noLabel,no,date,body,leftSign,sigImg,sigSize,stamp})=>{
  const e=nfeEsc, c=nfeColor, W='width:100%;border-collapse:collapse;border:0';
  const hdrCol=c(s.cHeader,'#14225a');
  const ttlCol=c(s.cTitle,'#8a6408');
  const stpCol=c(s.cStamp,'#b00000');
  const stpSize=Math.min(40,Math.max(10,parseInt(s.stampSize,10)||13));
  const sigH=window.nfeClampSigSize(sigSize??s.sigSize);
  const brand=s.name||'New Friends Electric';
  const sign=(top,label)=>`<div class="nfe-sign-top" style="min-height:${sigImg?sigH:54}px;display:flex;align-items:flex-end;justify-content:center;text-align:center;font:italic 22px cursive">${top}</div><div style="border-top:1.5px solid #333;text-align:center;font-size:12px;font-weight:700;padding-top:4px">${label}</div>`;
  const stampHtml=stamp?String(stamp).split(/\r?\n/).map(line=>e(line)).join('<br>'):'';
  return `<div class="nfe-doc" style="--nfe-hdr:${hdrCol};color-scheme:light;background:#fff;color:#111;font-family:Arial,'Noto Sans',sans-serif;border:3px solid ${hdrCol};outline:1.5px solid #c9961a;outline-offset:-9px;padding:24px;position:relative;text-align:left;line-height:1.5;max-width:100%;overflow:hidden">
  ${nfeLogo(300, 'w', 'position:absolute;left:calc(50% - 150px);top:38%;opacity:.06;pointer-events:none', brand, hdrCol)}
  <table style="${W};border-bottom:3px solid #c9961a"><tr><td style="padding-bottom:10px;font-size:12px;color:#111">
  <div class="nfe-co-name" style="font-size:30px;font-weight:700;color:${hdrCol};line-height:1.15">${e(brand)}</div><b style="font-size:14px">${e(s.sub || '(R.G. Group)')}</b><br>Trade Reg No.: ${e(s.reg || '1774')} | Electrical License No: ${e(s.lic || '2022176510574')}<br>${e(s.desc || 'Digital Lighting Gate, Digital Lighting, Name Plate Board & All Types of Electrical Decoration Light.')}<br>${e(s.addr || 'Bas Bagan, Kolkata, Teleni Para, West Bengal 700121')}<br><b>Ph: ${e(s.phone || '9143190892 / 9831470370')}</b></td><td class="nfe-seal" style="width:100px;text-align:right;vertical-align:middle">${nfeLogo(95, 'h', '', brand, hdrCol)}</td></tr></table>
  <table class="nfe-meta-row" style="${W};margin:12px 0;font-size:13px;color:#111"><tr><td style="width:30%">${e(noLabel)}<br><b>${e(no)}</b></td><td class="nfe-meta-title" style="text-align:center;font-size:23px;font-weight:700;color:${ttlCol}">${e(title)}</td><td style="width:30%;text-align:right">Date<br><b>${e(date)}</b></td></tr></table>
  ${body}
  <table style="${W};margin-top:32px;color:#111"><tr><td style="width:42%;vertical-align:bottom">${sign('',leftSign)}</td><td></td><td style="width:42%;vertical-align:bottom">${sign(sigImg?`<img src="${sigImg}" alt="Signature" style="height:${sigH}px;width:auto;max-width:100%;object-fit:contain;object-position:center bottom;display:block">`:`<span>${e(s.signame||'Rakesh Shaw')}</span>`,'Authorized Signatory<br>'+e(brand.toUpperCase()))}</td></tr></table>
  ${stampHtml?`<div style="text-align:center;margin-top:12px;color:${stpCol};font-weight:700;font-size:${stpSize}px;line-height:1.35">${stampHtml}</div>`:''}</div>`;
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
