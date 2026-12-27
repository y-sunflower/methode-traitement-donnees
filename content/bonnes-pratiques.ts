import { data, exercise, note, prose, question, type Lesson } from "./types";

export const bonnesPratiques: Record<string, Lesson> = {
  choisir: {
    intro: "Associer une question et un type de données à une famille de graphiques.",
    blocks: [
      prose(`### Écrivez d’abord le verbe de votre question

| Que voulez-vous montrer ? | Structure des données | Point de départ |
| --- | --- | --- |
| Décrire une distribution | Une variable quantitative | Histogramme, points, boîte à moustaches |
| Comparer des fréquences | Modalités ou catégories | Diagramme en barres sur un axe commun |
| Relier deux mesures | Deux variables numériques par personne | Nuage de points |
| Suivre une évolution | Une mesure repérée dans le temps | Courbe ou trajectoires |
| Montrer la composition | Parts exclusives d’un même total | Barres empilées à 100 % |

Ces points de départ suivent la logique de [From Data to Viz](https://www.data-to-viz.com/). Pour trouver une syntaxe ggplot2, explorez ensuite [The R Graph Gallery](https://r-graph-gallery.com/). Une figure de [Dataviz Inspiration](https://www.dataviz-inspiration.com/) se lit aussi comme un choix de message, de mise en page et de public.`),
      question("Quelles figures pour les contributions d’un groupe aux quatre tours ?", "Une ligne par personne répond à la question « qui a changé ? ». Une ligne moyenne répond à « comment la contribution typique évolue-t-elle ? » quand la moyenne est le résumé choisi. Afficher les deux avec des styles distincts rend les deux niveaux lisibles."),
      question("Qu’est-ce qui aide à comparer les modalités d’un item de besoin d’appartenance ?", "Des barres avec les cinq modalités dans leur ordre naturel. Un panneau par item facilite la comparaison entre questions. Si on compare les parts, on calcule le dénominateur séparément pour chaque item."),
      question("On dispose d’une réponse moyenne pour 36 sites. Dois-je tracer une courbe ?", "Si les sites n’ont aucun ordre chronologique, comparez-les avec des points ou des barres triées. Une courbe ferait lire une continuité entre des sites voisins sur la page."),
    ],
  },
  diagnostic: {
    intro: "Comparer deux représentations des mêmes données et expliquer précisément ce qui modifie la lecture.",
    blocks: [
      prose(`### Regardez la forme avant de lire les chiffres

Dans les deux vues ci-dessous, les barres représentent la part de réponses à l’item 1 de Many Labs 1 qui sont supérieures ou égales à 6, parmi les réponses observées de chaque condition. Avant d’ouvrir l’explication, comparez l’écart apparent et les graduations.`),
      { kind: "comparison" },
      question("Que fait croire la vue tronquée ?", "La même différence, exprimée en points de pourcentage, occupe une bien plus grande fraction de la zone visible. La longueur des barres encode une quantité et demande donc un repère à zéro. Si l’enjeu est un petit écart, comparez des points sur une échelle clairement graduée et affichez les valeurs."),
      prose(`### Quatre autres pièges à détecter

- **Échelle inversée ou temps à rebours.** L’ordre visuel doit être clair, surtout quand il inverse le sens habituel de lecture.
- **Perspective 3D.** La taille apparente dépend de l’angle, en plus de la mesure. Comparez les quantités sur un axe commun.
- **Parts de plusieurs totaux.** Une part à chaque date se compare dans le temps. Un secteur représente une part d’un même tout.
- **Échelle trop large ou unités omises.** Une plage juste facilite la lecture avec des points ou une courbe. Expliquez l’unité et les limites retenues.

Examinez deux [graphiques publiés du cours de référence](https://y-sunflower.github.io/classroom/data_analytics_and_AI/presenting_data_and_ethical_issues/data_visualization/). Pour chacun, décrivez l’encodage, le problème et une correction qui utilise les mêmes données.`),
      question("Que vérifier quand un graphique indique « 42 % » sans autre détail ?", "Le numérateur, le dénominateur, la population et les exclusions. Dans notre exemple, le seuil est 6 et le dénominateur est le nombre de réponses observées à l’item 1 dans chaque condition. Le seuil a été choisi pour l’exercice."),
    ],
  },
  incertitude: {
    intro: "Faire apparaître ce que résume un graphique et ce que ses données permettent d’interpréter.",
    blocks: [
      prose(`### Effectif, dispersion et précision

Un écart-type décrit la dispersion des observations. Un intervalle interquartile délimite la moitié centrale d’une distribution. Un intervalle de confiance décrit l’incertitude liée à une procédure d’estimation et à ses hypothèses. Donnez le nom de l’intervalle dans la figure.

Dans Many Labs 1, les personnes sont regroupées par site. Dans GIPO, chaque personne est mesurée plusieurs fois et joue avec un groupe. Pour décrire l’hétérogénéité des sites, on peut afficher leurs estimations séparément. Pour estimer un effet et son incertitude, il faut une méthode qui respecte le plan d’étude.`),
      exercise({ title: "Afficher les différences descriptives par site", code: `ecarts <- contact |>
  filter(item == 1) |>
  group_by(site, condition) |>
  summarise(moyenne = mean(reponse), n = n(), .groups = "drop") |>
  pivot_wider(names_from = condition, values_from = c(moyenne, n)) |>
  mutate(ecart = \`moyenne_Contact imaginé\` - moyenne_Contrôle,
         effectif = \`n_Contact imaginé\` + n_Contrôle) |>
  drop_na(ecart)

ggplot(ecarts, aes(ecart, fct_reorder(site, ecart))) +
  geom_vline(xintercept = 0, linetype = "dashed", colour = "grey45") +
  geom_point(aes(size = effectif), colour = "#087766") +
  labs(x = "Écart de moyenne (contact imaginé moins contrôle)",
       y = "Site", size = "Réponses", title = "L’écart descriptif varie selon le site") +
  theme_minimal()`, prompt: "Remplacez mean() par median() et mettez à jour les noms et le libellé de l’axe. Comparez les deux représentations.", hint: "Pour commencer, changez uniquement la statistique à l’intérieur de summarise(). Renommez ensuite la colonne et ses dérivées ensemble.", interpretation: "Chaque marque résume un site ayant des réponses dans les deux conditions. La taille représente l’effectif observé. La figure n’affiche pas d’intervalle de confiance ni un effet combiné." }),
      note("Lire une échelle ordinale", "La moyenne d’un item de 1 à 9 traite les écarts entre modalités comme des unités comparables. Examinez aussi la médiane et les proportions par modalité. L’item étudié représente une intention déclarée."),
    ],
  },
  revision: {
    intro: "Transformer un premier graphique en figure lisible pour un lecteur de mémoire.",
    blocks: [
      prose(`### Préparer une figure pour un mémoire

1. **5 min** — Définissez en une phrase la question et la population décrite.
2. **10 min** — Vérifiez les données présentées, la quantité encodée par la longueur et l’ordre des modalités.
3. **15 min** — Révisez le code et les libellés. Utilisez des contrastes suffisants et faites porter les distinctions importantes aussi par les étiquettes, la position ou la forme.
4. **5 min** — Testez la figure en petit et en niveaux de gris. Ajoutez un texte alternatif résumant le message, la mesure et le motif principal.

Ici, le but est de comparer l’item 2 du questionnaire EAMMi2 au reste des items, en gardant visibles l’effectif et les cinq modalités.`),
      data("appartenance"),
      exercise({ title: "Réviser une figure sur le besoin d’appartenance", code: `appartenance |>
  filter(item == 2) |>
  count(reponse) |>
  ggplot(aes(factor(reponse), n, fill = factor(reponse))) +
  geom_col() +
  labs(x = "Réponse", y = "n", fill = "Réponse")`, prompt: "Ajoutez l’item 4 comme point de comparaison. Montrez les proportions par item, affichez le nombre de réponses par panneau et rédigez un titre informatif.", hint: "Calculez l’effectif et les proportions avec mutate() après group_by(item). On peut créer le libellé des facettes avec str_glue().", solution: `appartenance |>
  filter(item %in% c(2, 4)) |>
  count(item, reponse) |>
  group_by(item) |>
  mutate(total = sum(n), part = n / total,
         panneau = str_glue("Item {item} · {total} réponses")) |>
  ggplot(aes(factor(reponse), part)) +
  geom_col(fill = "#087766", width = 0.75) +
  facet_wrap(vars(panneau)) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(title = "Deux items du besoin d’appartenance, deux distributions",
       x = "Modalité de réponse (1–5)", y = "Part parmi les réponses",
       caption = "Source : Grahe et al. (2018), EAMMi2") +
  theme_minimal(base_size = 13)`, interpretation: "Lisez les panneaux item par item. Les réponses brutes à des formulations différentes ne permettent pas de classer directement les personnes sur un score global." }),
      question("Quel texte alternatif pourrait accompagner votre figure ?", "Indiquez le type de figure, les deux items, l’échelle et le détail principal observé. On peut écrire « Deux diagrammes en barres des réponses brutes aux items 2 et 4. Chaque panneau indique les parts des réponses 1 à 5. [Indiquer quelles modalités dominent dans chaque panneau.] »"),
    ],
  },
};
