javascript:(function(){
/*
=========================================================================
1. CLEANUP / RESET
Stops any old auto-refresh watchers and removes old styles/menus.
========================================================================= */
if(window._kObs) window._kObs.disconnect();
['kpi-style','kpi-theme-sel'].forEach(id=>{const el=document.getElementById(id);if(el)el.remove();});

/*
=========================================================================
2. COLOR THEMES (LIGHT, DARK, RED, GREEN, BLUE, PINK, ORANGE, YELLOW, CHRISTMAS)
========================================================================= */
const themes = [
  { name: 'Light',     bg: '#ffffff', card: '#ffffff', border: '#d0d0d0', title: '#111111', num: '#2b2b2b', bot: '#333333', sub: '#444444' },
  { name: 'Dark',      bg: '#121212', card: '#1e1e1e', border: '#333333', title: '#ffffff', num: '#e0e0e0', bot: '#bbbbbb', sub: '#999999' },
  { name: 'Red',       bg: '#2b0909', card: '#3d0e0e', border: '#661717', title: '#ff8a80', num: '#ffffff', bot: '#ffcdd2', sub: '#ff8a80' },
  { name: 'Green',     bg: '#082412', card: '#0e381d', border: '#1b5e32', title: '#69f0ae', num: '#ffffff', bot: '#c8e6c9', sub: '#69f0ae' },
  { name: 'Blue',      bg: '#0a192f', card: '#112240', border: '#233554', title: '#64ffda', num: '#ffffff', bot: '#bbdefb', sub: '#82b1ff' },
  { name: 'Pink',      bg: '#2c0b1e', card: '#42122d', border: '#6e1e4b', title: '#ff80ab', num: '#ffffff', bot: '#f8bbd0', sub: '#ff80ab' },
  { name: 'Orange',    bg: '#2b1405', card: '#401f09', border: '#6e350f', title: '#ffab40', num: '#ffffff', bot: '#ffe0b2', sub: '#ffab40' },
  { name: 'Yellow',    bg: '#262004', card: '#383008', border: '#61530e', title: '#ffd740', num: '#ffffff', bot: '#fff9c4', sub: '#ffd740' },
  { name: 'Christmas', bg: '#0b2916', card: '#113d21', border: '#b71c1c', title: '#ff5252', num: '#ffffff', bot: '#69f0ae', sub: '#ffd740' }
];

let tIdx = parseInt(localStorage.getItem('kpi_theme_idx') || '0', 10);
if(isNaN(tIdx) || tIdx >= themes.length) tIdx = 0;

/*
=========================================================================
3. VISUAL STYLING (CSS USING THEME VARIABLES)
========================================================================= */
const s = document.createElement('style');
s.id = 'kpi-style';
s.innerHTML = `
/* --- HIDE NORMAL WEBSITE MENUS, HEADERS & SIDEBARS --- */
header,nav,footer,h1,h2,h3,[class*="sidebar"],[class*="Sidebar"],[class*="nav"],[class*="Nav"],
[class*="header"],[class*="Header"],[class*="footer"],[class*="Footer"],.e-gridheader,colgroup,svg {
display:none!important;
}
main,[class*="content"],[class*="Content"],body,html {
margin:0!important; padding:0!important; left:0!important;
}

/* --- FULL-SCREEN OVERLAY & OUTER BACKGROUND COLOR --- */
#kpi-grid,.e-grid {
position:fixed!important; inset:0!important; width:100vw!important; height:100vh!important; z-index:99999!important;
background:var(--kpi-bg)!important;
}
.e-gridcontent,.e-content,.e-grid .e-table {
display:block!important; width:100%!important; height:100%!important; max-height:none!important; overflow:hidden!important; border:none!important; margin:0!important;
}

/* --- 2x2 GRID LAYOUT & LEFT/RIGHT COLUMN WIDTH SPLIT --- */
.e-grid tbody {
display:grid!important;
grid-template-columns: 1fr 1fr!important;
grid-template-rows: 1fr 1fr!important;
grid-auto-flow:column!important; width:100%!important; height:100%!important;
}

/* --- INDIVIDUAL BOX BORDERS & CARD BACKGROUND COLOR (INCLUDES SELECTED ROW OVERRIDE) --- */
.e-row,.e-altrow,.e-row:hover,.e-row .e-rowcell,.e-altrow .e-rowcell,.e-selectionbackground,.e-active {
background:var(--kpi-card)!important;
background-color:var(--kpi-card)!important;
}
.e-row,.e-altrow,.e-row:hover {
display:flex!important; align-items:center!important; justify-content:center!important;
width:100%!important; height:100%!important;
border:2px solid var(--kpi-border)!important;
box-sizing:border-box!important;
overflow:hidden!important;
}

/* --- HIDE UNUSED ROWS & COLUMNS --- */
.hide-other { display:none!important; }
.big-thermo { grid-column:1!important; }
.big-ats { grid-column:2!important; }
.big-thermo .e-rowcell:not(:nth-child(4)), .big-ats .e-rowcell:not(:nth-child(5)) { display:none!important; }

/* --- BIG CENTER NUMBERS --- */
.big-thermo .e-rowcell:nth-child(4), .big-ats .e-rowcell:nth-child(5) {
display:flex!important; flex-direction:column!important; align-items:center!important; justify-content:space-between!important;
width:100%!important; height:100%!important; max-height:none!important; line-height:0.82!important; overflow:hidden!important;
font-weight:bold!important; text-align:center!important; border:none!important; padding:1.5vh 0!important;
font-size: min(30vh, 21vw)!important;
color: var(--kpi-num)!important;
}

/* --- TOP HEADER ("Thermo1", "Thermo2", "ATS1", "ATS2") --- */
.kpi-lbl-top {
font-size: min(8.5vh, 6vw)!important;
font-weight:800!important; line-height:1.05!important;
color: var(--kpi-title)!important;
}

/* --- BOTTOM WORD ("Cases", "Pallets") --- */
.kpi-lbl-bot {
font-size: min(4.5vh, 3vw)!important;
font-weight:700!important; line-height:1.1!important;
color: var(--kpi-bot)!important;
}

/* --- SUB-NUMBERS IN PARENTHESES: "(5 pallets)" & "(3917 cases)" --- */
.kpi-sub {
font-size: 1.15em!important;
font-weight:700!important;
color: var(--kpi-sub)!important;
margin-left:0.25em!important;
}

/* --- FLOATING THEME DROPDOWN (BOTTOM-RIGHT CORNER, HIDDEN UNTIL HOVER) --- */
#kpi-theme-sel {
position:fixed!important; bottom:8px!important; right:8px!important; z-index:100000!important;
width:auto!important; max-width:135px!important;
padding:4px 8px!important; font-family:sans-serif!important; font-size:12px!important; font-weight:bold!important;
background:var(--kpi-card)!important; color:var(--kpi-title)!important;
border:1px solid var(--kpi-border)!important; border-radius:6px!important; cursor:pointer!important;
opacity:0.08!important; transition:opacity 0.2s!important; outline:none!important;
}
#kpi-theme-sel:hover, #kpi-theme-sel:focus { opacity:1!important; }
`;
document.head.appendChild(s);

/*
=========================================================================
4. THEME DROPDOWN MENU & LOGIC
========================================================================= */
const sel = document.createElement('select');
sel.id = 'kpi-theme-sel';
themes.forEach((t, i) => {
  const opt = document.createElement('option');
  opt.value = i;
  opt.textContent = t.name;
  sel.appendChild(opt);
});
document.body.appendChild(sel);

function applyTheme(idx){
  const t = themes[idx];
  const r = document.documentElement.style;
  r.setProperty('--kpi-bg', t.bg);
  r.setProperty('--kpi-card', t.card);
  r.setProperty('--kpi-border', t.border);
  r.setProperty('--kpi-title', t.title);
  r.setProperty('--kpi-num', t.num);
  r.setProperty('--kpi-bot', t.bot);
  r.setProperty('--kpi-sub', t.sub);
  sel.value = idx;
  localStorage.setItem('kpi_theme_idx', idx);
}

sel.onchange = () => {
  tIdx = parseInt(sel.value, 10);
  applyTheme(tIdx);
};
applyTheme(tIdx);

/*
=========================================================================
5. DATA EXTRACTION & AUTO-REFRESH WATCHER (JAVASCRIPT)
========================================================================= */
function run(){
document.querySelectorAll('.e-grid tbody tr').forEach(tr=>{
const txt=tr.innerText||'';
const m=txt.match(/\b(Thermo[12]|ATS[12])\b/i);
if(!m){tr.classList.add('hide-other');return;}
tr.classList.remove('hide-other');

const name=m[1];
const isThermo=/thermo/i.test(name);
tr.classList.toggle('big-thermo',isThermo);
tr.classList.toggle('big-ats',!isThermo);
tr.style.order=/1$/.test(name)?'1':'2';

const cell=tr.querySelector('.e-rowcell:nth-child('+(isThermo?4:5)+')');
const casesCell=tr.querySelector('.e-rowcell:nth-child(4)');
const palletsCell=tr.querySelector('.e-rowcell:nth-child(5)');
const casesVal=casesCell?casesCell.innerText.trim():'';
const palletsVal=palletsCell?palletsCell.innerText.trim():'';

if(cell&&!cell.querySelector('.kpi-lbl-top')){
const val=cell.innerText.trim();
const sub=isThermo
?(palletsVal?'<span class="kpi-sub">('+palletsVal+' pallets)</span>':'')
:(casesVal?'<span class="kpi-sub">('+casesVal+' cases)</span>':'');
cell.innerHTML='<span class="kpi-lbl-top">'+name+'</span><span>'+val+'</span><span class="kpi-lbl-bot">'+(isThermo?'Cases':'Pallets')+sub+'</span>';
}
});
}

run();
window._kObs=new MutationObserver(run);
window._kObs.observe(document.body,{childList:true,subtree:true});
})();

