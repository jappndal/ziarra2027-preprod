/* AK Campaign Public — outil de recette de PRÉPRODUCTION (absent de la version de production).
 * Aucune donnée n'est envoyée : les mesures restent sur le téléphone ; « Copier le rapport » place un texte dans le presse-papiers. */
'use strict';
(function () {
  const RC = 'v1.1.0-rc (commit a9efcb1)';
  const EXP = { story: [1080, 1920], feed: [1080, 1350], square: [1080, 1080] };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const badge = el('button', 'pp-badge', 'PRÉPROD · Recette'); badge.type = 'button'; badge.setAttribute('aria-haspopup', 'dialog');
  const sheet = el('div', 'pp-sheet'); sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Outil de recette'); sheet.hidden = true;
  const box = el('div', 'pp-box'); sheet.appendChild(box);
  const head = el('div', 'pp-head'); head.appendChild(el('b', null, 'Recette préproduction ' + RC));
  const close = el('button', 'pp-x', '×'); close.type = 'button'; close.setAttribute('aria-label', 'Fermer'); head.appendChild(close); box.appendChild(head);
  box.appendChild(el('p', 'pp-note', 'Version de test, non diffusée. Vos photos restent sur ce téléphone : rien n’est envoyé.'));
  const info = el('pre', 'pp-pre'); box.appendChild(info);
  const row = el('div', 'pp-row'); box.appendChild(row);
  const bDims = el('button', 'pp-btn', 'Vérifier les dimensions des exports'); const bStab = el('button', 'pp-btn', 'Test de stabilité : 10 exports'); const bCopy = el('button', 'pp-btn pp-main', 'Copier le rapport');
  for (const b of [bDims, bStab, bCopy]) { b.type = 'button'; row.appendChild(b); }
  const out = el('pre', 'pp-pre'); box.appendChild(out);
  document.body.appendChild(badge); document.body.appendChild(sheet);
  const log = []; const say = (t) => { log.push(t); out.textContent = log.join('\n'); };
  const mem = () => (performance.memory ? ' · mémoire JS ' + Math.round(performance.memory.usedJSHeapSize / 1048576) + ' Mo' : '');
  async function device() {
    let share = 'non';
    try { const f = new File([new Blob(['x'], { type: 'image/jpeg' })], 't.jpg', { type: 'image/jpeg' }); share = navigator.canShare && navigator.canShare({ files: [f] }) ? 'oui (fichiers)' : (navigator.share ? 'texte seulement' : 'non'); } catch (e) {}
    const A = window.__akpub;
    return [
      'Application : ' + (A ? 'v' + A.version : '?') + ' · ' + RC,
      'Modèle : ' + (A ? A.model() : '?') + ' · format : ' + (A ? A.fmt() : '?'),
      'Photo : ' + (typeof IMG !== 'undefined' && IMG.photo ? IMG.photo.naturalWidth + ' × ' + IMG.photo.naturalHeight + ' px' : 'aucune'),
      'Appareil : ' + navigator.userAgent,
      'Mémoire annoncée : ' + (navigator.deviceMemory ? navigator.deviceMemory + ' Go' : 'non communiquée') + ' · cœurs : ' + (navigator.hardwareConcurrency || '?'),
      'Écran : ' + screen.width + ' × ' + screen.height + ' · densité ' + (window.devicePixelRatio || 1),
      'Partage natif : ' + share,
      'Date : ' + new Date().toLocaleString('fr-FR')
    ].join('\n');
  }
  async function dims(blob) { try { const b = await createImageBitmap(blob); const r = [b.width, b.height]; b.close && b.close(); return r; } catch (e) { return [0, 0]; } }
  badge.addEventListener('click', async () => { sheet.hidden = false; info.textContent = await device(); close.focus(); });
  close.addEventListener('click', () => { sheet.hidden = true; badge.focus(); });
  sheet.addEventListener('click', (e) => { if (e.target === sheet) { sheet.hidden = true; } });
  bDims.addEventListener('click', async () => {
    bDims.disabled = true; say('— Vérification des dimensions (modèle ' + window.__akpub.model() + ') —');
    let ok = 0, n = 0;
    for (const f of Object.keys(EXP)) for (const [type, ext] of [['image/png', 'PNG'], ['image/jpeg', 'JPEG']]) {
      const t0 = performance.now(), b = await window.__akpub.render(f, type), t = (performance.now() - t0) / 1000, d = await dims(b), good = d[0] === EXP[f][0] && d[1] === EXP[f][1];
      n++; if (good) ok++;
      say(`${good ? '✔' : '✘'} ${f} ${ext} : ${d[0]} × ${d[1]} px (attendu ${EXP[f][0]} × ${EXP[f][1]}) · ${Math.round(b.size / 1024)} Ko · ${t.toFixed(1)} s`);
    }
    say(`Résultat dimensions : ${ok} / ${n}` + mem()); bDims.disabled = false;
  });
  bStab.addEventListener('click', async () => {
    bStab.disabled = true; say('— Stabilité : 10 exports JPEG successifs, format ' + window.__akpub.fmt() + ' —');
    const ts = []; let err = 0;
    for (let i = 1; i <= 10; i++) { try { const t0 = performance.now(); await window.__akpub.render(null, 'image/jpeg'); ts.push((performance.now() - t0) / 1000); } catch (e) { err++; } }
    const avg = ts.reduce((a, b) => a + b, 0) / Math.max(1, ts.length);
    say(`Stabilité : ${ts.length} / 10 réussis, ${err} erreur(s) · moyenne ${avg.toFixed(2)} s · min ${Math.min(...ts).toFixed(2)} s · max ${Math.max(...ts).toFixed(2)} s` + mem());
    bStab.disabled = false;
  });
  bCopy.addEventListener('click', async () => {
    const txt = 'RAPPORT DE RECETTE AK Campaign ' + RC + '\n' + (await device()) + '\n' + log.join('\n');
    try { await navigator.clipboard.writeText(txt); bCopy.textContent = 'Rapport copié ✔'; }
    catch (e) { const r = document.createRange(); r.selectNodeContents(out); const s = getSelection(); s.removeAllRanges(); s.addRange(r); bCopy.textContent = 'Texte sélectionné : copiez-le'; }
    setTimeout(() => { bCopy.textContent = 'Copier le rapport'; }, 2500);
  });
})();
