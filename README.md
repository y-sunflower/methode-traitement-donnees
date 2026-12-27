# Méthode et traitement des données

Cours de M2 en psychologie sociale. Trois chapitres totalisent huit heures et couvrent la préparation des données, ggplot2 et la conception de graphiques. Les exemples exécutent R côté navigateur avec webR.

<br>

## Dev

```sh
npm ci
npm run dev
```

## Modifier le cours

- `lib/course.ts` définit les chapitres, sections et durées. `content/` contient les activités, exemples et corrections. `content/code.ts` contient les lignes `library()` et `read_csv()` affichées au début des éditeurs.
- `public/donnees/` contient les CSV que partagent les tableaux interactifs et webR. `public/donnees/SOURCES.md` documente les études, la réutilisation et les transformations.
- `scripts/preparer-donnees.py` régénère les trois CSV si les exports d'origine sont disponibles. Il prend, dans l'ordre, l'export Many Labs 1, l'export GIPO et l'export EAMMi2 indiqués dans `SOURCES.md`.
- Le serveur LSP du cours tourne dans un Web Worker. Il propose les fonctions et variables du cours, et utilise le parseur et le formateur d'[Air de Posit](https://github.com/posit-dev/air/tree/0.13.0) compilés en WebAssembly. Les diagnostics et le formatage fonctionnent avant le démarrage de webR.

## Régénérer le tidyverse et l'aide

`scripts/prepare-webr.mjs` s'exécute avant `npm run dev` et `npm run build`. Au premier lancement, il télécharge le tidyverse, garde les packages principaux et leurs dépendances, puis génère les fiches d'aide affichées au survol des fonctions. Pour tout régénérer, supprimez `public/webr/`.

## Régénérer Air

Les fichiers prêts à servir sont dans `public/air/`. Pour les régénérer avec Rust 1.98 ou plus récent et `wasm-pack` :

```sh
wasm-pack build tools/air-wasm --target web --no-opt -- --locked
cp tools/air-wasm/pkg/course_air.js tools/air-wasm/pkg/course_air_bg.wasm public/air/
```
