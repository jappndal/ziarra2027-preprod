"""Versionnement des ressources statiques par empreinte de contenu (cache GitHub Pages : max-age=600).

Ajoute ?v=<empreinte SHA-256 sur 10 caractères> à chaque ressource locale référencée par index.html
(styles, scripts, images, manifeste). Une ressource modifiée change donc d'URL : le navigateur ne peut plus
associer une nouvelle page HTML à une ancienne feuille de style ou un ancien script resté en cache.
Idempotent. Usage (depuis la racine du site) : python3 tools/versionner-ressources.py [--verifier]"""
import hashlib, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, 'index.html')
# Les polices sont exclues : la feuille de style les appelle sans paramètre (url(../fonts/…)) ; un préchargement versionné
# ne correspondrait plus et la police serait téléchargée deux fois. Elles ne changent jamais de contenu sous le même nom.
REF = re.compile(r'((?:src|href)=")((?:assets/(?!fonts/)[^"?#]+)|manifest\.webmanifest)(\?v=[0-9a-f]{10})?(")')
def empreinte(chemin):
    with open(os.path.join(ROOT, chemin), 'rb') as f: return hashlib.sha256(f.read()).hexdigest()[:10]
html = open(PAGE, encoding='utf-8').read()
manquants = [m.group(2) for m in REF.finditer(html) if not os.path.exists(os.path.join(ROOT, m.group(2)))]
if manquants: sys.exit('Ressources introuvables : ' + ', '.join(manquants))
nouveau = REF.sub(lambda m: m.group(1) + m.group(2) + '?v=' + empreinte(m.group(2)) + m.group(4), html)
if '--verifier' in sys.argv:
    sys.exit(0 if nouveau == html else 'index.html n’est pas à jour : lancer tools/versionner-ressources.py')
if nouveau != html:
    open(PAGE, 'w', encoding='utf-8').write(nouveau)
for m in REF.finditer(nouveau): print(m.group(2) + '?v=' + empreinte(m.group(2)))
