// Shared by the home page and every subject page: language, day/dark mode, the place last read.
const $=i=>document.getElementById(i);
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
let L=store.get('phys-lang')==='ko'?'ko':'en';
const HOUSE='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 10l8-7 8 7M4.5 8.5V17h11V8.5"/></svg>';
const SITE={en:'Jayden & Mayson Study',ko:'Jayden & Mayson Study'},MODE={en:{light:'Dark mode',dark:'Day mode'},ko:{light:'다크 모드',dark:'데이 모드'}};
const mode=()=>document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
// "physics/#c2-3": the section last opened, in any subject
const last=()=>store.get('study-last')||(store.get('phys-last')?'physics/#'+store.get('phys-last'):'');
function bar(){document.documentElement.lang=L;
 document.querySelectorAll('#lang span').forEach(s=>s.classList.toggle('on',s.dataset.l===L));
 const m=MODE[L][mode()];$('theme').innerHTML=(mode()==='dark'?'☀':'☾')+`<i class="lg"> ${m}</i>`;$('theme').setAttribute('aria-label',m)}
function start(draw){
 $('theme').onclick=()=>{const n=mode()==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('phys-theme',n);bar()};
 $('lang').onclick=()=>{L=L==='en'?'ko':'en';store.set('phys-lang',L);bar();draw()};
 addEventListener('pageshow',e=>{if(!e.persisted)return;L=store.get('phys-lang')==='ko'?'ko':'en';const t=store.get('phys-theme');if(t)document.documentElement.dataset.theme=t;bar();draw()});
 bar();draw()}
const scene=s=>`<svg class="scene" viewBox="0 0 320 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${s.picture}</svg>`;
