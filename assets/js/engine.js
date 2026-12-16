/*! AK Campaign — moteur de composition Ziarra 2027.
 * Copie VERBATIM de segments d’AK Campaign Studio PRO, version stable 1797315949-2cd8.
 * Source : index.html sha256 7ca8d28e090bf0b69ccd071bcf3dfaca301129f7526423313df2917b630f6e2f.
 * Ne pas modifier à la main : toute évolution doit venir de la version PRO validée. */

/* ===== segment : données → point d’entrée Render (sans l’interface) — lignes 412–1014 de la source, sha256 d5dad87ba144d63e ===== */
/* ================= données ================= */
const FORMATS = {
  story:{label:'Story HD',w:1080,h:1920}, story4k:{label:'Story UHD',w:2160,h:3840}, feed:{label:'Feed 4:5',w:1080,h:1350},
  square:{label:'Carré',w:1080,h:1080}, land:{label:'Paysage',w:1920,h:1080}, land4k:{label:'Paysage 4K',w:3840,h:2160}, a3:{label:'A3 300 ppp',w:3579,h:5031}
};
const FMT_NOTES = { a3:'A3 297 × 420 mm + 3 mm de fond perdu par côté, soit 3579 × 5031 px pour 300 ppp. Fichier RVB (sRGB) : la conversion CMJN / PDF-X se fait en prépresse.' };
const IVORY = '#F7F3E8';
const COLOR_LABELS = [
  ['bg','Fond principal'],['bg2','Fond secondaire (bords)'],['identity','Identité (Ziarra annuelle)'],['date','Date'],['headline','Accroche'],
  ['firstName','Prénom'],['lastName','Nom'],['city','Ville'],['arch','Arche et médaillon'],['badge','Badge'],['accent','Motif, filets, pictos'],
  ['band','Bandeau'],['bandText','Texte du bandeau'],['inst','Institution et contact'],['instText','Textes institutionnels']
];
const PRESETS = {
  ivory:{ name:'Heritage Ivory Edition — Ziarra 2027', relief:false, pattern:4, venueMode:'fondu', badge:true, heritage:true, credit:true,
    C:{bg:'#063D2E',bg2:'#04291F',identity:'#F7F3E8',date:'#F7F3E8',headline:'#F7F3E8',firstName:'#F7F3E8',lastName:'#F7F3E8',city:'#F7F3E8',arch:'#C8A96B',badge:'#C8A96B',accent:'#C8A96B',band:'#C8A96B',bandText:'#04291F',inst:'#063D2E',instText:'#3B4A42'} },
  champagne:{ name:'Or champagne', relief:true, pattern:4, venueMode:'fondu', badge:true, heritage:true, credit:true,
    C:{bg:'#063D2E',bg2:'#04291F',identity:'#C8A96B',date:'#F7F3E8',headline:'#C8A96B',firstName:'#F7F3E8',lastName:'#C8A96B',city:'#F7F3E8',arch:'#C8A96B',badge:'#C8A96B',accent:'#C8A96B',band:'#C8A96B',bandText:'#04291F',inst:'#063D2E',instText:'#3B4A42'} }
};
const PRESET_KEYS = ['relief','pattern','venueMode','badge','heritage','credit'];
const DEF = {
  v:4, preset:'ivory',
  FIRST_NAME:'PRÉNOM', LAST_NAME:'NOM', CITY:'Ville',
  MAIN_HEADLINE:"J'Y SERAI !", EVENT_NAME:'ZIARRA ANNUELLE', EVENT_SUBTITLE:'JOURNÉE DU SAINT CORAN',
  EVENT_EDITION:'33ᵉ ÉDITION', EDITION_OK:false, EVENT_DATE:'2027-01-31', EVENT_TIME:'', EVENT_STATUS:'avenir',
  EVENT_LOCATION:'Saint-Louis, Pikine Sor Daga', ADDRESS:'Rue Serigne Mor Diop Ndar',
  INSTITUTION:'DAARA SERIGNE MOR DIOP NDAR', ORGANIZER_NAME:'Association des ressortissants du Daara Serigne Mor Diop',
  ESTABLISHMENT:'Institut Islamique Tayssiroul Assir', CONTACT:'77 667 14 45',
  ARABIC_1:'جمعية خريجي المعهد الإسلامي تيسير العسير', ARABIC_2:'(دار سرين مور جوب اندر)',
  C:{...PRESETS.ivory.C}, relief:false, pattern:4, venueSrc:'mosquee', venueMode:'fondu', layers:null,
  zoom:1, offX:0, offY:0.04, rot:0, vz:1, vx:0, vy:0, hz:1, hx:0, hy:0, cropOv:{}, jq:0.92, fmt:'story'
};
const TEXT_KEYS = ['FIRST_NAME','LAST_NAME','CITY','MAIN_HEADLINE','EVENT_NAME','EVENT_SUBTITLE','EVENT_EDITION','EVENT_DATE','EVENT_TIME','EVENT_STATUS','EVENT_LOCATION','ADDRESS','INSTITUTION','ORGANIZER_NAME','ESTABLISHMENT','CONTACT','ARABIC_1','ARABIC_2','venueSrc','venueMode'];
const BOOL_KEYS = ['EDITION_OK','relief'];
const LAYER_TOGGLES = { badge:'badge', heritage:'heritage', credit:'creditLogo' };
const NUM_KEYS = ['zoom','offX','offY','rot','pattern','vz','vx','vy','hz','hx','hy'];

/* ================= DATA MODEL — schéma 5 : Project ▸ Scene ▸ Layers, Assets, Template, BrandKit, ExportSettings, HistoryState ================= */
const SCHEMA = 7;
const uuid = () => (crypto && crypto.randomUUID ? crypto.randomUUID() : 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
const BRAND_KEYS = ['INSTITUTION','ORGANIZER_NAME','ESTABLISHMENT','CONTACT','ADDRESS','ARABIC_1','ARABIC_2'];
const BUNDLE_ASSETS = [
  { id:'asset-heritage', role:'heritage', path:'portrait_patrimonial.jpg', name:'Portrait patrimonial — Serigne Mor Diop', mime:'image/jpeg' },
  { id:'asset-logo-institut', role:'eventLogo', path:'logo_institut.png', name:'Logo officiel — Institut Islamique Tayssiroul Assir', mime:'image/png' },
  { id:'asset-logo-akh', role:'credit', path:'logo_akh.png', name:'Logo — Al Khadimiyyah TV', mime:'image/png' },
  { id:'asset-mosquee', role:'mosquee', path:'mosquee.jpg', name:'Mosquée du Daara', mime:'image/jpeg' },
  { id:'asset-mosquee-cut', role:'mosqueeCut', path:'mosquee_detouree.png', name:'Mosquée du Daara (détourée)', mime:'image/png' },
  { id:'asset-institut', role:'institut', path:'institut.jpg', name:'Institut Tayssiroul Assir', mime:'image/jpeg' }
];
const TEMPLATES = [
  { id:'tpl-jyserai', name:'J’Y SERAI !', headline:"J'Y SERAI !", status:'actif' }, { id:'tpl-jyetais', name:'J’Y ÉTAIS !', headline:"J'Y ÉTAIS !", status:'4D' },
  { id:'tpl-jeparticipe', name:'JE PARTICIPE !', headline:'JE PARTICIPE !', status:'4D' }, { id:'tpl-jesoutiens', name:'JE SOUTIENS !', headline:'JE SOUTIENS !', status:'4D' },
  { id:'tpl-invitation', name:'Invitation officielle', status:'4D' }, { id:'tpl-remerciements', name:'Remerciements', status:'4D' },
  { id:'tpl-compte', name:'Compte à rebours', status:'4D' }, { id:'tpl-libre', name:'Modèle libre', status:'4D' }
];
const defaultBrandKit = () => ({ id:'bk-ziarra-2027', name:'Daara Serigne Mor Diop Ndar — Ziarra 2027', version:1,
  identity:Object.fromEntries(BRAND_KEYS.map(k => [k, DEF[k]])),
  palette:{ primary:['#063D2E','#04291F'], secondary:['#C8A96B','#F7F3E8'] },
  fonts:{ titles:'Montserrat', names:'Cinzel', arabic:['Cairo','Reem Kufi'] },
  logos:['asset-logo-institut'], credits:{ designer:'Al Khadimiyyah TV', assetRef:'asset-logo-akh' }, legal:'' });
const defaultExport = () => ({ id:'exp-default', jpegQuality:0.92, colorSpace:'sRGB', formats:Object.keys(FORMATS),
  fileNamePattern:'ziarra2027-{nom}-{format}-{w}x{h}', a3:{ trimMm:[297,420], bleedMm:3, ppi:300 } });
const bundleRegistry = () => Object.fromEntries(BUNDLE_ASSETS.map(a => [a.id, Object.assign({}, a, { source:'bundle', persisted:true })]));
function newProject(scene) {
  const now = new Date().toISOString();
  return { schema:SCHEMA, id:'prj-' + uuid(), name:'Ziarra 2027 — J’y serai', createdAt:now, updatedAt:now,
    templateId:'tpl-jyserai', brandKitId:'bk-ziarra-2027', scene, brandKit:defaultBrandKit(), assets:bundleRegistry(),
    exportSettings:defaultExport(), history:{ limit:60, persisted:false } };
}
function normalizeProject(P) {
  P.schema = SCHEMA; delete P.schemaReal; P.id = P.id || 'prj-' + uuid(); P.templateId = P.templateId || 'tpl-jyserai'; P.status = ['active','archived','trash'].includes(P.status) ? P.status : 'active'; P.rev = +P.rev || 0; P.createdAt = P.createdAt || new Date().toISOString(); P.updatedAt = P.updatedAt || P.createdAt;
  P.brandKit = Object.assign(defaultBrandKit(), P.brandKit || {}); P.brandKit.identity = Object.assign(defaultBrandKit().identity, (P.brandKit || {}).identity || {});
  P.brandKitId = P.brandKit.id; P.exportSettings = Object.assign(defaultExport(), P.exportSettings || {});
  P.assets = Object.assign(bundleRegistry(), P.assets || {}); for (const a of BUNDLE_ASSETS) P.assets[a.id] = Object.assign({}, P.assets[a.id], a, { source:'bundle', persisted:true });
  P.history = { limit:60, persisted:false };
  for (const a of Object.values(P.assets)) if (a.source === 'session' || a.source === 'import') { a.source = 'import'; if (!('stored' in a)) a.stored = false; a.persisted = !!a.stored; }
  if (!P.scene.cropOv || typeof P.scene.cropOv !== 'object') P.scene.cropOv = {};
  for (const k in DEF) if (!(k in P.scene) && !BRAND_KEYS.includes(k) && !['v','jq'].includes(k)) P.scene[k] = clone(DEF[k]);
  for (const k in DEF.C) if (!isHex(P.scene.C[k])) P.scene.C[k] = DEF.C[k];
  return P;
}
function splitScene(scene, P) {
  for (const k of BRAND_KEYS) { if (k in scene) P.brandKit.identity[k] = scene[k]; delete scene[k]; }
  if ('jq' in scene) { P.exportSettings.jpegQuality = +scene.jq || 0.92; delete scene.jq; }
  for (const k of ['badge','heritage','credit','v']) delete scene[k];
  scene.id = scene.id || 'scn-' + uuid();
}
let PROJ = null, loadedProj = null, fromSchema = 0;
const D = (k) => BRAND_KEYS.includes(k) ? PROJ.brandKit.identity[k] : S[k];
const setD = (k, v) => { if (BRAND_KEYS.includes(k)) PROJ.brandKit.identity[k] = v; else S[k] = v; };
function setScene(sc) { S = sc; if (PROJ) PROJ.scene = sc; }
const snap = () => JSON.stringify({ s:S, b:PROJ.brandKit });

const LS = 'akcs-ziarra-v2', LS_PRE = 'akcs-presets', LS_BAK = 'akcs-ziarra-v2-backup-v2', LS_RP3 = 'akcs-restore-point-v3';
const clone = (o) => JSON.parse(JSON.stringify(o));
const hex2 = (h) => { h = (h || '#000000').replace('#',''); return [0,2,4].map(i => parseInt(h.substr(i,2),16) || 0); };
const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v || '');

/* ---------- migration non destructive ---------- */
function hexMix(a, b, t) { const A = hex2(a), B = hex2(b); return '#' + A.map((v,i) => Math.round(v + (B[i]-v)*t).toString(16).padStart(2,'0')).join(''); }
function migrate(saved) {
  const s = Object.assign(clone(DEF), {});
  for (const k in DEF) if (k in saved && k !== 'C') s[k] = saved[k];
  if (saved.C && typeof saved.C === 'object') { for (const k in DEF.C) if (isHex(saved.C[k])) s.C[k] = saved.C[k]; return { s, migrated:false }; }
  const P = isHex(saved.BRAND_PRIMARY_COLOR) ? saved.BRAND_PRIMARY_COLOR : '#063D2E', G = isHex(saved.BRAND_SECONDARY_COLOR) ? saved.BRAND_SECONDARY_COLOR : '#C8A96B';
  s.C = { bg:P, bg2:hexMix(P,'#04291F',0.85), identity:G, date:IVORY, headline:G, firstName:IVORY, lastName:G, city:IVORY, arch:G, badge:G, accent:G, band:G, bandText:hexMix(P,'#000000',0.15), inst:P, instText:hexMix(G,'#000000',0.42) };
  s.relief = true; s.preset = 'migre';
  return { s, migrated:true };
}
let userPresets = {};
try { userPresets = JSON.parse(localStorage.getItem(LS_PRE) || '{}') || {}; } catch (e) { userPresets = {}; }
let S = clone(DEF), migratedNote = '', legacy = null;
const SIGK = 'akcs-ls-sig';
function sigOf(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16) + ':' + str.length; }
let LS_RAW = null, LS_EXTERNAL = false; try { LS_RAW = localStorage.getItem(LS); LS_EXTERNAL = !!LS_RAW && localStorage.getItem(SIGK) !== sigOf(LS_RAW); } catch (e) {}
try {
  const raw = localStorage.getItem(LS);
  if (raw) {
    const saved = JSON.parse(raw);
    if (saved && saved.schema === 6 && saved.scene && LS_EXTERNAL) { try { if (!localStorage.getItem('akcs-restore-point-v6')) localStorage.setItem('akcs-restore-point-v6', JSON.stringify({ at:new Date().toISOString(), state:raw, presets:localStorage.getItem(LS_PRE) })); } catch (e) {} }
    if (saved && [5, 6, 7].includes(saved.schema) && saved.scene) { if (saved.schema === 5) { try { if (!localStorage.getItem('akcs-restore-point-v5')) localStorage.setItem('akcs-restore-point-v5', JSON.stringify({ at:new Date().toISOString(), state:raw, presets:localStorage.getItem(LS_PRE) })); } catch (e) {} fromSchema = 5; } loadedProj = saved; S = saved.scene; throw 'v5'; }
    const r = migrate(saved); S = r.s;
    if (saved.v === 4 && Array.isArray(saved.layers)) { S.layers = saved.layers; try { if (!localStorage.getItem('akcs-restore-point-v4')) localStorage.setItem('akcs-restore-point-v4', JSON.stringify({ at:new Date().toISOString(), state:raw, presets:localStorage.getItem(LS_PRE) })); } catch (e) {} }
    legacy = { badge:saved.badge, heritage:saved.heritage, credit:saved.credit, v:saved.v || 2 };
    if (!Array.isArray(saved.layers)) { try { if (!localStorage.getItem(LS_RP3)) localStorage.setItem(LS_RP3, JSON.stringify({ at:new Date().toISOString(), state:raw, presets:localStorage.getItem(LS_PRE) })); } catch (e) {} }
    if (r.migrated) {
      try { if (!localStorage.getItem(LS_BAK)) localStorage.setItem(LS_BAK, raw); } catch (e) {}
      const name = 'Réglages validés (migrés)';
      userPresets.migre = { name, C:clone(S.C), relief:S.relief, pattern:S.pattern, venueMode:S.venueMode, badge:saved.badge !== false, heritage:saved.heritage !== false, credit:saved.credit !== false };
      try { localStorage.setItem(LS_PRE, JSON.stringify(userPresets)); } catch (e) {}
      migratedNote = 'Vos réglages précédents ont été repris à l’identique et enregistrés dans le preset « ' + name + ' ».';
    }
  }
} catch (e) {}
let ROLLBACK = false, AUTOSAVE_HOOK = null;
/* copie de compatibilité : même contenu, étiquetée schéma 6 pour rester lisible par la version 4B */
const mirrorJSON = () => { const o = JSON.parse(JSON.stringify(PROJ)); o.schema = 6; o.schemaReal = SCHEMA; return JSON.stringify(o); };
let lastSaved = '';
let EXT_WARNED = false;
const save = (manual) => { if (!PROJ || ROLLBACK) return false; try { PROJ.updatedAt = new Date().toISOString(); PROJ.history.size = past.length; const j = mirrorJSON();
    /* une autre version de l'application (ou un autre outil) a écrit la copie de compatibilité : on ne l'écrase pas, elle sera reprise sans perte au prochain chargement */
    let ext = false; try { const prev = localStorage.getItem(LS); ext = !!prev && prev !== lastSaved && localStorage.getItem(SIGK) !== sigOf(prev); } catch (er) {}
    if (ext) { if (!EXT_WARNED) { EXT_WARNED = true; toast('Données écrites par une autre version détectées : elles seront reprises sans perte au prochain chargement (votre travail reste enregistré dans Mes projets).', true); } }
    else { localStorage.setItem(LS, j); try { localStorage.setItem(SIGK, sigOf(j)); } catch (er) {} lastSaved = j; } if (AUTOSAVE_HOOK) AUTOSAVE_HOOK(manual); return true; } catch (e) { if (manual) toast('Enregistrement impossible dans ce navigateur.', true); return false; } };

/* ================= images ================= */
const IMG = {}, META = {};
const ASSETS = { heritage:'portrait_patrimonial.jpg', eventLogo:'logo_institut.png', credit:'logo_akh.png', mosquee:'mosquee.jpg', mosqueeCut:'mosquee_detouree.png', institut:'institut.jpg' };
const loadImg = (src) => new Promise((res) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

/* ================= couleurs ================= */
const mix = (a, b, t) => { const A = hex2(a), B = hex2(b); return 'rgb(' + A.map((v,i) => Math.round(v + (B[i]-v)*t)).join(',') + ')'; };
const rgba = (h, a) => { const c = hex2(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
const C = () => S.C;
function relief(ctx, y, size, col) {
  const g = ctx.createLinearGradient(0, y - size*0.8, 0, y + size*0.05);
  g.addColorStop(0, mix(col, '#F1DDA8', 0.5)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, '#5A4220', 0.32)); return g;
}
const titleFill = (ctx, y, col) => S.relief ? (s) => relief(ctx, y, s, col) : col;

/* ================= dates ================= */
const JOURS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'], JABR = ['DIM.','LUN.','MAR.','MER.','JEU.','VEN.','SAM.'];
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const parseD = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2]-1, +m[3]) : null; };
function lead() { const d = parseD(S.EVENT_DATE); if (!d) return ''; const j = JOURS[d.getDay()]; return j[0].toUpperCase() + j.slice(1) + ' ' + (d.getDate() === 1 ? '1er' : d.getDate()) + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear() + ','; }
function bandText() {
  if (S.EVENT_STATUS === 'reporte') return 'ÉVÉNEMENT REPORTÉ · ' + S.EVENT_LOCATION.toUpperCase();
  if (S.EVENT_STATUS === 'annule') return 'ÉVÉNEMENT ANNULÉ';
  const d = parseD(S.EVENT_DATE), p = [];
  if (d) p.push(JABR[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()].toUpperCase() + ' ' + d.getFullYear());
  if (S.EVENT_TIME && S.EVENT_TIME.trim()) p.push(S.EVENT_TIME.replace(':','H'));
  if (S.EVENT_LOCATION) p.push(S.EVENT_LOCATION.toUpperCase());
  return p.join('  •  ');
}
const headline = () => (S.EVENT_STATUS === 'termine' && S.MAIN_HEADLINE.trim().toUpperCase() === "J'Y SERAI !") ? "J'Y ÉTAIS !" : S.MAIN_HEADLINE;
const idLine2 = () => [S.EVENT_SUBTITLE, S.EDITION_OK ? S.EVENT_EDITION : ''].filter(x => x && x.trim()).join(' · ').toUpperCase();

/* ================= RENDER ENGINE — texte ================= */
let Q = null, KEY = null, U = 1, HIT = null;
const rec = (key, bbox, fn) => { if (Q) Q.push({ key, bbox, fn }); };
const AR_RE = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
function measure(ctx, t, ls) { let w = 0; for (const ch of gsplit(t)) w += ctx.measureText(ch).width; return w + ls * Math.max(0, gsplit(t).length - 1); }
function txtM(ctx, t, o) {
  { const ty = TYPO && TYPO[o.key || KEY]; if (ty) o = mergeTypo(o, ty, t); }
  if (AR_RE.test(t) && !o.rtl && !o.noAuto) o = Object.assign({}, o, { rtl:true, fam:/Cairo|Reem/.test(o.fam || '') ? o.fam : 'Cairo', weight:Math.min(o.weight || 700, 700) });
  const weight = o.weight || 700, fam = o.fam || 'Montserrat';
  let size = o.size; const lsEm = o.rtl ? 0 : (o.ls || 0), min = o.min || size*0.35;
  const setF = () => { ctx.font = `${weight} ${size}px ${fam}`; };
  setF(); ctx.direction = o.rtl ? 'rtl' : 'ltr';
  let w = lsEm ? measure(ctx, t, lsEm*size) : ctx.measureText(t).width;
  while (o.maxW && w > o.maxW && size > min) { size *= 0.96; setF(); w = lsEm ? measure(ctx, t, lsEm*size) : ctx.measureText(t).width; }
  ctx.direction = 'ltr';
  return { o, weight, fam, size, lsEm, w };
}
function txtD(ctx, t, x, y, m) {
  const { o, weight, fam, size, lsEm, w } = m;
  ctx.font = `${weight} ${size}px ${fam}`; ctx.direction = o.rtl ? 'rtl' : 'ltr';
  ctx.fillStyle = typeof o.fill === 'function' ? o.fill(size) : o.fill;
  const align = o.align || 'center', sx = align === 'center' ? x - w/2 : align === 'right' ? x - w : x;
  ctx.textBaseline = 'alphabetic';
  if (o.rtl) { ctx.textAlign = 'right'; ctx.fillText(t, sx + w, y); ctx.textAlign = 'left'; ctx.direction = 'ltr'; }
  else if (!lsEm) { ctx.textAlign = 'left'; ctx.fillText(t, sx, y); }
  else { ctx.textAlign = 'left'; let px = sx; for (const ch of gsplit(t)) { ctx.fillText(ch, px, y); px += ctx.measureText(ch).width + lsEm*size; } }
}
function txt(ctx, t, x, y, o) {
  if (!t) return { size:0, w:0 };
  const m = txtM(ctx, t, o), al = m.o.align || 'center', sx = al === 'center' ? x - m.w/2 : al === 'right' ? x - m.w : x;
  rec(o.key || KEY, { x:sx, y:y - m.size*0.85, w:m.w, h:m.size*1.08 }, () => txtD(ctx, t, x, y, m));
  return { size:m.size, w:m.w };
}
const txtNow = (ctx, t, x, y, o) => { if (t) txtD(ctx, t, x, y, txtM(ctx, t, o)); };

/* ================= RENDER ENGINE — éléments ================= */
function bg(ctx, W, H, u) {
  rec('background', { x:0, y:0, w:W, h:H }, () => {
    const g = ctx.createRadialGradient(W*0.5, H*0.34, 0, W*0.5, H*0.34, Math.max(W, H)*0.78);
    g.addColorStop(0, mix(C().bg, '#2f7f5f', 0.2)); g.addColorStop(0.55, C().bg); g.addColorStop(1, C().bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  });
  const op = (+S.pattern || 0)/100; if (op <= 0) return;
  rec('pattern', { x:0, y:0, w:W, h:H }, () => {
    const t = Math.max(8, Math.round(120*u)), tk = t + '|' + C().accent + '|' + Math.max(1, 1.6*u), hit = TILE.get(tk);
    if (hit) { ctx.save(); ctx.globalAlpha *= op; ctx.fillStyle = ctx.createPattern(hit, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    const c = document.createElement('canvas'); c.width = c.height = t; const p = c.getContext('2d'); if (TILE.size > 6) TILE.clear(); TILE.set(tk, c);
    p.strokeStyle = C().accent; p.lineWidth = Math.max(1, 1.6*u);
    const m = t/2, r = t*0.3;
    p.strokeRect(m - r*0.72, m - r*0.72, r*1.44, r*1.44);
    p.save(); p.translate(m, m); p.rotate(Math.PI/4); p.strokeRect(-r*0.72, -r*0.72, r*1.44, r*1.44); p.restore();
    p.beginPath(); p.arc(m, m, r*0.42, 0, Math.PI*2); p.stroke();
    for (const [a, b] of [[0,0],[t,0],[0,t],[t,t]]) { p.beginPath(); p.arc(a, b, r*0.42, 0, Math.PI*2); p.stroke(); }
    ctx.save(); ctx.globalAlpha *= op; ctx.fillStyle = ctx.createPattern(c, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  });
}
function star(ctx, cx, cy, R) {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) { const a = -Math.PI/2 + i*Math.PI/8, rr = i % 2 ? R*0.42 : R; ctx.lineTo(cx + Math.cos(a)*rr, cy + Math.sin(a)*rr); }
  ctx.closePath(); ctx.fillStyle = relief(ctx, cy + R, R*2, C().arch); ctx.fill();
}
function archPath(ctx, x, y, w, h, close) { const r = w/2; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + r); ctx.arc(x + r, y + r, r, Math.PI, 0); ctx.lineTo(x + w, y + h); if (close) ctx.closePath(); }
function placeholder(ctx, x, y, w, h) {
  ctx.save(); ctx.fillStyle = rgba(IVORY, 0.12); const cx = x + w/2;
  ctx.beginPath(); ctx.arc(cx, y + h*0.42, w*0.17, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, y + h*0.98, w*0.36, h*0.3, 0, Math.PI, 0); ctx.fill(); ctx.restore();
  txtNow(ctx, 'VOTRE PHOTO', cx, y + h*0.66, { size:w*0.055, weight:700, ls:0.2, fill:rgba(IVORY, 0.55) });
}
function arch(ctx, A) {
  const { x, y, w, h } = A, P = C().bg, off = w*0.028;
  rec('photo', { x, y, w, h }, () => {
    ctx.save(); archPath(ctx, x, y, w, h, true); ctx.clip();
    const g = ctx.createRadialGradient(x + w/2, y + h*0.35, 0, x + w/2, y + h*0.35, h*0.8);
    g.addColorStop(0, mix(P, '#3c9a72', 0.26)); g.addColorStop(1, mix(P, C().bg2, 0.7));
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    const im = IMG.photo;
    if (im) {
      const s0 = Math.max(w / im.width, h / im.height) * S.zoom, iw = im.width*s0, ih = im.height*s0;
      const px = x + (w - iw)/2 + S.offX*w, py = y + S.offY*h;
      if (S.rot) { ctx.translate(px + iw/2, py + ih/2); ctx.rotate(S.rot*Math.PI/180); ctx.drawImage(im, -iw/2, -ih/2, iw, ih); }
      else ctx.drawImage(im, px, py, iw, ih);
    } else placeholder(ctx, x, y, w, h);
    ctx.restore(); ctx.save(); archPath(ctx, x, y, w, h, true); ctx.clip();
    const fade = ctx.createLinearGradient(0, y + h*0.84, 0, y + h); fade.addColorStop(0, rgba(P, 0)); fade.addColorStop(1, rgba(P, 0.5));
    ctx.fillStyle = fade; ctx.fillRect(x, y + h*0.8, w, h*0.2); ctx.restore();
  });
  rec('arch', { x:x - off, y:y - off - w*0.05, w:w + off*2, h:h + off + w*0.05 }, () => {
    ctx.lineWidth = Math.max(2, w*0.008); ctx.strokeStyle = relief(ctx, y + h, h, C().arch); archPath(ctx, x, y, w, h, false); ctx.stroke();
    ctx.lineWidth = Math.max(1, w*0.0025); ctx.strokeStyle = rgba(C().arch, 0.55);
    archPath(ctx, x - off, y - off, w + off*2, h + off, false); ctx.stroke();
    star(ctx, x + w/2, y - off, w*0.05);
  });
  if (HIT) HIT.photo = { x, y, w, h };
  const br = w*0.085, bx = x + w - br*0.45, by = y + h - br*1.25;
  rec('badge', { x:bx - br, y:by - br, w:2*br, h:2*br }, () => {
    ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI*2); ctx.fillStyle = P; ctx.fill();
    ctx.lineWidth = br*0.12; ctx.strokeStyle = relief(ctx, by + br, br*2, C().badge); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx - br*0.36, by + br*0.02); ctx.lineTo(bx - br*0.1, by + br*0.28); ctx.lineTo(bx + br*0.4, by - br*0.26);
    ctx.lineWidth = br*0.14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
  });
  if (IMG.heritage) {
    const r = w*0.15, cx = x + r*0.5, cy = y + h - r*1.05, im2 = IMG.heritage;
    rec('heritage', { x:cx - r*1.1, y:cy - r*1.1, w:2.2*r, h:2.2*r }, () => {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fillStyle = P; ctx.fill(); ctx.clip();
      const s = (r*2.6) / im2.width * S.hz, iw = im2.width*s, ih = im2.height*s;
      ctx.drawImage(im2, cx - iw*0.38 + S.hx*2*r, cy - ih*0.38 + S.hy*2*r, iw, ih); ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.lineWidth = r*0.07; ctx.strokeStyle = relief(ctx, cy + r, r*2, C().arch); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r*1.1, 0, Math.PI*2); ctx.lineWidth = Math.max(1, r*0.015); ctx.strokeStyle = rgba(C().arch, 0.6); ctx.stroke();
    });
    if (HIT && Layers.vis('heritage')) HIT.heritage = { x:cx - r, y:cy - r, w:2*r, h:2*r };
  }
}
function names(ctx, cx, y, maxW, k) {
  KEY = 'firstName'; txt(ctx, S.FIRST_NAME.toUpperCase(), cx, y, { size:38*k, weight:600, ls:0.16, fill:C().firstName, maxW });
  KEY = 'lastName';
  const ln = S.LAST_NAME.toUpperCase(); let ly = y + 122*k;
  ctx.font = `800 ${118*k}px ${AR_RE.test(ln) ? 'Cairo' : 'Cinzel'}`; const words = ln.split(/\s+/);
  if (ctx.measureText(ln).width * 0.62 > maxW && words.length > 1) {
    let best = 1, bd = 1e9;
    for (let i = 1; i < words.length; i++) { const d = Math.abs(ctx.measureText(words.slice(0, i).join(' ')).width - ctx.measureText(words.slice(i).join(' ')).width); if (d < bd) { bd = d; best = i; } }
    const l1 = words.slice(0, best).join(' '), l2 = words.slice(best).join(' ');
    const w1 = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width), fs = Math.max(30*k, Math.min(118*k, 118*k*maxW/w1));
    ly = y + fs*1.05; const a = ly; txt(ctx, l1, cx, ly, { size:fs, weight:800, fam:'Cinzel', fill:titleFill(ctx, a, C().lastName), maxW, min:24*k });
    const ly2 = ly + fs*1.02; txt(ctx, l2, cx, ly2, { size:fs, weight:800, fam:'Cinzel', fill:titleFill(ctx, ly2, C().lastName), maxW, min:24*k }); ly = ly2;
  } else { const a = ly; txt(ctx, ln, cx, ly, { size:118*k, weight:800, fam:'Cinzel', fill:titleFill(ctx, a, C().lastName), maxW, min:24*k }); }
  const dy = ly + 30*k, half = Math.min(maxW, 280*k)/2;
  rec('divider', { x:cx - half, y:dy - 8*k, w:2*half, h:16*k }, () => {
    ctx.strokeStyle = C().accent; ctx.lineWidth = 1.6*k;
    ctx.beginPath(); ctx.moveTo(cx - half, dy); ctx.lineTo(cx + half, dy); ctx.stroke();
    ctx.save(); ctx.translate(cx, dy); ctx.rotate(Math.PI/4); ctx.fillStyle = C().accent; ctx.fillRect(-5*k, -5*k, 10*k, 10*k); ctx.restore();
  });
  KEY = null;
  if (S.CITY && S.CITY.trim()) {
    const cy = dy + 56*k; KEY = 'city';
    const tw = txt(ctx, S.CITY, cx + 18*k, cy, { size:36*k, weight:700, fill:C().city, maxW:maxW - 60*k }).w;
    const px = cx - tw/2 - 6*k, py = cy - 14*k, r = 15*k;
    rec('city', { x:px - r, y:py - r, w:2*r, h:r*2.75 }, () => pin(ctx, px, py, r)); KEY = null; return cy;
  }
  return dy;
}
function pin(ctx, x, y, r) {
  ctx.save(); ctx.fillStyle = C().accent; ctx.beginPath(); ctx.arc(x, y, r, Math.PI*0.85, Math.PI*0.15); ctx.lineTo(x, y + r*1.75); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r*0.42, 0, Math.PI*2); ctx.fillStyle = C().bg; ctx.fill(); ctx.restore();
}
function venueImg() {
  if (S.venueSrc === 'none') return null;
  if (S.venueSrc === 'import') return IMG.venueImport || null;
  if (S.venueSrc === 'mosquee') return S.venueMode === 'detoure' ? IMG.mosqueeCut : IMG.mosquee;
  return IMG.institut;
}
const TILE = new Map(), VCACHE = { im:null, k:'', c:null };
function coverDraw(ctx, im, x, y, w, h, fy) {
  const s = Math.max(w / im.width, h / im.height) * S.vz, iw = im.width*s, ih = im.height*s;
  ctx.drawImage(im, x + (w - iw)/2 + S.vx*w, y + (h - ih)*(fy ?? 0.6) + S.vy*h, iw, ih);
}
function venue(ctx, box, full, u) {
  const im = venueImg(); box = box || full; if (!im || !box || box.h < 40*u) return;
  const P = C().bg, mode = (S.venueMode === 'detoure' && S.venueSrc === 'institut') ? 'fondu' : S.venueMode;
  if (mode === 'detoure') {
    const s = Math.min(box.w / im.width, box.h / im.height) * S.vz, w = im.width*s, h = im.height*s, x = box.x + (box.w - w)/2 + S.vx*box.w, y = box.y + box.h - h + S.vy*box.h;
    rec('venue', { x, y, w, h }, () => {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(0,0,0,0.34)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save(); ctx.translate(x + w/2, y + h*0.985); ctx.scale(w*0.58, h*0.07); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI*2); ctx.fill(); ctx.restore();
      ctx.drawImage(im, x, y, w, h);
    });
    if (HIT) HIT.venue = { x, y, w, h }; return;
  }
  if (mode === 'arrondi') {
    const w = Math.min(box.w, box.h*1.9), h = box.h, x = box.x + (box.w - w)/2, y = box.y, r = Math.min(w, h)*0.12;
    rec('venue', { x, y, w, h }, () => {
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); coverDraw(ctx, im, x, y, w, h, 0.62); ctx.restore();
      ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.lineWidth = Math.max(1.5, 2*u); ctx.strokeStyle = C().accent; ctx.stroke();
    });
    if (HIT) HIT.venue = { x, y, w, h }; return;
  }
  let R = mode === 'pleine' ? full : box;
  if (mode === 'fondu') { const w = Math.min(box.w, box.h*2.3); R = { x:box.x + (box.w - w)/2, y:box.y, w, h:box.h }; }
  rec('venue', R, () => {
    /* mise en cache du rendu intermédiaire (aperçu uniquement, ≤ 2 Mpx) : mêmes opérations, mêmes pixels, sans réallocation à chaque image */
    const cw = Math.max(1, Math.round(R.w)), chh = Math.max(1, Math.round(R.h)), vk = [cw, chh, mode, S.vz, S.vx, S.vy].join('|'), small = cw*chh <= 2e6;
    if (small && VCACHE.im === im && VCACHE.k === vk && VCACHE.c) { ctx.drawImage(VCACHE.c, R.x, R.y); const tint = ctx.createLinearGradient(0, R.y, 0, R.y + R.h); tint.addColorStop(0, rgba(P, 0)); tint.addColorStop(0.7, rgba(P, 0)); tint.addColorStop(1, rgba(P, mode === 'pleine' ? 0.3 : 0.18)); ctx.fillStyle = tint; ctx.fillRect(R.x, R.y, R.w, R.h); return; }
    const c = document.createElement('canvas'); c.width = cw; c.height = chh;
    const p = c.getContext('2d'); p.imageSmoothingQuality = 'high'; coverDraw(p, im, 0, 0, c.width, c.height, 0.62);
    p.globalCompositeOperation = 'destination-in';
    if (mode === 'pleine') {
      const g = p.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.35, 'rgba(0,0,0,1)'); g.addColorStop(0.92, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0.6)');
      p.fillStyle = g; p.fillRect(0, 0, c.width, c.height);
    } else {
      const gh = p.createLinearGradient(0, 0, c.width, 0);
      [[0,0],[0.12,0.45],[0.28,1],[0.72,1],[0.88,0.45],[1,0]].forEach(([o,a]) => gh.addColorStop(o, `rgba(0,0,0,${a})`));
      p.fillStyle = gh; p.fillRect(0, 0, c.width, c.height);
      const gv = p.createLinearGradient(0, 0, 0, c.height);
      [[0,0],[0.18,0.35],[0.36,1],[0.78,1],[0.92,0.4],[1,0]].forEach(([o,a]) => gv.addColorStop(o, `rgba(0,0,0,${a})`));
      p.fillStyle = gv; p.fillRect(0, 0, c.width, c.height);
    }
    ctx.drawImage(c, R.x, R.y); if (small) { if (VCACHE.c && VCACHE.c !== c) VCACHE.c.width = VCACHE.c.height = 0; Object.assign(VCACHE, { im, k:vk, c }); } else c.width = c.height = 0;
    const tint = ctx.createLinearGradient(0, R.y, 0, R.y + R.h); tint.addColorStop(0, rgba(P, 0)); tint.addColorStop(0.7, rgba(P, 0)); tint.addColorStop(1, rgba(P, mode === 'pleine' ? 0.3 : 0.18));
    ctx.fillStyle = tint; ctx.fillRect(R.x, R.y, R.w, R.h);
  });
  if (HIT) HIT.venue = R;
}
function band(ctx, x, y, w, h, k) {
  rec('band', { x, y, w, h }, () => {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, mix(C().band, '#F1DDA8', 0.35)); g.addColorStop(1, C().band);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  });
  txt(ctx, bandText(), x + w/2, y + h/2 + 11*k, { key:'band', size:31*k, weight:800, fill:C().bandText, maxW:w - 2*Math.max(60*k, w*0.062) });
}
function arabicLine(ctx, cx, y, size, maxW) {
  const a1 = D('ARABIC_1') || '', a2 = D('ARABIC_2') || ''; if (!a1 && !a2) return;
  let s = size; const gap = () => s*0.6;
  const m = () => { ctx.direction = 'rtl'; ctx.font = `700 ${s}px Cairo`; const w1 = a1 ? ctx.measureText(a1).width : 0; ctx.font = `600 ${s}px "Reem Kufi"`; const w2 = a2 ? ctx.measureText(a2).width : 0; ctx.direction = 'ltr'; return [w1, w2]; };
  let [w1, w2] = m(); while (w1 + w2 + gap() > maxW && s > size*0.4) { s *= 0.95; [w1, w2] = m(); }
  const total = w1 + w2 + (a1 && a2 ? gap() : 0), right = cx + total/2;
  txt(ctx, a1, right - w1/2, y, { key:'footerArabic', size:s, weight:700, fam:'Cairo', fill:C().inst, rtl:true });
  txt(ctx, a2, right - w1 - (a1 ? gap() : 0) - w2/2, y, { key:'footerArabic', size:s, weight:600, fam:'"Reem Kufi"', fill:mix(C().accent, '#000000', 0.42), rtl:true });
}
function phoneIcon(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s/24, s/24); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineJoin = 'round';
  ctx.stroke(new Path2D('M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z')); ctx.restore();
}
function footer(ctx, x, y, w, h, k) {
  rec('footerBg', { x, y, w, h }, () => { ctx.fillStyle = IVORY; ctx.fillRect(x, y, w, h); ctx.fillStyle = C().accent; ctx.fillRect(x, y, w, Math.max(1, 2*k)); });
  const pad = Math.max(54*k, w*0.062), lh0 = h*0.72, maxLW = w*0.17;
  const fit = (im, hh) => { let lw = im.width*hh/im.height; if (lw > maxLW) { lw = maxLW; hh = im.height*lw/im.width; } return [lw, hh]; };
  const L = IMG.eventLogo && Layers.vis('eventLogo') ? IMG.eventLogo : null, R = IMG.credit && Layers.vis('creditLogo') ? IMG.credit : null, O = IMG.orgLogo && Layers.vis('orgLogo') ? IMG.orgLogo : null;
  const [lw, lh] = L ? fit(L, lh0) : [0, 0], [rw, rh] = R ? fit(R, lh0) : [0, 0], [ow, oh] = O ? fit(O, h*0.55) : [0, 0];
  const side = Math.max(lw + (O ? ow + 16*k : 0), rw);
  if (L) { const lx = x + pad, ly = y + (h - lh)/2; rec('eventLogo', { x:lx, y:ly, w:lw, h:lh }, () => ctx.drawImage(L, lx, ly, lw, lh)); }
  if (O) { const ox = x + pad + lw + 16*k, oy = y + (h - oh)/2; rec('orgLogo', { x:ox, y:oy, w:ow, h:oh }, () => ctx.drawImage(O, ox, oy, ow, oh)); }
  if (R) { const rx = x + w - pad - rw, ry = y + (h - rh)/2; rec('creditLogo', { x:rx, y:ry, w:rw, h:rh }, () => ctx.drawImage(R, rx, ry, rw, rh)); }
  const left = x + pad + side + 22*k, right = x + w - pad - side - 22*k, cx = (left + right)/2, maxW = right - left;
  const info = [D('ESTABLISHMENT'), D('ADDRESS')].filter(Boolean).join('  •  ');
  const lines = [
    { t:'ar', s:24, gapAfter:0.35 }, { t:(D('INSTITUTION') || '').toUpperCase(), s:32, f:'Cinzel', wt:800, c:C().inst, key:'footerInstitution' },
    { t:D('ORGANIZER_NAME') || '', s:19, wt:600, c:C().instText, key:'footerOrganizer' }, { t:info, s:18, wt:600, c:C().instText, key:'footerInfo' },
    { t:D('CONTACT') ? 'tel' : '', s:24, wt:800, c:C().inst }
  ].filter(l => l.t);
  const lhF = (l) => l.s*k*(1.36 + (l.gapAfter || 0));
  let total = lines.reduce((a, l) => a + lhF(l), 0); const sc = Math.min(1, (h*0.88)/total); total *= sc;
  let ty = y + (h - total)/2;
  for (const l of lines) {
    const s = l.s*k*sc, step = lhF(l)*sc; ty += step; const by = ty - step + s*1.02;
    if (l.t === 'ar') arabicLine(ctx, cx, by, s, maxW);
    else if (l.t === 'tel') {
      ctx.font = `800 ${s}px Montserrat`; const tw = ctx.measureText(D('CONTACT')).width, iw = s*0.95, tot = tw + iw + s*0.3, ix = cx - tot/2, iy = by - s*0.82;
      const col = C().accent === IVORY ? C().inst : mix(C().accent, '#000000', 0.25);
      rec('footerPhone', { x:ix, y:iy, w:iw, h:iw }, () => phoneIcon(ctx, ix, iy, iw, col));
      txt(ctx, D('CONTACT'), cx - tot/2 + iw + s*0.3, by, { key:'footerPhone', size:s, weight:800, fill:l.c, align:'left', maxW:maxW - iw });
    }
    else txt(ctx, l.t, cx, by, { key:l.key, size:s, weight:l.wt, fam:l.f || 'Montserrat', fill:l.c, maxW });
  }
}
function header(ctx, cx, y, maxW, k, hl) {
  txt(ctx, S.EVENT_NAME.toUpperCase(), cx, y, { key:'identity', size:30*k, weight:700, ls:0.24, fill:C().identity, maxW });
  const l2 = idLine2(); let yy = y + 40*k;
  if (l2) txt(ctx, l2, cx, yy, { key:'subtitle', size:19*k, weight:600, ls:0.22, fill:rgba(C().identity, 0.82), maxW }); else yy -= 14*k;
  const ld = lead(), ly = yy + 78*k;
  if (ld) txt(ctx, ld, cx, ly, { key:'date', size:54*k, weight:600, fill:C().date, maxW });
  const hy = ly + hl;
  txt(ctx, headline(), cx, hy, { key:'headline', size:hl, weight:800, fill:titleFill(ctx, hy, C().headline), maxW });
  return hy;
}

/* ================= RENDER ENGINE — mises en page (enregistrement des emplacements) ================= */
function layout(ctx, W, H) {
  const r = H / W;
  if (r >= 1.6) {
    const k = W/1080, fh = 236*k, bh = 82*k; U = k; bg(ctx, W, H, k);
    const hy = header(ctx, W/2, 92*k, 960*k, k, 150*k);
    const A = { w:520*k, h:604*k }; A.x = (W - A.w)/2; A.y = hy + 58*k;
    const cyEst = A.y + A.h + 300*k, bandY = H - fh - bh;
    const vBox = { x:90*k, y:cyEst - 6*k, w:W - 180*k, h:bandY - cyEst - 2*k };
    if (S.venueMode === 'pleine') venue(ctx, vBox, { x:0, y:vBox.y - 40*k, w:W, h:bandY - vBox.y + 40*k }, k);
    arch(ctx, A);
    const cy = names(ctx, W/2, A.y + A.h + 60*k, 940*k, k);
    if (S.venueMode !== 'pleine') { const vy = cy + 20*k; venue(ctx, { x:90*k, y:vy, w:W - 180*k, h:bandY - vy - 4*k }, null, k); }
    band(ctx, 0, bandY, W, bh, k); footer(ctx, 0, H - fh, W, fh, k);
  } else if (r >= 0.9) {
    const k = W/1080, sq = r < 1.15, tall = r > 1.3; U = k; bg(ctx, W, H, k);
    const fh = (sq ? 168 : tall ? 236 : 190)*k, bh = (sq ? 68 : 80)*k, hl = (sq ? 108 : tall ? 156 : 130)*k;
    const top = (sq ? 66 : tall ? 120 : 80)*k;
    const hy = header(ctx, W/2, top, 960*k, k*(sq ? 0.82 : 0.94), hl);
    const bandY = H - fh - bh, midTop = hy + (sq ? 40 : 58)*k, midH = bandY - 22*k - midTop;
    const aw = Math.min((tall ? 560 : 480)*k, midH*0.76), ah = Math.min(midH - 10*k, aw*(tall ? 1.5 : 1.36));
    const A = { w:aw, h:ah, x:70*k, y:midTop + 18*k + (midH - 18*k - ah)/2 };
    const colX = A.x + A.w + 44*k, colW = W - 56*k - colX, cx = colX + colW/2;
    if (S.venueMode === 'pleine') venue(ctx, null, { x:0, y:bandY - midH*0.42, w:W, h:midH*0.42 }, k);
    arch(ctx, A);
    const vh = Math.min(colW*0.62, midH*0.36), block = 280*k + vh, ny = A.y + Math.max(40*k, (A.h - block)/2) + 24*k;
    const cy = names(ctx, cx, ny, colW, k*0.8);
    if (S.venueMode !== 'pleine') venue(ctx, { x:colX, y:cy + 26*k, w:colW, h:Math.min(vh, bandY - cy - 40*k) }, null, k);
    band(ctx, 0, bandY, W, bh, k*(sq ? 0.86 : 0.95)); footer(ctx, 0, H - fh, W, fh, k*(sq ? 0.8 : tall ? 1 : 0.9));
  } else {
    const k = H/1080, fh = 168*k, bh = 66*k; U = k; bg(ctx, W, H, k);
    const bandY = H - fh - bh;
    const A = { w:500*k, h:bandY - 150*k, x:150*k, y:104*k };
    const colX = A.x + A.w + 90*k, colW = W - 90*k - colX, cx = colX + colW/2;
    if (S.venueMode === 'pleine') venue(ctx, null, { x:0, y:bandY - 300*k, w:W, h:300*k }, k);
    arch(ctx, A);
    const hy = header(ctx, cx, 96*k, colW, k*0.92, 132*k);
    const cy = names(ctx, cx, hy + 72*k, colW, k*0.78);
    if (S.venueMode !== 'pleine') { const vTop = cy + 20*k; venue(ctx, { x:colX + colW*0.18, y:vTop, w:colW*0.64, h:bandY - vTop - 12*k }, null, k); }
    band(ctx, 0, bandY, W, bh, k*0.92); footer(ctx, 0, H - fh, W, fh, k*0.86);
  }
}

/* ================= FORMAT OVERRIDES ================= */
let RFMT = null;
const OVK = ['x','y','sw','sh','scale','rot','visible','opacity'], CROPK = ['zoom','offX','offY','rot','vz','vx','vy','hz','hx','hy'];
const CROP_SLOT = { photo:['zoom','offX','offY','rot'], venue:['vz','vx','vy'], heritage:['hz','hx','hy'] };
const curFmt = () => RFMT || S.fmt;
const eff = (L, k) => { const o = L.ov && L.ov[curFmt()]; return o && k in o ? o[k] : L[k]; };
const hasOv = (L, f) => !!(L.ov && L.ov[f || S.fmt] && Object.keys(L.ov[f || S.fmt]).length);
let SCOPE = 'all'; try { SCOPE = localStorage.getItem('akcs-scope') === 'fmt' ? 'fmt' : 'all'; } catch (e) {}
function setLayerProp(L, k, v) { if (k !== 'visible' && !(typeof v === 'number' && Number.isFinite(v))) return; if (SCOPE === 'fmt' && OVK.includes(k)) { L.ov = L.ov || {}; (L.ov[S.fmt] = L.ov[S.fmt] || {})[k] = v; } else L[k] = v; }
const getCrop = (k) => { const o = (S.cropOv || {})[S.fmt]; return o && k in o ? o[k] : S[k]; };
function setCrop(k, v) { if (SCOPE === 'fmt') { S.cropOv = S.cropOv || {}; (S.cropOv[S.fmt] = S.cropOv[S.fmt] || {})[k] = v; } else S[k] = v; }
const cropOvFor = (f) => { const o = (S.cropOv || {})[f || S.fmt]; return o ? Object.keys(o) : []; };
const fmtHasOv = (f) => cropOvFor(f).length > 0 || S.layers.some(L => hasOv(L, f));

/* ================= LAYER MANAGER ================= */
const LAYER_TYPES = { image:'Image', fond:'Fond', motif:'Motif', photo:'Photographie', arche:'Arche', badge:'Badge', medaillon:'Médaillon patrimonial', texte:'Texte', forme:'Forme vectorielle', bandeau:'Bandeau institutionnel', logo:'Logo', groupe:'Groupe' };
const CORE_LAYERS = [
  ['background','Fond','fond',{ locked:true }], ['pattern','Motif géométrique','motif'], ['venue','Photo du Daara','photo'],
  ['photo','Portrait du participant','photo'], ['arch','Arche à double filet','arche'], ['badge','Badge de participation','badge'],
  ['heritage','Médaillon patrimonial','medaillon'], ['identity','Identité — événement','texte'], ['subtitle','Identité — sous-titre','texte'],
  ['date','Date','texte'], ['headline','Accroche','texte'], ['firstName','Prénom','texte'], ['lastName','Nom','texte'],
  ['divider','Filet séparateur','forme'], ['city','Ville','texte'], ['band','Bandeau d’informations','bandeau',{ locked:true }],
  ['footer','Pied de page institutionnel','groupe',{ locked:true }],
  ['footerBg','Fond du pied de page','forme',{ parent:'footer' }], ['eventLogo','Logo de l’événement','logo',{ parent:'footer' }],
  ['orgLogo','Logo de l’organisateur','logo',{ parent:'footer' }], ['creditLogo','Crédit de conception','logo',{ parent:'footer' }],
  ['footerArabic','Mention arabe','texte',{ parent:'footer' }], ['footerInstitution','Institution','texte',{ parent:'footer' }],
  ['footerOrganizer','Organisateur','texte',{ parent:'footer' }], ['footerInfo','Établissement et adresse','texte',{ parent:'footer' }],
  ['footerPhone','Contact','texte',{ parent:'footer' }]
];
const LOGO_TYPES = ['logo'];
const COLOR_REF = { background:'bg', pattern:'accent', identity:'identity', subtitle:'identity', date:'date', headline:'headline', firstName:'firstName', lastName:'lastName', city:'city', arch:'arch', badge:'badge', heritage:'arch', divider:'accent', band:'band', footerArabic:'inst', footerInstitution:'inst', footerOrganizer:'instText', footerInfo:'instText', footerPhone:'inst' };
const ASSET_REF = { heritage:'asset-heritage', eventLogo:'asset-logo-institut', creditLogo:'asset-logo-akh', photo:null, orgLogo:null, venue:null };
const newLayer = (id, name, type, extra) => Object.assign({ id, src:type === 'groupe' ? null : id, name, type, visible:true, locked:false, parent:null, x:0, y:0, sw:1, sh:1, rot:0, scale:1, opacity:1,
  style:COLOR_REF[id] ? { colorRef:COLOR_REF[id] } : {}, assetRef:id in ASSET_REF ? ASSET_REF[id] : null, params:{} }, extra || {});
const NUMK = { x:0, y:0, sw:1, sh:1, rot:0, scale:1, opacity:1 };
function ensureLayerFields() { if (!S.cropOv || typeof S.cropOv !== 'object') S.cropOv = {}; for (const L of S.layers) { for (const [k, d] of Object.entries(NUMK)) if (!(typeof L[k] === 'number' && Number.isFinite(L[k]))) L[k] = d; if (L.ov && typeof L.ov === 'object') for (const o of Object.values(L.ov)) if (o && typeof o === 'object') for (const k of Object.keys(o)) if (k in NUMK && !(typeof o[k] === 'number' && Number.isFinite(o[k]))) delete o[k]; if (!L.ov || typeof L.ov !== 'object') L.ov = {}; if (!L.style) L.style = COLOR_REF[L.src] ? { colorRef:COLOR_REF[L.src] } : {}; if (!('assetRef' in L)) L.assetRef = L.src in ASSET_REF ? ASSET_REF[L.src] : null; if (!L.params) L.params = {}; } }
const defaultLayers = () => CORE_LAYERS.map(([id, n, t, e]) => newLayer(id, n, t, e));
const anc = (L, k) => { const v = L[k]; return typeof v === 'number' && isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5; };
const M2 = {
  I:() => [1, 0, 0, 1, 0, 0], T:(x, y) => [1, 0, 0, 1, x, y], S:(x, y) => [x, 0, 0, y, 0, 0], R:(a) => { const c = Math.cos(a), s = Math.sin(a); return [c, s, -s, c, 0, 0]; },
  mul:(m, n) => [m[0]*n[0] + m[2]*n[1], m[1]*n[0] + m[3]*n[1], m[0]*n[2] + m[2]*n[3], m[1]*n[2] + m[3]*n[3], m[0]*n[4] + m[2]*n[5] + m[4], m[1]*n[4] + m[3]*n[5] + m[5]],
  inv:(m) => { const d = m[0]*m[3] - m[1]*m[2]; if (!d || !isFinite(d)) return null; return [m[3]/d, -m[1]/d, -m[2]/d, m[0]/d, (m[2]*m[5] - m[3]*m[4])/d, (m[1]*m[4] - m[0]*m[5])/d]; },
  pt:(m, x, y) => [m[0]*x + m[2]*y + m[4], m[1]*x + m[3]*y + m[5]],
  vec:(m, x, y) => [m[0]*x + m[2]*y, m[1]*x + m[3]*y],
  rectPts:(m, r) => [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]].map(p => M2.pt(m, p[0], p[1])),
  aabb:(pts) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys); return { x, y, w:Math.max(...xs) - x, h:Math.max(...ys) - y }; },
  ok:(m) => !!m && m.every(v => Number.isFinite(v))
};
const withFmt = (f, fn) => { const p = RFMT; RFMT = f; try { return fn(); } finally { RFMT = p; } };
const Layers = {
  byId(id) { return (S.layers || []).find(l => l.id === id); },
  children(id) { return S.layers.filter(l => l.parent === id); },
  chain(L) { const out = []; let p = L; while (p) { out.push(p); p = p.parent ? this.byId(p.parent) : null; } return out; },
  vis(id) { const L = this.byId(id); if (!L) return false; return this.chain(L).every(l => eff(l, 'visible')) && S.layers.some(l => l.src === id && this.chain(l).every(x => eff(x, 'visible'))); },
  lockedEff(L) { return this.chain(L).some(l => l.locked); },
  bbox(L, map) {
    const bs = L.type === 'groupe' ? this.children(L.id).flatMap(c => [this.bbox(c, map)]).filter(Boolean) : (map[L.src] || []).map(e => e.bbox);
    if (!bs.length) return null;
    const x0 = Math.min(...bs.map(b => b.x)), y0 = Math.min(...bs.map(b => b.y)), x1 = Math.max(...bs.map(b => b.x + b.w)), y1 = Math.max(...bs.map(b => b.y + b.h));
    return { x:x0, y:y0, w:x1 - x0, h:y1 - y0 };
  },
  apply(ctx, L, bb, u) {
    const x = eff(L, 'x'), y = eff(L, 'y'), rot = eff(L, 'rot'), sc = eff(L, 'scale') || 1, op = eff(L, 'opacity');
    if (x || y) ctx.translate(x*u, y*u);
    const ew = eff(L, 'sw') || 1, sx = sc*ew, sy = sc*(L.type === 'logo' ? ew : (eff(L, 'sh') || 1));
    if (bb && (rot || sx !== 1 || sy !== 1)) { const cx = bb.x + anc(L, 'ax')*bb.w, cy = bb.y + anc(L, 'ay')*bb.h; ctx.translate(cx, cy); if (rot) ctx.rotate(rot*Math.PI/180); if (sx !== 1 || sy !== 1) ctx.scale(sx, sy); ctx.translate(-cx, -cy); }
    if (op !== 1) ctx.globalAlpha *= Math.max(0, Math.min(1, op));
  },
  drawOne(ctx, L, map, u) {
    if (!eff(L, 'visible')) return;
    const bb = this.bbox(L, map); ctx.save(); this.apply(ctx, L, bb, u);
    if (L.type === 'groupe') for (const c of this.children(L.id)) this.drawOne(ctx, c, map, u);
    else for (const e of (map[L.src] || [])) { ctx.save(); e.fn(); ctx.restore(); }
    ctx.restore();
  },
  draw(ctx, map, u) { for (const L of S.layers.filter(l => !l.parent)) this.drawOne(ctx, L, map, u); },
  /* ---- géométrie exacte (4D) : matrices affines [a,b,c,d,e,f] identiques aux opérations de apply() ---- */
  localM(L, bb, u) {
    const x = eff(L, 'x') || 0, y = eff(L, 'y') || 0, rot = eff(L, 'rot') || 0, sc = eff(L, 'scale') || 1, ew = eff(L, 'sw') || 1, sx = sc*ew, sy = sc*(L.type === 'logo' ? ew : (eff(L, 'sh') || 1));
    let m = M2.T(x*u, y*u);
    if (bb && (rot || sx !== 1 || sy !== 1)) { const cx = bb.x + anc(L, 'ax')*bb.w, cy = bb.y + anc(L, 'ay')*bb.h; m = M2.mul(m, M2.mul(M2.T(cx, cy), M2.mul(M2.R(rot*Math.PI/180), M2.mul(M2.S(sx, sy), M2.T(-cx, -cy))))); }
    return m;
  },
  parentM(L, map, u) { let m = M2.I(); for (const P of this.chain(L).slice(1).reverse()) m = M2.mul(m, this.localM(P, this.bbox(P, map), u)); return m; },
  worldM(L, map, u) { return M2.mul(this.parentM(L, map, u), this.localM(L, this.bbox(L, map), u)); },
  /* rectangle du contenu dans l'espace du calque avant sa propre transformation ; pour un groupe : union exacte des enfants transformés */
  contentRect(L, map, u) {
    if (L.type !== 'groupe') return this.bbox(L, map);
    const pts = []; for (const c of this.children(L.id)) { if (!eff(c, 'visible')) continue; const r = this.contentRect(c, map, u); if (r) pts.push(...M2.rectPts(this.localM(c, this.bbox(c, map), u), r)); }
    return pts.length ? M2.aabb(pts) : null;
  },
  quad(L, map, u) { const r = this.contentRect(L, map, u); return r ? M2.rectPts(this.worldM(L, map, u), r) : null; },
  worldBox(L, map, u) { const q = this.quad(L, map, u); return q ? M2.aabb(q) : null; },
  pivot(L, map, u) { const bb = this.bbox(L, map); if (!bb) return null; const t = [(eff(L, 'x') || 0)*u, (eff(L, 'y') || 0)*u], c = [bb.x + anc(L, 'ax')*bb.w, bb.y + anc(L, 'ay')*bb.h]; return M2.pt(this.parentM(L, map, u), c[0] + t[0], c[1] + t[1]); },
  ensure() {
    if (!Array.isArray(S.layers)) S.layers = defaultLayers();
    for (const [id, n, t, e] of CORE_LAYERS) if (!S.layers.some(l => l.src === id || l.id === id)) {
      const L = newLayer(id, n, t, e), i = CORE_LAYERS.findIndex(c => c[0] === id), after = i > 0 ? S.layers.findIndex(l => l.id === CORE_LAYERS[i - 1][0]) : -1;
      S.layers.splice(after + 1, 0, L);
    }
  }
};

/* ================= RENDER ENGINE — point d'entrée unique (aperçu = export) ================= */
const Render = {
  draw(ctx, W, H, withHit, fmt, noPaint) {
    const prevS = S, prevR = RFMT; RFMT = fmt || S.fmt;
    const co = (S.cropOv || {})[RFMT]; if (co && Object.keys(co).length) S = Object.assign({}, S, co);
    try {
      Q = []; HIT = withHit ? {} : null; KEY = null; buildTypo();
      layout(ctx, W, H); if (S.layers && S.layers.some(l => l.user)) { const k0 = KEY; KEY = null; drawUserLayers(ctx, W, H, U); KEY = k0; }
      const map = {}; for (const e of Q) (map[e.key] = map[e.key] || []).push(e);
      const u = U, hit = HIT; Q = null; HIT = null;
      if (!noPaint) Layers.draw(ctx, map, u);
      return { hit, map, u };
    } finally { S = prevS; RFMT = prevR; }
  }
};


/* ===== segment : cache des images (gestionnaire de médias) — lignes 1342–1342 de la source, sha256 8ecb0e21a3f84fc6 ===== */
const IMGCACHE = {}, FILES = {}, THUMBS = {}; let missingAssets = [], orphanRefs = [];

/* ===== segment : liaison des médias aux calques (bindAssets) — lignes 1348–1356 de la source, sha256 936ddcf84d25f895 ===== */
function bindAssets() {
  missingAssets = []; orphanRefs = [];
  const ref = (id) => { const L = Layers.byId(id); return L ? L.assetRef : null; };
  const get = (aid, fb, lid) => { if (aid && IMGCACHE[aid]) return IMGCACHE[aid]; if (aid && PROJ.assets[aid]) missingAssets.push(PROJ.assets[aid].name || aid); else if (aid) orphanRefs.push(lid); return fb ? IMGCACHE[fb] || null : null; };
  IMG.photo = get(ref('photo'), null, 'photo'); IMG.heritage = get(ref('heritage'), 'asset-heritage', 'heritage'); IMG.eventLogo = get(ref('eventLogo'), 'asset-logo-institut', 'eventLogo');
  IMG.orgLogo = get(ref('orgLogo'), null, 'orgLogo'); IMG.credit = get(ref('creditLogo'), 'asset-logo-akh', 'creditLogo'); IMG.venueImport = get(ref('venue'), null, 'venue');
  IMG.mosquee = IMGCACHE['asset-mosquee'] || null; IMG.mosqueeCut = IMGCACHE['asset-mosquee-cut'] || null; IMG.institut = IMGCACHE['asset-institut'] || null;
  missingAssets = [...new Set(missingAssets)];
}

/* ===== segment : calques utilisateur, découpage en graphèmes, polices — lignes 2531–2572 de la source, sha256 63c3bf602a54bb63 ===== */
const USER_NAMES = { texte:'Texte', rect:'Rectangle', ellipse:'Ellipse', line:'Ligne', image:'Image' };
const USER_TYPES = { texte:'texte', rect:'forme', ellipse:'forme', line:'forme', image:'image' };
const num = (v, d, a, b) => { v = +v; return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d; };
const hexOk = (c, d) => /^#[0-9a-f]{6}$/i.test(c || '') ? c : d;
const gsplit = (t) => /\p{M}/u.test(t) && window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('fr', { granularity:'grapheme' }).segment(t)].map(s => s.segment) : [...t];
function textLines(ctx, p, u) {
  const rtl = p.dir === 'rtl' || (p.dir !== 'ltr' && AR_RE.test(p.text || '')), boxW = num(p.boxW, 760, 10, 20000)*u, ls = rtl ? 0 : num(p.ls, 0, -0.2, 2);
  let size = num(p.size, 64, 4, 2000)*u; const ar = AR_RE.test(p.text || ''), fam = ar && !/Cairo|Reem/.test(p.fam || '') ? 'Cairo' : (p.fam || 'Montserrat'), weight = ar ? Math.min(num(p.weight, 700, 100, 900), 700) : num(p.weight, 700, 100, 900);
  const set = () => { ctx.font = `${weight} ${size}px ${fam}`; ctx.direction = rtl ? 'rtl' : 'ltr'; try { ctx.letterSpacing = (ls*size) + 'px'; } catch (e) {} };
  const wrapLines = () => { const out = []; for (const para of String(p.text || '').split('\n')) { if (!p.wrap) { out.push(para); continue; } let line = ''; for (const w of para.split(/(\s+)/)) { const t = line + w; if (line && ctx.measureText(t.trimEnd()).width > boxW) { out.push(line.trimEnd()); line = w.trimStart(); } else line = t; } out.push(line.trimEnd()); } return out; };
  set(); let lines = wrapLines(), wmax = Math.max(0, ...lines.map(l => ctx.measureText(l).width)), guard = 0;
  while (p.fit && wmax > boxW && size > 4*u && guard++ < 120) { size *= 0.96; set(); lines = wrapLines(); wmax = Math.max(0, ...lines.map(l => ctx.measureText(l).width)); }
  try { ctx.letterSpacing = '0px'; } catch (e) {} ctx.direction = 'ltr';
  return { lines, size, rtl, boxW, fam, weight, ls, lh:num(p.lh, 1.2, 0.6, 4)*size };
}
function drawUserLayers(ctx, W, H, u) {
  for (const L of S.layers) {
    if (!L.user || !L.p) continue; const p = L.p, cx = num(p.bx, 0.5, -2, 3)*W, cy = num(p.by, 0.5, -2, 3)*H, key = L.src || L.id;
    if (L.user === 'texte') {
      const T = textLines(ctx, p, u), hgt = T.lh*Math.max(1, T.lines.length), x0 = cx - T.boxW/2, y0 = cy - hgt/2, col = hexOk(p.color, '#F7F3E8');
      rec(key, { x:x0, y:y0, w:T.boxW, h:hgt }, () => { ctx.font = `${T.weight} ${T.size}px ${T.fam}`; ctx.direction = T.rtl ? 'rtl' : 'ltr'; try { ctx.letterSpacing = (T.ls*T.size) + 'px'; } catch (e) {} ctx.fillStyle = col; ctx.textBaseline = 'middle';
        const al = p.align || 'center'; ctx.textAlign = al; const ax = al === 'left' ? x0 : al === 'right' ? x0 + T.boxW : cx;
        T.lines.forEach((l, i) => ctx.fillText(l, ax, y0 + T.lh*(i + 0.5))); try { ctx.letterSpacing = '0px'; } catch (e) {} ctx.direction = 'ltr'; ctx.textAlign = 'left'; });
    } else if (L.user === 'rect' || L.user === 'ellipse') {
      const w = num(p.w, 200, 1, 40000)*u, h = num(p.h, 200, 1, 40000)*u, x = cx - w/2, y = cy - h/2, sw = num(p.strokeW, 0, 0, 500)*u, rr = Math.min(num(p.radius, 0, 0, 20000)*u, w/2, h/2);
      rec(key, { x, y, w, h }, () => { ctx.beginPath(); if (L.user === 'ellipse') ctx.ellipse(cx, cy, w/2, h/2, 0, 0, Math.PI*2); else if (rr > 0 && ctx.roundRect) ctx.roundRect(x, y, w, h, rr); else ctx.rect(x, y, w, h);
        if (p.fill && p.fill !== 'none') { ctx.fillStyle = hexOk(p.fill, '#C8A96B'); ctx.fill(); } if (sw > 0) { ctx.save(); ctx.clip(); ctx.lineWidth = sw*2; ctx.strokeStyle = hexOk(p.stroke, '#F7F3E8'); ctx.stroke(); ctx.restore(); } });
    } else if (L.user === 'line') {
      const w = num(p.w, 400, 1, 40000)*u, sw = num(p.strokeW, 4, 0.5, 500)*u, h = Math.max(sw, 6*u);
      rec(key, { x:cx - w/2, y:cy - h/2, w, h }, () => { ctx.beginPath(); ctx.moveTo(cx - w/2, cy); ctx.lineTo(cx + w/2, cy); ctx.lineWidth = sw; ctx.lineCap = 'round'; ctx.strokeStyle = hexOk(p.stroke, '#C8A96B'); ctx.stroke(); });
    } else if (L.user === 'image') {
      const w = num(p.w, 400, 1, 40000)*u, h = num(p.h, 400, 1, 40000)*u, x = cx - w/2, y = cy - h/2, im = L.assetRef && IMGCACHE[L.assetRef];
      rec(key, { x, y, w, h }, () => {
        if (!im) { ctx.strokeStyle = 'rgba(224,200,146,.6)'; ctx.setLineDash([8*u, 6*u]); ctx.lineWidth = 2*u; ctx.strokeRect(x, y, w, h); return; }
        const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, mode = p.fitMode || 'cover', z = num(p.iz, 1, 1, 8);
        let dw, dh; if (mode === 'fill') { dw = w; dh = h; } else { const s = (mode === 'contain' ? Math.min(w/iw, h/ih) : Math.max(w/iw, h/ih))*z; dw = iw*s; dh = ih*s; }
        const dx = x + (w - dw)/2 + num(p.ix, 0, -1, 1)*Math.abs(w - dw)/2, dy = y + (h - dh)/2 + num(p.iy, 0, -1, 1)*Math.abs(h - dh)/2;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.drawImage(im, dx, dy, dw, dh); ctx.restore(); });
    }
  }
}
function userFonts() { const out = new Set(); for (const L of S.layers || []) { if (L.user === 'texte' && L.p) out.add(`${num(L.p.weight, 700, 100, 900)} 40px ${L.p.fam || 'Montserrat'}`); if (L.typo && L.typo.fam) out.add(`${L.typo.weight || 700} 40px ${L.typo.fam}`); } return [...out]; }

/* ===== segment : surcharges typographiques du modèle — lignes 2621–2635 de la source, sha256 e80d7f76b79eb266 ===== */
/* ---------- typographie des textes du modèle (surcharges facultatives, styles communs aux 7 formats) ---------- */
let TYPO = null;
const TEXT_BIND = { firstName:'FIRST_NAME', lastName:'LAST_NAME', city:'CITY', headline:'MAIN_HEADLINE', identity:'EVENT_NAME', subtitle:'EVENT_SUBTITLE', footerInstitution:'INSTITUTION', footerOrganizer:'ORGANIZER_NAME', footerInfo:'ESTABLISHMENT', footerPhone:'CONTACT', footerArabic:'ARABIC_1' };
function buildTypo() { TYPO = (S.layers || []).some(l => l.typo) ? Object.fromEntries(S.layers.filter(l => l.typo && l.id === l.src).map(l => [l.src, l.typo])) : null; }
function mergeTypo(o, ty, t) {
  o = Object.assign({}, o); const ar = AR_RE.test(t || '');
  if (ty.fam && (!ar || /Cairo|Reem/.test(ty.fam))) o.fam = ty.fam;
  if (ty.weight) o.weight = num(ty.weight, 700, 100, 900);
  if (ty.sizePct && ty.sizePct !== 100) { const k = num(ty.sizePct, 100, 20, 400)/100; o.size = o.size*k; if (o.min) o.min = o.min*k; }
  if (ty.color && /^#[0-9a-f]{6}$/i.test(ty.color)) o.fill = ty.color;
  if (typeof ty.ls === 'number' && Number.isFinite(ty.ls)) o.ls = Math.max(-0.2, Math.min(2, ty.ls));
  if (ty.fit === false) o.maxW = 0;
  if (ty.dir === 'rtl') o.rtl = true; else if (ty.dir === 'ltr') { o.rtl = false; o.noAuto = true; }
  return o;
}
