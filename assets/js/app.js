/* AK Campaign Public — Ziarra 2027 — interface publique.
 * Le rendu est entièrement délégué au moteur PRO copié à l’identique (engine.js : Render.draw, layout, Layers…).
 * Aucune donnée n’est transmise : pas de requête réseau (CSP connect-src 'none'), pas de stockage de la photo ni du nom. */
'use strict';
(function () {
  const APP_VERSION = '1.1.0';
  const PUBLIC_URL = 'https://jappndal.github.io/ziarra2027/';
  const SHARE_TEXT = 'J’Y SERAI ! Ziarra annuelle 2027 — crée ton affiche ici : ' + PUBLIC_URL;
  const PUBLIC_FORMATS = ['story', 'feed', 'square'];
  const IMG_DIR = 'assets/img/';
  const USED_BUNDLE = ['asset-heritage', 'asset-logo-institut', 'asset-logo-akh', 'asset-mosquee'];
  const PHOTO_ID = 'asset-participant';
  const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  const MAX_BYTES = 30 * 1024 * 1024;
  /* mémoire : 4096 px de côté au maximum, 2560 px sur les appareils annonçant 2 Go de mémoire ou moins (Android d’entrée de gamme) */
  const MAX_SIDE = (navigator.deviceMemory && navigator.deviceMemory <= 2) ? 2560 : 4096;
  const ZMIN = 1, ZMAX = 3, OFF_TOP = 0.04; /* zoom ≥ 1 : la photo couvre toujours l’arche ; 0,04 = cadrage par défaut validé (DEF.offY) */
  const PLACE = { FIRST_NAME: 'PRÉNOM', LAST_NAME: 'NOM' };

  const $ = (id) => document.getElementById(id);
  const cvEl = $('cv'), box = $('cvbox');
  const PUBLIC_MODELS = ['ivory', 'champagne', 'royal'];
  let model = 'ivory';
  let fmt = 'story', ARCH = null, ready = false, photoURL = null, busyFlag = false;

  /* ---------- projet : même séquence qu’un premier lancement de la version PRO, sans données enregistrées ---------- */
  S = clone(DEF);
  S.layers = defaultLayers();
  PROJ = newProject(S); splitScene(S, PROJ);
  Layers.ensure(); ensureLayerFields(); splitScene(S, PROJ); PROJ.scene = S;
  S.fmt = fmt;
  const user = { FIRST_NAME: '', LAST_NAME: '', CITY: '' };

  /* ---------- utilitaires ---------- */
  let tt = 0;
  function toast(msg, err) { const t = $('toast'); t.textContent = msg; t.classList.toggle('err', !!err); t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3600); }
  window.toast = toast; /* utilisé par le moteur en cas d’erreur de stockage (jamais déclenché ici) */
  const clean = (v) => String(v || '').normalize('NFC').replace(/[\u0000-\u001F\u007F-\u009F\u200B\u2028\u2029]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  const slug = (v) => clean(v).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'participant';
  const clampN = (v, a, b) => Math.min(b, Math.max(a, v));
  function msg(id, text, err) { const m = $(id); m.textContent = text || ''; m.classList.toggle('err', !!err); }

  async function fontsReady() {
    if (!document.fonts) return;
    try { await Promise.all(['500 40px Montserrat', '600 40px Montserrat', '700 40px Montserrat', '800 40px Montserrat', '700 40px Cinzel', '800 40px Cinzel', '600 40px Cairo', '700 40px Cairo', '500 40px "Reem Kufi"', '600 40px "Reem Kufi"'].map((f) => document.fonts.load(f, 'AÉ جم'))); } catch (e) {}
  }
  async function loadBundle() {
    const list = BUNDLE_ASSETS.filter((a) => USED_BUNDLE.includes(a.id));
    const imgs = await Promise.all(list.map((a) => loadImg(IMG_DIR + a.path)));
    list.forEach((a, i) => { if (imgs[i]) { IMGCACHE[a.id] = imgs[i]; Object.assign(PROJ.assets[a.id], { width: imgs[i].naturalWidth, height: imgs[i].naturalHeight }); } });
    return imgs.every(Boolean);
  }

  /* ---------- textes ---------- */
  function applyText() {
    S.FIRST_NAME = user.FIRST_NAME || PLACE.FIRST_NAME;
    S.LAST_NAME = user.LAST_NAME || PLACE.LAST_NAME;
    S.CITY = user.CITY;
  }
  for (const [id, key] of [['fn', 'FIRST_NAME'], ['ln', 'LAST_NAME'], ['city', 'CITY']]) {
    $(id).addEventListener('input', (e) => { user[key] = clean(e.target.value); e.target.classList.remove('bad'); applyText(); schedule(); });
  }
  $('fn').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('ln').focus(); } });
  $('ln').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('city').focus(); } });
  $('city').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });

  /* ---------- aperçu ---------- */
  function cssSize() {
    const F = FORMATS[fmt], bw = box.clientWidth || 360;
    const wide = window.matchMedia('(min-width:900px)').matches;
    const maxH = wide ? Math.min(window.innerHeight - 150, 900) : Math.min(window.innerHeight * 0.64, 760);
    const w = Math.max(160, Math.min(bw, maxH * F.w / F.h, F.w));
    return [w, w * F.h / F.w];
  }
  function preview() {
    if (!ready) return;
    const F = FORMATS[fmt], [cw, ch] = cssSize(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(cw * dpr), h = Math.round(w * F.h / F.w);
    if (cvEl.width !== w || cvEl.height !== h) { cvEl.width = w; cvEl.height = h; }
    cvEl.style.width = cw + 'px'; cvEl.style.height = ch + 'px';
    const ctx = cvEl.getContext('2d'); ctx.clearRect(0, 0, w, h);
    const res = Render.draw(ctx, w, h, true, fmt);
    ARCH = res.hit && res.hit.photo ? res.hit.photo : null;
  }
  let raf = 0; const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(preview); };
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(box); else window.addEventListener('resize', schedule);

  /* ---------- formats ---------- */
  document.querySelectorAll('[data-fmt]').forEach((b) => b.addEventListener('click', () => setFmt(b.dataset.fmt)));
  function setFmt(f) {
    if (!PUBLIC_FORMATS.includes(f)) return;
    fmt = f; S.fmt = f;
    document.querySelectorAll('[data-fmt]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.fmt === f)));
    preview(); clampCrop(); preview();
  }

  /* ---------- photo du participant (traitement local uniquement) ---------- */
  async function sniffType(f) {
    const b = new Uint8Array(await f.slice(0, 16).arrayBuffer());
    if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'image/jpeg';
    if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return 'image/png';
    if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return 'image/webp';
    return '';
  }
  async function readPhoto(f) {
    if (!f.size) throw new Error('Fichier vide.');
    if (f.size > MAX_BYTES) throw new Error('Photo trop lourde (maximum 30 Mo).');
    const t = await sniffType(f);
    if (!OK_TYPES.includes(t)) throw new Error(/heic|heif/i.test(f.type + f.name) ? 'Format HEIC non lu par ce navigateur : choisis une photo JPEG, ou change le réglage Appareil photo → Formats → « Le plus compatible ».' : 'Format non pris en charge : choisis une photo JPEG, PNG ou WebP.');
    const url = URL.createObjectURL(f), im = await loadImg(url);
    if (!im || !im.naturalWidth) { URL.revokeObjectURL(url); throw new Error('Impossible de lire cette photo.'); }
    if (Math.max(im.naturalWidth, im.naturalHeight) <= MAX_SIDE) return { im, url };
    /* très grande photo : réduction locale (côté max 4096 px) pour préserver la mémoire du téléphone */
    const k = MAX_SIDE / Math.max(im.naturalWidth, im.naturalHeight), c = document.createElement('canvas');
    c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.95)); c.width = c.height = 0;
    const url2 = URL.createObjectURL(blob), im2 = await loadImg(url2);
    if (!im2) { URL.revokeObjectURL(url2); throw new Error('Impossible de préparer cette photo.'); }
    return { im: im2, url: url2 };
  }
  $('photo').addEventListener('change', async (e) => {
    const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
    msg('photoMsg', 'Lecture de la photo…');
    try {
      const { im, url } = await readPhoto(f);
      if (photoURL) URL.revokeObjectURL(photoURL);
      photoURL = url; IMGCACHE[PHOTO_ID] = im; Layers.byId('photo').assetRef = PHOTO_ID; bindAssets();
      recenter(); setPhotoUI(true); msg('photoMsg', 'Photo placée. Ajuste-la avec le doigt si besoin.');
      showHint();
    } catch (er) { msg('photoMsg', er.message || 'Photo refusée.', true); }
  });
  function setPhotoUI(on) {
    $('photobar').hidden = !on; cvEl.classList.toggle('drag', on); cvEl.tabIndex = on ? 0 : -1;
    $('pickTxt').textContent = on ? 'Changer de photo' : 'Choisir ma photo';
    cvEl.setAttribute('aria-label', on ? 'Aperçu de votre affiche. Flèches : déplacer la photo ; + et − : zoomer.' : 'Aperçu de votre affiche J’Y SERAI !');
  }
  function clampCrop() {
    const im = IMG.photo; if (!im || !ARCH) return;
    S.zoom = clampN(+S.zoom || 1, ZMIN, ZMAX);
    const { w, h } = ARCH, s0 = Math.max(w / im.width, h / im.height) * S.zoom, iw = im.width * s0, ih = im.height * s0;
    const mx = Math.max(0, (iw - w) / (2 * w)); S.offX = clampN(S.offX, -mx, mx);
    S.offY = clampN(S.offY, Math.min(OFF_TOP, (h - ih) / h), OFF_TOP);
    $('zoom').value = S.zoom;
  }
  function recenter() { S.zoom = DEF.zoom; S.offX = DEF.offX; S.offY = DEF.offY; S.rot = 0; preview(); clampCrop(); preview(); }
  $('recenter').addEventListener('click', () => { recenter(); toast('Photo recentrée'); });
  function zoomTo(z) { S.zoom = clampN(z, ZMIN, ZMAX); clampCrop(); schedule(); }
  $('zoom').addEventListener('input', (e) => zoomTo(+e.target.value));
  $('zIn').addEventListener('click', () => zoomTo(S.zoom * 1.12));
  $('zOut').addEventListener('click', () => zoomTo(S.zoom / 1.12));
  let hintT = 0;
  function showHint() { const h = $('hint'); h.hidden = false; h.classList.remove('off'); clearTimeout(hintT); hintT = setTimeout(() => h.classList.add('off'), 3500); }

  /* ---------- gestes : glisser, pincer, molette, clavier ---------- */
  const pts = new Map(); let G = null;
  const archCss = () => { const r = cvEl.getBoundingClientRect(), k = r.width / cvEl.width; return ARCH ? { w: ARCH.w * k, h: ARCH.h * k } : { w: 200, h: 240 }; };
  function gStart() {
    const a = [...pts.values()];
    G = { x: 0, y: 0, z: S.zoom, ox: S.offX, oy: S.offY };
    if (a.length === 1) { G.x = a[0].x; G.y = a[0].y; }
    else if (a.length >= 2) { G.d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1; G.x = (a[0].x + a[1].x) / 2; G.y = (a[0].y + a[1].y) / 2; }
  }
  cvEl.addEventListener('pointerdown', (e) => {
    if (!IMG.photo) return; e.preventDefault();
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { cvEl.setPointerCapture(e.pointerId); } catch (er) {} gStart();
    $('hint').classList.add('off');
  });
  cvEl.addEventListener('pointermove', (e) => {
    if (!G || !pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const a = [...pts.values()], A = archCss();
    if (a.length >= 2 && G.d) {
      const d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), mx = (a[0].x + a[1].x) / 2, my = (a[0].y + a[1].y) / 2;
      S.zoom = clampN(G.z * d / G.d, ZMIN, ZMAX); S.offX = G.ox + (mx - G.x) / A.w; S.offY = G.oy + (my - G.y) / A.h;
    } else { S.offX = G.ox + (e.clientX - G.x) / A.w; S.offY = G.oy + (e.clientY - G.y) / A.h; }
    clampCrop(); schedule();
  });
  const pEnd = (e) => { if (!pts.delete(e.pointerId)) return; if (pts.size) gStart(); else G = null; };
  cvEl.addEventListener('pointerup', pEnd); cvEl.addEventListener('pointercancel', pEnd); cvEl.addEventListener('lostpointercapture', pEnd);
  cvEl.addEventListener('wheel', (e) => { if (!IMG.photo) return; e.preventDefault(); zoomTo(S.zoom * (e.deltaY < 0 ? 1.06 : 1 / 1.06)); }, { passive: false });
  cvEl.addEventListener('keydown', (e) => {
    if (!IMG.photo) return; const st = 0.02, map = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] };
    if (map[e.key]) { e.preventDefault(); S.offX += map[e.key][0]; S.offY += map[e.key][1]; clampCrop(); schedule(); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomTo(S.zoom * 1.06); }
    else if (e.key === '-') { e.preventDefault(); zoomTo(S.zoom / 1.06); }
  });
  /* empêche le zoom de page iOS pendant le pincement sur l’aperçu */
  for (const ev of ['gesturestart', 'gesturechange']) cvEl.addEventListener(ev, (e) => { if (IMG.photo) e.preventDefault(); });

  /* ---------- export ---------- */
  function checkReady() {
    const miss = [];
    if (!user.FIRST_NAME) { miss.push('ton prénom'); $('fn').classList.add('bad'); }
    if (!user.LAST_NAME) { miss.push('ton nom'); $('ln').classList.add('bad'); }
    if (!IMG.photo) miss.push('ta photo');
    if (miss.length) { msg('outMsg', 'Ajoute ' + miss.join(', ').replace(/, ([^,]*)$/, ' et $1') + ' avant de télécharger.', true); return false; }
    return true;
  }
  async function renderBlob(type) {
    await fontsReady(); if (S.model === 'royal') await royalLoad();
    const F = FORMATS[fmt], c = document.createElement('canvas'); c.width = F.w; c.height = F.h;
    Render.draw(c.getContext('2d'), F.w, F.h, false, fmt);
    const blob = await new Promise((r) => c.toBlob(r, type, type === 'image/jpeg' ? PROJ.exportSettings.jpegQuality : undefined));
    c.width = c.height = 0;
    if (!blob) throw new Error('Création de l’image impossible sur cet appareil.');
    return blob;
  }
  function fileName(ext) {
    const F = FORMATS[fmt];
    return PROJ.exportSettings.fileNamePattern.replace('{nom}', slug(user.FIRST_NAME + ' ' + user.LAST_NAME)).replace('{format}', fmt).replace('{w}', F.w).replace('{h}', F.h) + '.' + ext;
  }
  function download(blob, name) {
    const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  }
  function busy(on) { busyFlag = on; for (const id of ['share', 'dlPng', 'dlJpg']) $(id).disabled = on; }
  async function doDownload(type, ext) {
    if (busyFlag || !checkReady()) return; busy(true); msg('outMsg', 'Création de l’affiche en haute définition…');
    try { const b = await renderBlob(type), F = FORMATS[fmt]; download(b, fileName(ext)); msg('outMsg', `Affiche ${ext.toUpperCase()} ${F.w} × ${F.h} px téléchargée.`); }
    catch (er) { msg('outMsg', er.message || 'Téléchargement impossible.', true); }
    finally { busy(false); }
  }
  $('dlPng').addEventListener('click', () => doDownload('image/png', 'png'));
  $('dlJpg').addEventListener('click', () => doDownload('image/jpeg', 'jpg'));
  $('share').addEventListener('click', async () => {
    if (busyFlag || !checkReady()) return; busy(true); msg('outMsg', 'Préparation du partage…');
    try {
      const blob = await renderBlob('image/jpeg'), file = new File([blob], fileName('jpg'), { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], text: SHARE_TEXT }); msg('outMsg', 'Affiche partagée. Merci !'); }
        catch (er) { if (er && er.name === 'AbortError') msg('outMsg', 'Partage annulé.'); else throw er; }
      } else {
        download(blob, file.name);
        msg('outMsg', 'Le partage direct n’est pas disponible sur cet appareil : l’affiche a été téléchargée. Ouvre WhatsApp et joins-la depuis ta galerie ou tes téléchargements.');
      }
    } catch (er) { msg('outMsg', 'Partage impossible : ' + (er.message || 'erreur') + '. Utilise « Télécharger ».', true); }
    finally { busy(false); }
  });

  /* ---------- réinitialisation ---------- */
  $('reset').addEventListener('click', () => {
    if (!window.confirm('Effacer ta photo, ton nom et ta localité ?')) return;
    for (const id of ['fn', 'ln', 'city']) { $(id).value = ''; $(id).classList.remove('bad'); }
    user.FIRST_NAME = user.LAST_NAME = user.CITY = '';
    delete IMGCACHE[PHOTO_ID]; Layers.byId('photo').assetRef = null; bindAssets();
    if (photoURL) { URL.revokeObjectURL(photoURL); photoURL = null; }
    S.zoom = DEF.zoom; S.offX = DEF.offX; S.offY = DEF.offY; S.rot = 0;
    setPhotoUI(false); applyText(); msg('photoMsg', ''); msg('outMsg', ''); preview(); toast('Formulaire effacé');
  });

  /* ---------- démarrage ---------- */
  /* ---------- modèles : même application qu’un preset de la version PRO (couleurs, options) ; nom, photo et cadrage conservés ---------- */
  ROYAL_DIR = IMG_DIR;
  async function setModel(m) {
    if (!PUBLIC_MODELS.includes(m) || !PRESETS[m]) return;
    model = m;
    document.querySelectorAll('[data-model]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.model === m)));
    if (m === 'royal') { msg('modelMsg', 'Chargement du modèle…'); try { await royalLoad(); } catch (e) {} if (model !== m) return; msg('modelMsg', ROYAL_IMG.v && ROYAL_IMG.h && ROYAL_IMG.arch ? '' : 'Images du modèle indisponibles : vérifie ta connexion puis réessaie.', !(ROYAL_IMG.v && ROYAL_IMG.h && ROYAL_IMG.arch)); }
    else msg('modelMsg', '');
    const p = PRESETS[m]; S.C = clone(p.C);
    for (const k of PRESET_KEYS) if (k in p) { if (LAYER_TOGGLES[k]) { const L = Layers.byId(LAYER_TOGGLES[k]); if (L) L.visible = !!p[k]; } else S[k] = p[k]; }
    S.preset = m; preview(); clampCrop(); preview();
  }
  document.querySelectorAll('[data-model]').forEach((b) => b.addEventListener('click', () => setModel(b.dataset.model)));

  applyText(); setPhotoUI(false);
  Promise.all([fontsReady(), loadBundle()]).then(([, ok]) => {
    ready = true; bindAssets(); $('loading').hidden = true; preview();
    if (!ok) toast('Certaines images du modèle n’ont pas pu être chargées. Recharge la page.', true);
  });

  /* point d’accès de recette (lecture seule de l’état, rendu local) */
  window.__akpub = Object.freeze({
    version: APP_VERSION, S: () => S, user: () => Object.assign({}, user), fmt: () => fmt, arch: () => ARCH,
    render: async (f, type) => { const p = fmt; fmt = f || fmt; try { const b = await renderBlob(type || 'image/png'); return b; } finally { fmt = p; } },
    ready: () => ready, model: () => model, setModel: (m) => setModel(m)
  });
})();
