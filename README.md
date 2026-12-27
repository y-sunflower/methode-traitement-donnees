# Méthode et traitement des données — Applications – 2

Cours de M2 en psychologie sociale. Trois chapitres totalisent huit heures et couvrent la préparation des données, ggplot2 et la conception de graphiques. Les exemples et l’atelier exécutent R côté navigateur avec webR. Le site exporté utilise des fichiers statiques.

## Démarrer en local

Avec Node.js 22 ou plus récent :

```sh
npm ci
npm run dev
```

Ouvrir `http://localhost:3000`. Au premier `dev` ou `build`, le projet prépare une bibliothèque tidyverse pour la version épinglée de webR. Cette étape utilise le dépôt binaire officiel [R-Wasm](https://repo.r-wasm.org/) et met l’archive en cache dans `public/webr/`. Les étudiants téléchargent R, tidyverse et les CSV depuis le site. webR distribue ses licences avec le moteur et publie le [code source de la version 0.6.1](https://github.com/r-wasm/webr/tree/v0.6.1).

```sh
npm run typecheck
npm run build
python3 -m http.server 8000 --directory out
```

## GitHub Pages

GitHub Pages est gratuit pour un dépôt public. Dans les paramètres du dépôt, ouvrir **Pages** et sélectionner **GitHub Actions** comme source. Au prochain push sur `main`, le workflow exporte le site au chemin configuré par Pages, publie les fichiers exportés sur la branche `gh-pages` et déploie le même export sur GitHub Pages. L’étape de déploiement est explicite car un push de workflow avec `GITHUB_TOKEN` ne déclenche pas la publication Pages d’une branche. La branche `gh-pages` contient aussi `.nojekyll` pour permettre un hébergement direct des fichiers statiques.

Pour simuler un dépôt de projet en local, construire avec `NEXT_PUBLIC_BASE_PATH=/nom-du-depot npm run build` et servir `out/` sous ce même sous-chemin.

## Modifier le cours

- `lib/course.ts` définit les chapitres, sections et durées. `content/` contient les activités, exemples et corrections.
- `public/donnees/` contient les CSV que partagent les tableaux interactifs et webR. `public/donnees/SOURCES.md` documente les études, la réutilisation et les transformations.
- `scripts/preparer-donnees.py` régénère les trois CSV si les exports d’origine sont disponibles. Il prend, dans l’ordre, l’export Many Labs 1, l’export GIPO et l’export EAMMi2 indiqués dans `SOURCES.md`.
- Le serveur LSP du cours tourne dans un Web Worker. Il propose les fonctions et variables du cours, et utilise le parseur et le formateur d’[Air de Posit](https://github.com/posit-dev/air/tree/0.13.0) compilés en WebAssembly. Les diagnostics et le formatage fonctionnent avant le démarrage de webR.

## Régénérer Air

Les fichiers prêts à servir sont dans `public/air/`. Pour les régénérer avec Rust 1.98 ou plus récent et `wasm-pack` :

```sh
wasm-pack build tools/air-wasm --target web --no-opt -- --locked
cp tools/air-wasm/pkg/course_air.js tools/air-wasm/pkg/course_air_bg.wasm public/air/
```
# methode-traitement-donnees
