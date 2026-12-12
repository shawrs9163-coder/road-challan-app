window.nfeEsc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.nfeLogo=(s,id,extra='')=>`<svg width="${s}" height="${s}" viewBox="0 0 120 120" style="${extra}"><circle cx="60" cy="60" r="58" fill="#14225a" stroke="#c9961a" stroke-width="3"/><circle cx="60" cy="60" r="37" fill="none" stroke="#c9961a" stroke-width="1.5"/><path id="${id}t" d="M15 60A45 45 0 0 1 105 60" fill="none"/><path id="${id}b" d="M8 60A52 52 0 0 0 112 60" fill="none"/><g fill="#f2c14e" font-size="9.5" font-weight="700" text-anchor="middle"><text><textPath href="#${id}t" startOffset="50%">NEW FRIENDS ELECTRIC</textPath></text><text><textPath href="#${id}b" startOffset="50%">BARRACKPORE</textPath></text></g><g fill="none" stroke="#f2c14e" stroke-width="3"><path d="M52 72V66C45 61 43 55 45 48C49 36 71 36 75 48C77 55 75 61 68 66V72Z"/><path d="M53 78H67M55 84H65M60 28V33M33 56H39M81 56H87M41 36L45 40M79 36L75 40"/></g></svg>`;
const td='border:1px solid #9a9fb5;padding:4px 8px;height:25px';
window.nfeTable=(heads,rows,foot='')=>`<table style="width:100%;border-collapse:collapse;margin-top:12px;font-size:13px;color:#111"><tr>${heads.map((h,i)=>`<th style="${td};color:#14225a;text-align:left;${heads.length==6?['width:34px','','width:64px'][i%3]:i==0?'width:48px':i==1?'':'width:90px'}">${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td style="${td}">${c}</td>`).join('')}</tr>`).join('')}${foot}</table>`;
window.nfeTd=td;
window.nfePaper=({s={},title,noLabel,no,date,body,leftSign,sigImg,stamp})=>{
  const e=nfeEsc, W='width:100%;border-collapse:collapse;border:0';
  const sign=(top,label)=>`<div style="height:60px;text-align:center;font:italic 22px cursive">${top}</div><div style="border-top:1.5px solid #333;text-align:center;font-size:12px;font-weight:700;padding-top:4px">${label}</div>`;
  return `<div style="background:#fff;color:#111;font-family:Arial,sans-serif;border:3px solid #14225a;outline:1.5px solid #c9961a;outline-offset:-9px;padding:24px;position:relative;text-align:left;line-height:1.5">
  ${nfeLogo(300,'w','position:absolute;left:calc(50% - 150px);top:38%;opacity:.06;pointer-events:none')}
  <table style="${W};border-bottom:3px solid #c9961a"><tr><td style="padding-bottom:10px;font-size:12px;color:#111">
  <div style="font-size:30px;font-weight:700;color:#14225a;line-height:1.15">${e(s.name||'New Friends Electric')}</div><b style="font-size:14px">${e(s.sub||'(R.G. Group)')}</b><br>Trade Reg No.: ${e(s.reg||'1774')} | Electrical License No: ${e(s.lic||'2022176510574')}<br>${e(s.desc||'Digital Lighting Gate, Digital Lighting, Name Plate Board & All Types of Electrical Decoration Light.')}<br>${e(s.addr||'Bas Bagan, Kolkata, Teleni Para, West Bengal 700121')}<br><b>Ph: ${e(s.phone||'9143190892 / 9831470370')}</b></td><td style="width:100px;text-align:right;vertical-align:middle">${nfeLogo(95,'h')}</td></tr></table>
  <table style="${W};margin:12px 0;font-size:13px;color:#111"><tr><td style="width:30%">${noLabel}<br><b>${e(no)}</b></td><td style="text-align:center;font-size:23px;font-weight:700;color:#8a6408">${e(title)}</td><td style="width:30%;text-align:right">Date<br><b>${e(date)}</b></td></tr></table>
  ${body}
  <table style="${W};margin-top:36px;color:#111"><tr><td style="width:38%;vertical-align:bottom">${sign('',leftSign)}</td><td></td><td style="width:38%;vertical-align:bottom">${sign(sigImg?`<img src="${sigImg}" style="max-width:100%;max-height:60px">`:e(s.signame||'Rakesh Shaw'),'Authorized Signatory<br>'+e((s.name||'New Friends Electric').toUpperCase()))}</td></tr></table>
  ${stamp?`<div style="text-align:center;margin-top:12px;color:#b00000;font-weight:700;font-size:13px">${e(stamp)}</div>`:''}</div>`;
};

// draggable divider between the form and the preview (desktop only)
addEventListener('DOMContentLoaded',()=>{
  const left=document.querySelector('.editor')||document.querySelector('aside');
  if(!left) return;
  const box=left.parentElement;
  const set=w=>{w=Math.max(300,Math.min(w,innerWidth*0.65));box.style.setProperty('--left',w+'px');return w;};
  const css=document.createElement('style');
  css.textContent='@media screen and (min-width:781px){#v-create.active,main{grid-template-columns:var(--left,390px) 6px 1fr!important}.split{cursor:col-resize;background:#2a3050;touch-action:none}.split:hover{background:#00c6ff}}@media print,(max-width:780px){.split{display:none!important}}';
  document.head.appendChild(css);
  const bar=document.createElement('div');bar.className='split no';bar.title='Drag to resize';
  left.after(bar);
  try{const w=+localStorage.getItem('nfe_split');if(w)set(w);}catch(e){}
  bar.onpointerdown=e=>{e.preventDefault();bar.setPointerCapture(e.pointerId);
    bar.onpointermove=m=>{const w=set(m.clientX-box.getBoundingClientRect().left);try{localStorage.setItem('nfe_split',w)}catch(x){}};};
  bar.onpointerup=bar.onpointercancel=()=>bar.onpointermove=null;
});
