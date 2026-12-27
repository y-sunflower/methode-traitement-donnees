export const courseTitle = "Méthode et traitement des données";
export const courseSubtitle = "Applications – 2";

export const modules = [
  {
    id: "preparation",
    number: "01",
    title: "Préparer les données",
    fullTitle: "Préparer les données pour la visualisation",
    duration: "2 h",
    tone: "mint",
    description: "Importer, nettoyer et restructurer un jeu de données avec dplyr et tidyr.",
    sections: [
      { id: "inspecter", title: "Importer et inspecter", duration: "20 min" },
      { id: "transformer", title: "Transformer avec dplyr", duration: "30 min" },
      { id: "nettoyer", title: "Nettoyer sans perdre d’information", duration: "40 min" },
      { id: "restructurer", title: "Passer du format large au format long", duration: "30 min" },
    ],
  },
  {
    id: "ggplot2",
    number: "02",
    title: "Construire avec ggplot2",
    fullTitle: "Comprendre la grammaire des graphiques",
    duration: "4 h",
    tone: "blue",
    description: "Composer des graphiques couche par couche, du premier nuage de points aux facettes.",
    sections: [
      { id: "grammaire", title: "Données, esthétiques et géométries", duration: "45 min" },
      { id: "distributions", title: "Montrer une distribution et comparer des groupes", duration: "55 min" },
      { id: "evolutions", title: "Visualiser des mesures répétées", duration: "55 min" },
      { id: "finitions", title: "Affiner les échelles, titres et légendes", duration: "45 min" },
      { id: "pratique", title: "Mini-atelier de synthèse", duration: "40 min" },
    ],
  },
  {
    id: "bonnes-pratiques",
    number: "03",
    title: "Concevoir des graphiques lisibles",
    fullTitle: "Bonnes et mauvaises pratiques de visualisation",
    duration: "2 h",
    tone: "amber",
    description: "Choisir la bonne représentation, repérer les pièges et rendre le message accessible.",
    sections: [
      { id: "choisir", title: "Choisir selon la question", duration: "25 min" },
      { id: "diagnostic", title: "Repérer les graphiques trompeurs", duration: "35 min" },
      { id: "incertitude", title: "Rendre visibles les effectifs et l’incertitude", duration: "25 min" },
      { id: "revision", title: "Réviser un graphique de bout en bout", duration: "35 min" },
    ],
  },
] as const;

export type CourseModule = (typeof modules)[number];
export type ModuleId = CourseModule["id"];

export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${path}`;
}

export const references = [
  { title: "From Data to Viz", description: "Un arbre de décision pour choisir une représentation à partir des données et de la question.", url: "https://www.data-to-viz.com/", type: "Choix du graphique" },
  { title: "The R Graph Gallery", description: "Des exemples en ggplot2 avec leur code, à explorer par famille de graphiques.", url: "https://r-graph-gallery.com/", type: "Exemples R" },
  { title: "Dataviz Inspiration", description: "Des graphiques annotés, issus de la presse, de la recherche et de projets indépendants.", url: "https://www.dataviz-inspiration.com/", type: "Inspiration" },
  { title: "Nettoyage des données", description: "Cours de référence sur les valeurs manquantes et l’examen des valeurs atypiques.", url: "https://y-sunflower.github.io/classroom/data_analytics_and_AI/preparing_data/cleaning/", type: "Cours de référence" },
  { title: "Lire et critiquer un graphique", description: "Des exemples publiés à examiner, avec des corrections à dévoiler.", url: "https://y-sunflower.github.io/classroom/data_analytics_and_AI/presenting_data_and_ethical_issues/data_visualization/", type: "Cours de référence" },
  { title: "Concevoir des graphiques", description: "Des familles de graphiques et des activités de choix et de révision.", url: "https://y-sunflower.github.io/classroom/data_analytics_and_AI/presenting_data_and_ethical_issues/designing_charts/", type: "Cours de référence" },
  { title: "Data Analytics & AI", description: "Le syllabus du cours dont les activités de nettoyage et de visualisation ont été adaptées.", url: "https://y-sunflower.github.io/classroom/data_analytics_and_AI/syllabus/", type: "Cours de référence" },
  { title: "Documentation de ggplot2", description: "La référence pour retrouver la syntaxe des géométries, échelles et thèmes.", url: "https://ggplot2.tidyverse.org/reference/", type: "Documentation" },
] as const;
