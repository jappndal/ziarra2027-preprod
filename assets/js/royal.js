/*! AK Campaign — modèle « Royal Emerald & Gold Edition » (v1.1.0). Extension du moteur de composition : chargée après engine.js, identique au code ajouté dans la version PRO. */
/* ================= MODÈLE « ROYAL EMERALD & GOLD EDITION » (ajout V1.1, actif seulement si S.model === 'royal') =================
   Ressources : fonds de référence fournis (vertical 1086 × 1448, paysage 1672 × 941) et arche détourée de la référence verticale
   (ouverture transparente). Aucune image n’est déformée : seuls des recadrages et des mises à l’échelle proportionnelles sont appliqués.
   Les autres modèles (Heritage Ivory, Or champagne) n’empruntent jamais ce code. */
let ROYAL_DIR = '';
const ROYAL_FILES = { v:'royal_fond_vertical.webp', h:'royal_fond_paysage.webp', arch:'royal_arche.webp' };
const ROYAL_IMG = {};
let ROYAL_P = null;
/* Ressources haute définition natives (UHD / 4K / A3) : mêmes cadrages que les fichiers HD, définition au moins doublée.
   Désactivées tant que ces fichiers ne sont pas livrés : sans eux, les grands formats utilisent les fichiers HD agrandis
   (interpolation), ce que signale royalSourceScale() — jamais présenté comme une ressource native. */
const ROYAL_UHD_FILES = { v:'royal_fond_vertical_uhd.webp', h:'royal_fond_paysage_uhd.webp', arch:'royal_arche_uhd.webp' };
let ROYAL_UHD_AVAILABLE = false;
const ROYAL_UHD = {};
let ROYAL_UHD_P = null;
function royalLoad() {
  if (!ROYAL_P) ROYAL_P = Promise.all(Object.entries(ROYAL_FILES).map(async ([k, f]) => { ROYAL_IMG[k] = await loadImg(ROYAL_DIR + f); }));
  if (ROYAL_UHD_AVAILABLE && !ROYAL_UHD_P) ROYAL_UHD_P = Promise.all(Object.entries(ROYAL_UHD_FILES).map(async ([k, f]) => { ROYAL_UHD[k] = await loadImg(ROYAL_DIR + f); }));
  return ROYAL_UHD_P ? Promise.all([ROYAL_P, ROYAL_UHD_P]) : ROYAL_P;
}
/* image à utiliser : ressource UHD native si elle est chargée et que le format dépasse la HD, sinon ressource HD */
const royalImg = (key, W, H) => (Math.max(W, H) > 2000 && ROYAL_UHD[key]) || ROYAL_IMG[key] || null;
const ROYAL_GEO = {
  v:{ w:1086, h:1448, poly:[715,423,709,429,703,435,696,441,688,447,678,453,667,459,654,465,641,471,627,477,615,483,604,489,594,495,585,501,577,507,570,513,563,519,556,525,550,531,545,537,539,543,535,549,530,555,526,561,522,567,519,573,515,579,512,585,509,591,506,597,504,603,502,609,500,615,498,621,496,627,496,633,496,639,496,645,496,651,496,657,496,663,496,669,496,675,496,681,496,687,496,693,496,699,496,705,496,711,496,717,496,723,496,729,496,735,496,741,496,747,496,753,496,759,496,765,496,771,496,777,496,783,496,789,496,795,496,801,496,807,496,813,496,819,496,825,496,831,496,837,496,843,496,849,496,855,496,861,496,867,496,873,496,879,496,885,496,891,496,897,496,903,496,909,496,915,496,921,496,927,496,933,496,939,496,945,496,951,496,957,496,963,496,969,496,975,496,981,496,987,496,993,496,999,496,1005,496,1011,496,1017,496,1023,496,1029,496,1035,496,1041,496,1047,496,1053,496,1059,496,1065,496,1071,496,1077,502,1083,502,1089,503,1095,504,1101,530,1107,557,1113,594,1119,646,1125,688,1129,801,1128,820,1122,839,1116,856,1110,874,1104,892,1098,910,1092,930,1086,944,1080,944,1074,944,1068,944,1062,944,1056,944,1050,944,1044,944,1038,944,1032,944,1026,944,1020,944,1014,944,1008,944,1002,944,996,944,990,944,984,944,978,944,972,944,966,944,960,944,954,944,948,944,942,944,936,944,930,944,924,944,918,944,912,944,906,944,900,944,894,944,888,944,882,944,876,944,870,944,864,944,858,944,852,944,846,944,840,944,834,944,828,944,822,944,816,944,810,944,804,944,798,944,792,944,786,944,780,944,774,944,768,944,762,944,756,944,750,944,744,944,738,944,732,944,726,944,720,944,714,944,708,944,702,944,696,944,690,944,684,944,678,944,672,944,666,944,660,944,654,944,648,944,642,944,636,944,630,944,624,940.7,618,938.5,612,936.2,606,933.9,600,930.7,594,927.4,588,924.1,582,920.9,576,917.6,570,913.3,564,909,558,904.8,552,899.5,546,894.2,540,889,534,882.7,528,876.4,522,869.2,516,861.9,510,853.6,504,844.4,498,835.1,492,823.8,486,812.6,480,799.3,474,786,468,771.7,462,759.5,456,749.2,450,739.9,444,732.7,438,725.4,432,719.1,426,716,423] },
  h:{ w:1672, h:941, poly:[1279,123,1272,129,1265,135,1257,141,1248,147,1237,153,1225,159,1211,165,1197,171,1183,177,1170,183,1157,189,1145,195,1133,201,1122,207,1112,213,1103,219,1093,225,1084,231,1076,237,1068,243,1060,249,1053,255,1046,261,1039,267,1032,273,1026,279,1020,285,1014,291,1009,297,1004,303,998,309,994,315,989,321,985,327,981,333,976,339,973,345,969,351,965,357,962,363,959,369,956,375,954,381,951,387,949,393,947,399,945,405,943,411,941,417,940,423,939,429,938,435,930,441,925,447,924,453,922,459,923,465,924,471,924,477,926,483,928,489,930,495,932,501,935,507,944,513,952,519,947,525,939,531,932,537,927,543,922,549,919,555,915,561,913,567,911,573,909,579,899,585,899,591,899,597,899,603,899,609,899,615,899,621,899,627,899,633,899,639,899,645,899,651,899,657,899,663,899,669,899,675,899,681,899,687,899,693,899,699,899,705,899,711,899,717,899,723,899,729,899,735,899,741,899,747,899,753,899,759,899,765,899,771,899,777,899,783,899,789,899,795,899,801,899,807,899,813,899,819,899,825,899,831,899,837,899,843,899,849,899,855,899,861,899,867,899,873,899,879,899,885,899,891,899,897,899,903,914,909,1007,915,1195,917,1221,912,1250,906,1280,900,1308,894,1336,888,1365,882,1395,876,1439,870,1456,864,1474,858,1496,852,1518,846,1541,840,1569,834,1614,828,1614,822,1614,816,1614,810,1614,804,1614,798,1614,792,1614,786,1614,780,1614,774,1614,768,1614,762,1614,756,1614,750,1614,744,1614,738,1614,732,1614,726,1614,720,1614,714,1614,708,1614,702,1614,696,1614,690,1614,684,1614,678,1614,672,1614,666,1614,660,1614,654,1614,648,1614,642,1614,636,1614,630,1614,624,1614,618,1614,612,1614,606,1614,600,1614,594,1614,588,1614,582,1603.6,576,1602.2,570,1600.7,564,1598.3,558,1595.9,552,1591.5,546,1588.1,540,1582.6,534,1575.2,528,1567.8,522,1569.4,516,1582,510,1587.5,504,1590.1,498,1592.7,492,1595.3,486,1597.9,480,1599.4,474,1601,468,1602.6,462,1601.2,456,1601.8,450,1599.3,444,1589.9,438,1589.5,432,1589.1,426,1587.7,420,1587.2,414,1585.8,408,1584.4,402,1583,396,1581.6,390,1580.1,384,1577.7,378,1575.3,372,1572.9,366,1570.5,360,1568,354,1564.6,348,1562.2,342,1558.8,336,1554.4,330,1550.9,324,1547.5,318,1543.1,312,1538.7,306,1534.3,300,1528.8,294,1524.4,288,1519,282,1513.6,276,1507.2,270,1501.7,264,1495.3,258,1488.9,252,1481.5,246,1474.1,240,1466.6,234,1459.2,228,1449.8,222,1441.4,216,1432,210,1421.5,204,1411.1,198,1399.7,192,1388.3,186,1375.9,180,1362.4,174,1349,168,1335.6,162,1323.2,156,1312.8,150,1302.3,144,1294.9,138,1287.5,132,1282.1,126,1278.4,123] },
  cut:{ x:380, y:270, w:686, h:880 }, velvet:{ x:240, w:580 }
};
function royalPath(ctx, poly, tx, ty, s) { ctx.beginPath(); for (let i = 0; i < poly.length; i += 2) { const x = tx + poly[i]*s, y = ty + poly[i + 1]*s; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.closePath(); }
function royalBox(poly, tx, ty, s, yMax) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < poly.length; i += 2) { const x = tx + poly[i]*s, y = ty + poly[i + 1]*s; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (yMax != null) y1 = Math.min(y1, yMax);
  return { x:x0, y:y0, w:x1 - x0, h:Math.max(1, y1 - y0) };
}
/* fond : image de référence recadrée (formats carré et paysage, arche à droite), voile sombre à gauche pour la lisibilité des textes */
function royalBgImage(ctx, W, H, im, sx, sy, s, scrimW) {
  rec('background', { x:0, y:0, w:W, h:H }, () => {
    ctx.fillStyle = C().bg2; ctx.fillRect(0, 0, W, H);
    if (im) { ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, sx, sy, W/s, H/s, 0, 0, W, H); ctx.restore(); }
    if (scrimW) { const g = ctx.createLinearGradient(0, 0, scrimW, 0); g.addColorStop(0, rgba(C().bg2, 0.6)); g.addColorStop(0.65, rgba(C().bg2, 0.3)); g.addColorStop(1, rgba(C().bg2, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, scrimW, H); }
  });
}
/* fond : velours de la référence paysage (zone sans arche), recadré en couverture, lueur dorée derrière l’arche centrée */
function royalBgVelvet(ctx, W, H, glow) {
  rec('background', { x:0, y:0, w:W, h:H }, () => {
    ctx.fillStyle = C().bg2; ctx.fillRect(0, 0, W, H);
    const im = royalImg('h', W, H), V = ROYAL_GEO.velvet, G = ROYAL_GEO.h;
    if (im) {
      const k = im.width / G.w; let sw = V.w, sh = G.h, sx = V.x, sy = 0;
      if (W/H < sw/sh) { sw = sh*W/H; sx = V.x + (V.w - sw)/2; } else { sh = sw*H/W; }
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, sx*k, sy*k, sw*k, sh*k, 0, 0, W, H); ctx.restore();
    }
    const vg = ctx.createRadialGradient(W/2, H*0.45, Math.min(W, H)*0.2, W/2, H*0.45, Math.max(W, H)*0.75);
    vg.addColorStop(0, rgba(C().bg2, 0)); vg.addColorStop(1, rgba(C().bg2, 0.45)); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    if (glow) {
      const g = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.r);
      g.addColorStop(0, 'rgba(255,214,120,0.26)'); g.addColorStop(0.45, 'rgba(230,180,70,0.09)'); g.addColorStop(1, 'rgba(230,180,70,0)');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(glow.x - glow.r, glow.y - glow.r, glow.r*2, glow.r*2); ctx.restore();
    }
  });
}
/* portrait du participant dans l’ouverture de l’arche : même cadrage (zoom, offX, offY, rot) que le modèle d’origine */
function royalPhoto(ctx, clip, A) {
  const P = C().bg;
  rec('photo', { x:A.x, y:A.y, w:A.w, h:A.h }, () => {
    ctx.save(); clip(); ctx.clip();
    const g = ctx.createRadialGradient(A.x + A.w/2, A.y + A.h*0.35, 0, A.x + A.w/2, A.y + A.h*0.35, A.h*0.8);
    g.addColorStop(0, mix(P, '#3c9a72', 0.26)); g.addColorStop(1, mix(P, C().bg2, 0.7)); ctx.fillStyle = g; ctx.fillRect(A.x, A.y, A.w, A.h);
    const im = IMG.photo;
    if (im) {
      const s0 = Math.max(A.w / im.width, A.h / im.height) * S.zoom, iw = im.width*s0, ih = im.height*s0;
      const px = A.x + (A.w - iw)/2 + S.offX*A.w, py = A.y + S.offY*A.h;
      if (S.rot) { ctx.translate(px + iw/2, py + ih/2); ctx.rotate(S.rot*Math.PI/180); ctx.drawImage(im, -iw/2, -ih/2, iw, ih); ctx.setTransform(ctx.getTransform()); }
      else ctx.drawImage(im, px, py, iw, ih);
    } else placeholder(ctx, A.x, A.y, A.w, A.h);
    ctx.restore(); ctx.save(); clip(); ctx.clip();
    const lg = ctx.createRadialGradient(A.x + A.w*0.62, A.y, 0, A.x + A.w*0.62, A.y, A.w*0.8);
    lg.addColorStop(0, 'rgba(255,228,160,0.16)'); lg.addColorStop(1, 'rgba(255,228,160,0)');
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg; ctx.fillRect(A.x, A.y, A.w, A.h*0.6); ctx.globalCompositeOperation = 'source-over';
    const fade = ctx.createLinearGradient(0, A.y + A.h*0.82, 0, A.y + A.h); fade.addColorStop(0, rgba(P, 0)); fade.addColorStop(1, rgba(P, 0.5));
    ctx.fillStyle = fade; ctx.fillRect(A.x, A.y + A.h*0.8, A.w, A.h*0.2); ctx.restore();
  });
  if (HIT) HIT.photo = { x:A.x, y:A.y, w:A.w, h:A.h };
}
/* badge de participation et médaillon patrimonial (photographie originale), mêmes dessins que le modèle d’origine */
function royalMarks(ctx, A) {
  const { x, y, h } = A, P = C().bg, w = Math.min(A.w, A.h*0.7);
  const br = w*0.085, bx = x + A.w - br*0.45, by = y + h - br*1.25;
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
/* arche détourée centrée (formats verticaux) */
function royalCenteredArch(ctx, ax, ay, aw) {
  const G = ROYAL_GEO.cut, sA = aw / G.w, ah = G.h*sA, tx = ax - G.x*sA, ty = ay - G.y*sA, poly = ROYAL_GEO.v.poly;
  const A = royalBox(poly, tx, ty, sA);
  royalPhoto(ctx, () => royalPath(ctx, poly, tx, ty, sA), A);
  rec('arch', { x:ax, y:ay, w:aw, h:ah }, () => { const im = royalImg('arch', ctx.canvas.width, ctx.canvas.height); if (im) { ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, ax, ay, aw, ah); ctx.restore(); } else { ctx.lineWidth = Math.max(2, aw*0.012); ctx.strokeStyle = C().arch; royalPath(ctx, poly, tx, ty, sA); ctx.stroke(); } });
  royalMarks(ctx, A);
  return { ah, A };
}
/* hauteur supplémentaire du bloc des noms : nom de famille sur deux lignes (même règle que names()), localité absente */
function royalNamesExtra(ctx, maxW, kn) {
  const ln = S.LAST_NAME.toUpperCase(); ctx.font = `800 ${118*kn}px ${AR_RE.test(ln) ? 'Cairo' : 'Cinzel'}`;
  const two = ctx.measureText(ln).width*0.62 > maxW && ln.split(/\s+/).length > 1;
  return (two ? 118*kn : 0) - (S.CITY && S.CITY.trim() ? 0 : 56*kn);
}
/* géométrie des formats verticaux (arche centrée) : l'arche occupe toute la hauteur disponible entre titres et noms */
const ROYAL_VP = {
  story:{ fh:236, bh:82, top:92, kh:1, hl:150, kn:1, g1:40, g2:30, g3:36, cap:820, fk:1.06, bk:1 },
  a3:{ fh:214, bh:74, top:84, kh:0.86, hl:138, kn:0.78, g1:24, g2:30, g3:30, cap:760, fk:0.9, bk:0.95 },
  feed:{ fh:184, bh:70, top:48, kh:0.78, hl:104, kn:0.76, g1:22, g2:24, g3:22, cap:700, fk:0.98, bk:0.9 }
};
function royalVGeom(ctx, W, H) {
  const r = H / W, k = W/1080, G = ROYAL_GEO.cut, P = r >= 1.6 ? ROYAL_VP.story : r > 1.3 ? ROYAL_VP.a3 : ROYAL_VP.feed;
  let kn = k*P.kn; if (royalNamesExtra(ctx, 940*k, kn) > 0) kn *= 0.86;
  const fh = P.fh*k, bh = P.bh*k, bandY = H - fh - bh, kh = k*P.kh, hl = P.hl*k, top = P.top*k;
  const hyEst = top + 118*kh + hl, namesH = 248*kn + royalNamesExtra(ctx, 940*k, kn);
  const ah0 = Math.max(220*k, bandY - hyEst - (P.g1 + P.g2 + P.g3)*k - namesH), aw = Math.min(P.cap*k, ah0*G.w/G.h);
  return { k, P, fh, bh, bandY, kh, hl, top, kn, aw, ah:aw*G.h/G.w, g1:P.g1*k, g2:P.g2*k };
}
/* facteurs d'agrandissement des ressources Royal pour un format (1 = définition native du fichier) :
   arch = arche et ornements dorés (détails fins, critère d'alerte), decor = fond (velours en vertical, image complète en carré et paysage) */
let ROYAL_MEASURE = null;
function royalSourceScales(W, H) {
  const r = H / W, uhd = Math.max(W, H) > 2000;
  const ik = (key, base) => { const im = (uhd && ROYAL_UHD[key]) || ROYAL_IMG[key]; return im ? im.width / base : 1; };
  if (r >= 1.15) {
    if (!ROYAL_MEASURE) ROYAL_MEASURE = document.createElement('canvas').getContext('2d');
    const g = royalVGeom(ROYAL_MEASURE, W, H), V = ROYAL_GEO.velvet, Gh = ROYAL_GEO.h;
    return { arch:g.aw / (ROYAL_GEO.cut.w*ik('arch', ROYAL_GEO.cut.w)), decor:(W/H < V.w/Gh.h ? H/Gh.h : W/V.w) / ik('h', Gh.w) };
  }
  const s = r >= 0.9 ? (W / ROYAL_GEO.v.w) / ik('v', ROYAL_GEO.v.w) : Math.max(W / ROYAL_GEO.h.w, H / ROYAL_GEO.h.h) / ik('h', ROYAL_GEO.h.w);
  return { arch:s, decor:s };
}
const royalSourceScale = (W, H) => royalSourceScales(W, H).arch;
function layoutRoyal(ctx, W, H) {
  const r = H / W;
  if (r >= 1.15) {                                  /* Story HD / UHD, Feed 4:5, A3 : arche centrée, titres au-dessus, noms au-dessous */
    const g = royalVGeom(ctx, W, H), k = g.k; U = k;
    const ax = (W - g.aw)/2, ayEst = g.top + 118*g.kh + g.hl + g.g1;
    royalBgVelvet(ctx, W, H, { x:W/2, y:ayEst + 30*k, r:g.aw*0.95 });
    const hy = header(ctx, W/2, g.top, 960*k, g.kh, g.hl), ay = Math.max(ayEst, hy + g.g1);
    const { ah } = royalCenteredArch(ctx, ax, ay, g.aw);
    names(ctx, W/2, ay + ah + g.g2 + 28*g.kn, 940*k, g.kn);
    band(ctx, 0, g.bandY, W, g.bh, k*g.P.bk); footer(ctx, 0, H - g.fh, W, g.fh, k*g.P.fk);
  } else if (r >= 0.9) {                            /* Carré : référence verticale, arche à droite, hiérarchie à gauche */
    const k = W/1080, fh = 168*k, bh = 68*k, bandY = H - fh - bh; U = k;
    const G = ROYAL_GEO.v, s = W / G.w, sy = Math.min(G.h - H/s, 250), im = royalImg('v', W, H), ik = im ? im.width / G.w : 1;
    royalBgImage(ctx, W, H, im, 0, sy*ik, s/ik, 500*k);
    const colX = 40*k, colR = 392*s, colW = colR - colX, cx = colX + colW/2;
    const kh = k*0.86, hl = 100*k, kn = k*0.84, gap = 92*k, blockH = 30*kh + 118*kh + hl + gap + 246*kn, y0 = Math.max(56*k, (bandY - blockH)/2 + 30*kh);
    const hy = header(ctx, cx, y0, colW, kh, hl);
    names(ctx, cx, hy + gap, colW, kn);
    const A = royalBox(G.poly, 0, -sy*s, s, bandY - 2*k);
    royalPhoto(ctx, () => royalPath(ctx, G.poly, 0, -sy*s, s), A);
    rec('arch', { x:A.x, y:A.y, w:A.w, h:A.h }, () => {});
    royalMarks(ctx, A);
    band(ctx, 0, bandY, W, bh, k*0.86); footer(ctx, 0, H - fh, W, fh, k*0.86);
  } else {                                          /* Paysage HD / 4K : référence paysage, arche à droite, hiérarchie à gauche */
    const k = H/1080, fh = 168*k, bh = 66*k, bandY = H - fh - bh; U = k;
    const G = ROYAL_GEO.h, s = Math.max(W / G.w, H / G.h), sx = (G.w - W/s)/2, sy = 0, im = royalImg('h', W, H), ik = im ? im.width / G.w : 1;
    royalBgImage(ctx, W, H, im, sx*ik, sy*ik, s/ik, 980*k);
    const colX = 110*k, colR = (840 - sx)*s - 40*k, colW = colR - colX, cx = colX + colW/2;
    const kh = k*0.96, hl = 140*k, kn = k*0.86, gap = 96*k, blockH = 30*kh + 118*kh + hl + gap + 246*kn, y0 = Math.max(70*k, (bandY - blockH)/2 + 30*kh);
    const hy = header(ctx, cx, y0, colW, kh, hl);
    names(ctx, cx, hy + gap, colW, kn);
    const A = royalBox(G.poly, -sx*s, -sy*s, s, bandY - 2*k);
    royalPhoto(ctx, () => royalPath(ctx, G.poly, -sx*s, -sy*s, s), A);
    rec('arch', { x:A.x, y:A.y, w:A.w, h:A.h }, () => {});
    royalMarks(ctx, A);
    band(ctx, 0, bandY, W, bh, k*0.92); footer(ctx, 0, H - fh, W, fh, k*0.9);
  }
}

/* ---------- branchement du modèle (extension : le moteur d’origine n’est pas modifié) ---------- */
PRESETS.ivory.model = 'classic'; PRESETS.champagne.model = 'classic';
PRESETS.royal = { name:'Royal Emerald & Gold Edition', model:'royal', relief:true, pattern:0, venueMode:'fondu', badge:true, heritage:true, credit:true,
  C:{bg:'#04382A',bg2:'#021E15',identity:'#E8C874',date:'#F7F3E8',headline:'#E4B94F',firstName:'#F7F3E8',lastName:'#E8C46A',city:'#F7F3E8',arch:'#D9B25A',badge:'#D9B25A',accent:'#D4AA4C',band:'#D9AE4A',bandText:'#032A1D',inst:'#063D2E',instText:'#1E2B25'} };
if (!PRESET_KEYS.includes('model')) PRESET_KEYS.unshift('model');
const layoutClassic = layout;
layout = function (ctx, W, H) { return S.model === 'royal' ? layoutRoyal(ctx, W, H) : layoutClassic(ctx, W, H); };
