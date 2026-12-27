import { lire, tidyverse } from "./code";
import { data, exercise, figures, prose, question, type Lesson } from "./types";

const reference =
  "https://y-sunflower.github.io/classroom/data_analytics_and_AI/presenting_data_and_ethical_issues/data_visualization/";

export const bonnesPratiques: Record<string, Lesson> = {
  pourquoi: {
    blocks: [
      prose(
        `Comparez les figures avant d'ouvrir les analyses. Pour chaque série d'Anscombe, dites si vous utiliseriez une droite pour résumer la relation et justifiez votre décision. [Figures et exercice d'origine](${reference}).`,
      ),
      figures(
        "Le quartet d'Anscombe",
        "Le statisticien Francis Anscombe a construit ces quatre petits jeux de données en 1973 pour montrer l'intérêt de tracer ses données avant de les analyser. Chaque panneau montre un jeu de données et sa droite de régression.",
        [
          {
            file: "anscombe.png",
            alt: "Quatre nuages avec des droites d'ajustement semblables. Le premier est dispersé autour d'une droite, le deuxième suit une courbe, le troisième contient un point éloigné et le quatrième concentre ses points sur une verticale.",
          },
        ],
        "Les quatre séries ont des moyennes, des variances, des corrélations et des droites de régression proches. Les nuages révèlent une relation courbe, un point atypique ou un point de fort levier que les résumés seuls laissent passer.",
      ),
      figures(
        "Le Datasaurus Dozen",
        "Alberto Cairo a dessiné le dinosaure, puis Justin Matejka et George Fitzmaurice en ont tiré douze autres nuages en 2017, en déplaçant ses points petit à petit. Chaque panneau représente un de ces jeux de données fictifs.",
        [
          {
            file: "datasaurus.png",
            alt: "Treize nuages de points, dont un dinosaure, des cercles, des lignes et une étoile.",
          },
        ],
        "Des moyennes, écarts-types et corrélations presque identiques peuvent correspondre à des formes très différentes. Choisissez deux panneaux et décrivez précisément ce qu'une corrélation seule ne permettrait pas de distinguer.",
      ),
    ],
  },
  diagnostic: {
    blocks: [
      prose(
        `Pour chaque figure, relevez d'abord les unités et les graduations. Écrivez le message suggéré par la forme, puis celui que les valeurs soutiennent. Proposez une correction. [Cas du cours de référence](${reference}).`,
      ),
      figures(
        "La croissance de 2011 à 2013",
        "La chaîne américaine Fox News compare le nombre d'interpellations à la frontière sud-ouest des États-Unis, d'octobre à avril, pour 2011, 2012 et 2013. Les chiffres viennent de la police des frontières (U.S. Border Patrol).",
        [
          {
            file: "bad-chart-1.webp",
            alt: "Trois barres pour 2011 (165 244), 2012 (170 223) et 2013 (192 298). La première graduation de l'axe vertical est 155 000 et la barre de 2013 est nettement plus haute.",
          },
        ],
      ),
      figures(
        "Les décès par arme à feu en Floride",
        "L'agence Reuters a publié ce graphique en février 2014, avec des données du Florida Department of Law Enforcement. Il suit le nombre d'homicides par arme à feu en Floride depuis les années 1990 et signale l'adoption, en 2005, de la loi « Stand Your Ground », qui élargit la légitime défense.",
        [
          {
            file: "bad-chart-4.webp",
            alt: "Une aire rouge avec le zéro en haut de l'axe. Les valeurs sont plus grandes vers le bas et la courbe descend fortement après 2005.",
          },
        ],
      ),
      figures(
        "La température moyenne mondiale",
        "Le magazine conservateur américain National Review a publié cette courbe sur Twitter en décembre 2015, en la présentant comme le seul graphique à voir sur le changement climatique. Elle montre la température moyenne mondiale de 1880 à 2015, en degrés Fahrenheit.",
        [
          {
            file: "bad-chart-6.jpg",
            alt: "Courbe de la température moyenne mondiale depuis 1880 sur un axe allant de −10 à 110 degrés Fahrenheit.",
          },
        ],
      ),
      figures(
        "L'inquiétude au fil des années",
        "La chaîne américaine CNN montre la part d'adultes qui considèrent la criminalité violente comme un très gros problème aux États-Unis. Les chiffres viennent d'enquêtes du Pew Research Center menées entre octobre 2018 et avril 2021.",
        [
          {
            file: "bad-chart-9.jpg",
            alt: "Quatre dates placées de gauche à droite, avril 2021 à 48 %, juin 2020 à 41 %, mars 2019 à 49 % et octobre 2018 à 52 %.",
          },
        ],
      ),
      figures(
        "Un sondage, deux versions",
        "Franceinfo présente à l'antenne les intentions de vote au premier tour de la présidentielle de 2027, d'après un sondage Elabe pour La Tribune et BFMTV auprès de 1 501 personnes. La chaîne a d'abord diffusé la version A, puis l'a remplacée par la version B.",
        [
          {
            file: "bad-chart-7-bis.jpg",
            alt: "Première version d'un sondage électoral. Les barres et leurs étiquettes sont visibles.",
            caption: "Version A",
          },
          {
            file: "bad-chart-7.jpg",
            alt: "Deuxième version du même sondage, avec des longueurs de barres modifiées.",
            caption: "Version B",
          },
        ],
      ),
      exercise({
        title: "Reproduire l'effet d'un axe tronqué",
        code: `${lire("contact")}

parts <- contact |>
  filter(item == 1) |>
  group_by(condition) |>
  summarise(part = mean(reponse >= 6))

barres <- ggplot(parts, aes(condition, part)) +
  geom_col(fill = "#087766") +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(x = NULL, y = "Part de réponses à partir de 6")

barres + coord_cartesian(ylim = c(0.26, 0.4))
barres + coord_cartesian(ylim = c(0, 0.4))`,
        prompt:
          "Exécutez et comparez les deux graphiques. Calculez l'écart en points de pourcentage avec `parts`. Remplacez les barres par des points et expliquez dans quel cas vous choisiriez un axe resserré.",
      }),
    ],
  },
  secteurs: {
    blocks: [
      prose(
        `Avant de lire les corrections, vérifiez trois choses pour chaque figure. Les parts viennent-elles du même total ? Les étiquettes décrivent-elles les parts dessinées ? La comparaison dépend-elle de l'angle de vue ? [Cas du cours de référence](${reference}).`,
      ),
      figures(
        "La meilleure partie du sondage",
        "Le Winnipeg Sun, un quotidien canadien, publie le résultat d'un vote organisé sur son site. La question posée était « Quelle a été la meilleure partie du Super Bowl ? ».",
        [
          {
            file: "bad-chart-2.webp",
            alt: "Sondage dont les réponses sont non à 73 % et oui à 28 %. Le petit secteur porte l'étiquette 73 %.",
          },
        ],
        "La question demande quelle partie a été préférée alors que les réponses sont oui et non. Les parts affichées totalisent 101 %, ce qui demande de vérifier les arrondis. Enfin, 73 % est étiqueté sur un secteur qui occupe environ un quart du cercle.",
      ),
      figures(
        "Un disque en perspective",
        "Ce diagramme répartit des réponses selon la fréquence d'une habitude, de « jamais » à « tous les jours ». Ni la question posée ni la source ne sont indiquées sur l'image.",
        [
          {
            file: "bad-chart-3.webp",
            alt: "Diagramme circulaire incliné dont des secteurs proches portent notamment les étiquettes 29 %, 42 % et 19 %.",
          },
        ],
        "La perspective agrandit visuellement les secteurs à l'avant. Placez les réponses sur un axe commun pour comparer les fréquences.",
      ),
      figures(
        "Trois années dans un disque",
        "CBSN, la chaîne d'information en continu de CBS News, montre la part d'Américains qui disent avoir déjà essayé le cannabis. Les chiffres viennent de sondages de 1997, 2015 (« last year ») et 2016 (« today »).",
        [
          {
            file: "bad-chart-5.webp",
            alt: "Trois secteurs portent chacun une année et un pourcentage. Une marge d'erreur est indiquée.",
          },
        ],
        "Les trois pourcentages se rapportent à trois années et totalisent 128 %. Utilisez une courbe ou des barres ordonnées par année. Indiquez la source séparément de la marge d'erreur.",
      ),
      figures(
        "Un vote avec les couleurs inversées",
        "Le Herald Sun, un quotidien de Melbourne, publie le résultat d'un vote de ses lecteurs. Il leur demandait si Julia Gillard, alors Première ministre australienne, pouvait gagner les prochaines élections fédérales.",
        [
          {
            file: "bad-chart-8.jpg",
            alt: "Résultats affichés de 10 % oui avec 53 votes et 90 % non avec 517 votes. Le grand secteur est de la couleur du oui.",
          },
        ],
        "Le dessin inverse les parts du oui et du non. Recalculez les pourcentages avec 570 comme total et faites correspondre chaque part à son libellé.",
      ),
      exercise({
        title: "Représenter le vote",
        code: `${tidyverse}

vote <- tibble(reponse = c("Oui", "Non"), voix = c(53, 517)) |>
  mutate(part = voix / sum(voix))
vote`,
        prompt:
          "Tracez deux barres qui partent de zéro et affichez les parts en pourcentages. Faites lire la figure à une autre personne et vérifiez qu'elle identifie la majorité en se fondant sur les libellés.",
        solution: `${tidyverse}

vote <- tibble(reponse = c("Oui", "Non"), voix = c(53, 517)) |>
  mutate(part = voix / sum(voix))

ggplot(vote, aes(reponse, part)) +
  geom_col(fill = "#087766") +
  scale_y_continuous(labels = scales::label_percent(), limits = c(0, 1)) +
  labs(x = NULL, y = "Part des 570 votes") +
  theme_minimal()`,
      }),
    ],
  },
  choisir: {
    blocks: [
      prose(`| Question | Structure | Représentation de départ |
| --- | --- | --- |
| Comment les valeurs se répartissent-elles ? | Une mesure quantitative | Histogramme, points, boîte à moustaches |
| Quelles catégories sont les plus fréquentes ? | Modalités ou catégories | Barres sur un axe commun |
| Comment deux mesures varient-elles ensemble ? | Deux nombres par personne | Nuage de points |
| Qui change entre les tours ? | Mesures répétées par personne | Trajectoires |
| Comment se répartit un total ? | Parts exclusives d'un même ensemble | Barres empilées à 100 % |

Choisissez une représentation pour **chaque question**. Comparez ensuite vos choix et trouvez un exemple que vous sauriez refaire dans ggplot2. [From Data to Viz](https://www.data-to-viz.com/) · [The R Graph Gallery](https://r-graph-gallery.com/) · [Dataviz Inspiration](https://www.dataviz-inspiration.com/) · [Concevoir des graphiques, cours de référence](https://y-sunflower.github.io/classroom/data_analytics_and_AI/presenting_data_and_ethical_issues/designing_charts/).`),
      question(
        "Quelles figures pour les contributions d'un groupe aux quatre tours ?",
        "Une ligne par personne répond à « qui a changé ? ». Une ligne moyenne répond à « comment la moyenne change-t-elle ? ». Dans une figure combinée, différenciez les deux niveaux.",
      ),
      question(
        "Quel graphique pour les 36 moyennes par site de Many Labs 1 ?",
        "Des points sur une échelle commune permettent de comparer ou de classer les sites. Une courbe ferait lire une continuité entre des sites voisins.",
      ),
      question(
        "Quels graphiques pour comparer la stabilité des contributions aux tours 1 et 4 ?",
        "Un nuage avec la diagonale montre les changements individuels. Deux histogrammes montrent comment les distributions diffèrent, mais la personne derrière chaque valeur n'y est plus identifiable.",
      ),
      exercise({
        title: "Passer de la question au code",
        code: `${lire("cooperation")}

cooperation |> filter(role == "Contribution") |> slice_head(n = 5)`,
        prompt:
          "Choisissez une des deux dernières approches pour GIPO. Tracez la figure, indiquez ce que représente chaque marque et décrivez une information que l'autre approche aurait rendue plus lisible.",
        hint: "Utilisez `geom_point()` pour les deux montants par personne ou `geom_histogram()` sur les montants en format long avec `facet_wrap(vars(tour))`.",
      }),
    ],
  },
  incertitude: {
    blocks: [
      prose(`L'**écart-type** décrit la dispersion des observations. L'**intervalle interquartile** contient la moitié centrale. Un **intervalle de confiance** concerne l'incertitude d'une estimation sous des hypothèses données. Nommez l'intervalle et indiquez l'effectif.

Many Labs 1 regroupe les personnes par site. La figure suivante décrit les différences entre conditions **site par site**. Une estimation combinée et son intervalle demanderaient une méthode qui tient compte de ce plan.`),
      exercise({
        title: "Comparer les différences descriptives par site",
        code: `${lire("contact")}

ecarts <- contact |>
  filter(item == 1) |>
  group_by(site, condition) |>
  summarise(moyenne = mean(reponse), n = n(), .groups = "drop") |>
  pivot_wider(names_from = condition, values_from = c(moyenne, n)) |>
  mutate(
    ecart = \`moyenne_Contact imaginé\` - moyenne_Contrôle,
    effectif = \`n_Contact imaginé\` + n_Contrôle
  ) |>
  drop_na(ecart)

ggplot(ecarts, aes(ecart, fct_reorder(site, ecart))) +
  geom_vline(xintercept = 0, linetype = "dashed", colour = "grey45") +
  geom_point(aes(size = effectif), colour = "#087766") +
  labs(
    x = "Écart de moyenne (contact imaginé moins contrôle)",
    y = "Site",
    size = "Réponses"
  ) +
  theme_minimal()`,
        prompt:
          "Repérez deux sites dont les écarts ont des signes différents. Comparez leurs effectifs. Recommencez en calculant les médianes et mettez à jour l'axe.",
        interpretation:
          "Chaque marque résume un site ayant des réponses dans les deux conditions. Sa taille donne l'effectif observé. La figure ne contient ni intervalle de confiance ni effet combiné. Pour un item ordinal, la moyenne traite les écarts entre modalités comme des unités comparables.",
      }),
    ],
  },
  revision: {
    blocks: [
      prose(`Comparez l'item 2 du questionnaire EAMMi2 à l'item 4. Révisez la figure pour qu'elle puisse être lue seule dans un mémoire.

1. Montrez les proportions par item avec les cinq modalités dans l'ordre. Indiquez le nombre de réponses par panneau.
2. Écrivez un titre informatif et une légende qui explique la mesure et le dénominateur.
3. Échangez les PNG en binôme. Le lecteur doit pouvoir identifier les modalités dominantes sans regarder le code. Testez en petit et en niveaux de gris.
4. Révisez la figure puis rédigez un texte alternatif qui décrit le résultat principal.`),
      exercise({
        title: "Réviser la figure EAMMi2",
        code: `${lire("appartenance")}

appartenance |>
  filter(item == 2) |>
  count(reponse) |>
  ggplot(aes(factor(reponse), n, fill = factor(reponse))) +
  geom_col() +
  labs(x = "Réponse", y = "n", fill = "Réponse")`,
        hint: "Regroupez par item et calculez `total = sum(n)` puis `part = n / total`. Utilisez `str_glue()` pour fabriquer l'étiquette du panneau.",
        solution: `${lire("appartenance")}

appartenance |>
  filter(item %in% c(2, 4)) |>
  count(item, reponse) |>
  group_by(item) |>
  mutate(
    total = sum(n),
    part = n / total,
    panneau = str_glue("Item {item} · {total} réponses")
  ) |>
  ggplot(aes(factor(reponse), part)) +
  geom_col(fill = "#087766", width = 0.75) +
  facet_wrap(vars(panneau)) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(
    title = "Répartition des réponses aux items 2 et 4",
    x = "Modalité de réponse (1–5)",
    y = "Part parmi les réponses",
    caption = "EAMMi2, Grahe et al. (2018)"
  ) +
  theme_minimal(base_size = 13)`,
      }),
    ],
  },
};
