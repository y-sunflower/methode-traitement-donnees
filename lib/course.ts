export const courseTitle = "Méthode et traitement des données";

export const modules = [
  {
    id: "preparation",
    title: "Préparer les données",
    sections: [
      { id: "premiers-pas", title: "Premiers pas en R" },
      { id: "inspecter", title: "Importer et inspecter" },
      { id: "transformer", title: "Filtrer et choisir des colonnes" },
      { id: "resumer", title: "Compter et résumer" },
      { id: "nettoyer", title: "Vérifier et nettoyer" },
      { id: "restructurer", title: "Passer du format large au format long" },
      { id: "bilan", title: "Préparer une table pour un graphique" },
    ],
  },
  {
    id: "theorie-dataviz",
    title: "Théorie de la visualisation",
    sections: [
      { id: "pourquoi", title: "Pourquoi tracer les données ?" },
      { id: "diagnostic", title: "Analyser des graphiques publiés" },
    ],
  },
  {
    id: "ggplot2",
    title: "Construire avec ggplot2",
    sections: [
      { id: "grammaire", title: "Faire un premier graphique" },
      { id: "distributions", title: "Montrer une distribution" },
      { id: "comparer", title: "Comparer des groupes" },
      { id: "evolutions", title: "Visualiser des mesures répétées" },
      { id: "finitions", title: "Régler les axes, titres et légendes" },
      {
        id: "pratique",
        title: "Construire deux figures pour une même question",
      },
    ],
  },
  {
    id: "bonnes-pratiques",
    title: "Choisir et réviser des graphiques",
    sections: [
      { id: "choisir", title: "Choisir selon la question" },
      { id: "incertitude", title: "Montrer les effectifs et l'incertitude" },
      { id: "revision", title: "Réviser un graphique" },
    ],
  },
] as const;

export function chapterPath(module: string) {
  return `/cours/${module}/`;
}

export function lessonPath(module: string, lesson: string) {
  return `${chapterPath(module)}${lesson}/`;
}

export const lessonOrder = modules.flatMap((module) =>
  [...module.sections].map((lesson) => ({ ...lesson, module: module.id })),
);

export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${path}`;
}
