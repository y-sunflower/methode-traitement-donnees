import { data, exercise, note, prose, question, type Lesson } from "./types";

export const ggplot2: Record<string, Lesson> = {
  grammaire: {
    intro: "Construire une figure en reliant les variables à des propriétés visuelles, puis en ajoutant des couches.",
    blocks: [
      prose(`### Les trois ingrédients de départ

1. Passez la table de **données** à \`ggplot()\`.
2. Pour les **esthétiques**, \`aes()\` indique quelle variable détermine \`x\`, \`y\`, la couleur, la forme ou la taille.
3. Une **géométrie** comme \`geom_point()\`, \`geom_col()\` ou \`geom_line()\` précise la forme des marques.

Le signe \`+\` ajoute une couche au graphique. Placez-le à la fin de la ligne. On peut réutiliser la table et les esthétiques dans plusieurs couches, et en redéfinir certaines dans une couche particulière.

On commence avec les contributions individuelles de la première et de la quatrième manche du jeu GIPO. Un point représente une personne ayant eu la possibilité de contribuer aux deux tours.`),
      data("cooperation"),
      exercise({ title: "Construire un nuage de points", code: `cooperation |>
  filter(role == "Contribution") |>
  ggplot(aes(x = tour_1, y = tour_4)) +
  geom_point()`, prompt: "Fixez la couleur à « #087766 » et la transparence à 0,45. Ajoutez la diagonale y = x pour lire les changements.", hint: "Utilisez geom_point(colour = \"#087766\", alpha = 0.45), puis geom_abline(slope = 1, intercept = 0).", solution: `cooperation |>
  filter(role == "Contribution") |>
  ggplot(aes(x = tour_1, y = tour_4)) +
  geom_point(colour = "#087766", alpha = 0.45) +
  geom_abline(slope = 1, intercept = 0, linetype = "dashed")`, interpretation: "Au-dessus de la diagonale, la contribution est supérieure au quatrième tour. Plusieurs personnes peuvent avoir exactement le même couple de montants." }),
      question("Que change colour = role placé dans aes() ?", "Dans `aes(colour = role)`, la couleur dépend de la colonne `role` et ggplot2 crée en général une légende. Hors de `aes()`, `colour = \"#087766\"` fixe une constante pour la couche. Essayez la différence avec une table où les deux rôles apparaissent et un montant est défini pour chacun, par exemple au tour 5."),
    ],
  },
  distributions: {
    intro: "Choisir des géométries pour une distribution, une réponse ordinale ou une comparaison de groupes.",
    blocks: [
      prose(`### Des valeurs continues et des modalités ordonnées

Un **histogramme** regroupe une variable quantitative en intervalles. La largeur des classes change l’apparence de la distribution. Pour une échelle en cinq modalités, chaque catégorie a un sens propre. Une barre par modalité préserve ce détail.

\`geom_bar()\` compte les lignes pour vous. \`geom_col()\` utilise des hauteurs déjà calculées. Pour comparer des parts, calculez le dénominateur de chaque groupe avant de tracer.`),
      data("appartenance"),
      exercise({ title: "Montrer les réponses à des items ordinaux", code: `appartenance |>
  filter(item %in% c(1, 2)) |>
  count(item, reponse) |>
  group_by(item) |>
  mutate(part = n / sum(n)) |>
  ggplot(aes(factor(reponse), part)) +
  geom_col(fill = "#087766", width = 0.75) +
  facet_wrap(vars(item), labeller = label_both) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(x = "Modalité de réponse", y = "Part parmi les réponses")`, prompt: "Comparez les items 1, 2 et 10. Expliquez pourquoi une ligne sur la figure ne correspondrait pas à une personne suivie dans le temps.", hint: "Ajoutez 10 au vecteur des items. Les items sont des questions, pas des dates.", solution: `appartenance |>
  filter(item %in% c(1, 2, 10)) |>
  count(item, reponse) |>
  group_by(item) |>
  mutate(part = n / sum(n)) |>
  ggplot(aes(factor(reponse), part)) +
  geom_col(fill = "#087766", width = 0.75) +
  facet_wrap(vars(item), labeller = label_both) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(x = "Modalité de réponse", y = "Part parmi les réponses")` }),
      prose(`### Une boîte à moustaches pour résumer

Dans une boîte à moustaches, le trait central représente la médiane et la boîte va du premier au troisième quartile. Les moustaches s’étendent jusqu’aux observations les plus éloignées encore à moins de 1,5 fois l’écart interquartile. Les points au-delà restent des observations et demandent un examen selon le protocole.

Les points individuels ajoutés à une boîte aident à voir la taille des groupes ou des valeurs répétées. \`geom_jitter()\` déplace légèrement les points. Pour des catégories ordonnées, gardez la hauteur intacte si elle doit représenter le score exact.`),
      exercise({ title: "Inspecter la distribution des contributions", code: `cooperation |>
  filter(role == "Contribution") |>
  ggplot(aes(x = tour_1)) +
  geom_histogram(binwidth = 0.25, boundary = 0, fill = "#087766", colour = "white") +
  labs(x = "Contribution au tour 1 (€)", y = "Personnes")`, prompt: "Passez à une largeur de 0,5 €. Décrivez un motif stable et un détail qui change entre les deux figures.", hint: "L’argument binwidth définit la largeur en euros." }),
      exercise({ title: "Comparer les réponses dans les deux conditions", code: `contact |>
  filter(item == 1) |>
  ggplot(aes(condition, reponse)) +
  geom_boxplot(width = 0.5, fill = "#c2e9dd") +
  labs(x = NULL, y = "Réponse à l’item 1 (1–9)")`, prompt: "Remplacez l’item 1 par l’item 3. Pourquoi compléter cette figure par un graphique des fréquences ?", interpretation: "Une boîte résume quelques quantiles. Deux conditions peuvent partager une médiane et présenter des distributions différentes sur l’échelle de 1 à 9." }),
    ],
  },
  evolutions: {
    intro: "Tracer les trajectoires et séparer les résultats individuels des résumés par tour.",
    blocks: [
      prose(`### Grouper pour relier les bons points

Avec des mesures répétées, définir \`group = id\` demande à \`geom_line()\` de relier les observations d’une même personne. Sans ce regroupement, ggplot2 peut relier des personnes différentes. Gardez aussi le bon ordre des tours sur l’axe.

Pour le jeu A de GIPO, on compare seulement les tours 1 à 4 chez les personnes du rôle Contribution. Le tour supplémentaire suit des règles différentes et peut faire l’objet d’une figure dédiée.`),
      exercise({ title: "Afficher les trajectoires d’un groupe", code: `premier_groupe <- contributions |>
  filter(groupe == "G0001", role == "Contribution", tour <= 4)

ggplot(premier_groupe, aes(tour, euros, group = id, colour = id)) +
  geom_line(linewidth = 0.9) +
  geom_point() +
  scale_x_continuous(breaks = 1:4) +
  scale_y_continuous(limits = c(0, 2)) +
  labs(x = "Tour", y = "Contribution (€)", colour = "Personne")`, prompt: "Passez au groupe G0002 puis comparez les deux groupes côte à côte avec facet_wrap().", hint: "Filtrez avec groupe %in% c(\"G0001\", \"G0002\"). Ajoutez facet_wrap(vars(groupe)).", solution: `contributions |>
  filter(groupe %in% c("G0001", "G0002"), role == "Contribution", tour <= 4) |>
  ggplot(aes(tour, euros, group = id)) +
  geom_line(colour = "#087766", alpha = 0.55) +
  geom_point(colour = "#087766") +
  facet_wrap(vars(groupe)) +
  scale_x_continuous(breaks = 1:4) +
  scale_y_continuous(limits = c(0, 2)) +
  labs(x = "Tour", y = "Contribution (€)")` }),
      prose(`### Ajouter un résumé sans mélanger les niveaux

On peut superposer des lignes fines pour quelques individus et une ligne plus épaisse pour une moyenne, à condition d’indiquer les échantillons associés. \`summarise()\` crée une table à la granularité souhaitée. Dans une couche qui utilise une autre table, \`inherit.aes = FALSE\` évite d’hériter d’une variable absente, par exemple \`id\`.`),
      exercise({ title: "Superposer une moyenne aux trajectoires", code: `donnees <- contributions |>
  filter(role == "Contribution", tour <= 4)

moyennes <- donnees |>
  group_by(tour) |>
  summarise(euros = mean(euros, na.rm = TRUE))

ggplot(donnees, aes(tour, euros, group = id)) +
  geom_line(alpha = 0.09, colour = "#52746c") +
  geom_line(data = moyennes, aes(tour, euros),
            inherit.aes = FALSE, colour = "#087766", linewidth = 1.4) +
  scale_x_continuous(breaks = 1:4) +
  labs(x = "Tour", y = "Contribution (€)")`, prompt: "Ajoutez les points de la moyenne et un sous-titre qui explique ce que représente chaque couche.", hint: "La couche geom_point() peut utiliser les mêmes arguments data, aes et inherit.aes que la ligne des moyennes." }),
      question("À partir des lignes tracées, peut-on conclure que les quatre tours sont quatre échantillons indépendants ?", "Les mêmes personnes reviennent à plusieurs tours. Elles jouent aussi avec les mêmes partenaires au sein d’une session. Le graphique décrit des trajectoires. Une analyse d’incertitude doit tenir compte de cette structure."),
    ],
  },
  finitions: {
    intro: "Rendre le graphique autonome grâce aux échelles, aux libellés, aux facettes et au thème.",
    blocks: [
      prose(`### Quatre commandes pour finaliser

- Pour les **échelles**, \`scale_x_continuous()\` règle les graduations numériques. \`scale_fill_manual()\` associe des couleurs à des groupes. \`scales::label_percent()\` affiche des proportions en pourcentages.
- Pour les **coordonnées**, \`coord_cartesian()\` agrandit une zone en gardant les données pour les calculs des couches. Une limite d’échelle élimine les valeurs hors de ses bornes avant certaines transformations.
- Pour les **facettes**, \`facet_wrap(vars(item))\` répète le graphique par item. Des axes communs facilitent la comparaison.
- Pour le **texte et le thème**, \`labs()\` donne un titre, des noms d’axes et une légende. \`theme_minimal()\` règle l’apparence. \`theme()\` permet ensuite d’affiner des détails.

Examinez les libellés à la taille de publication. Ajoutez l’unité, le périmètre et la source lorsque le graphique doit circuler seul.`),
      exercise({ title: "Comparer des proportions par condition", code: `contact |>
  filter(item == 1) |>
  count(condition, reponse) |>
  group_by(condition) |>
  mutate(part = n / sum(n)) |>
  ggplot(aes(factor(reponse), part, fill = condition)) +
  geom_col(show.legend = FALSE, width = 0.75) +
  facet_wrap(vars(condition)) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(
    title = "Réponses au premier item de contact intergroupe",
    x = "Réponse (1–9)", y = "Part parmi les réponses",
    caption = "Source : Klein et al. (2014), Many Labs 1"
  ) +
  theme_minimal(base_size = 13)`, prompt: "Appliquez la même couleur aux deux panneaux. Ajoutez un sous-titre qui précise pourquoi les deux panneaux ont des axes identiques.", hint: "Retirez fill = condition de aes() et fixez fill dans geom_col(). Utilisez subtitle dans labs()." }),
      note("Exporter une figure", "Dans l’atelier, le bouton au-dessus du graphique permet de télécharger le PNG affiché. Vérifiez le rendu des axes, de la légende et des caractères accentués dans le fichier final."),
    ],
  },
  pratique: {
    intro: "Produire une figure complète à partir d’une question formulée avant de coder.",
    blocks: [
      prose(`### Consigne · 40 minutes

La répartition des réponses à l’item 1 de Many Labs 1 est-elle similaire dans les deux conditions ?

1. **5 min** — Identifiez l’unité, la variable, les conditions et le dénominateur.
2. **10 min** — Construisez un tableau de proportions. Vérifiez qu’elles se somment à 1 dans chaque condition (à l’arrondi près).
3. **15 min** — Tracez une figure comparable entre conditions. Donnez-lui un titre, des axes et une source.
4. **10 min** — Échangez votre graphique. Demandez à l’autre personne de le lire sans voir votre code. Écrivez une phrase descriptive et une limite de l’analyse.`),
      exercise({ title: "Construire votre figure de comparaison", code: `# 1. Isoler l’item 1.
# 2. Calculer les proportions au sein de chaque condition.
# 3. Tracer les réponses avec des échelles comparables.
contact |> filter(item == 1) |> slice_head(n = 5)`, prompt: "Votre figure doit permettre de comparer les neuf modalités entre conditions et préciser qu’elle décrit les réponses observées à un seul item.", hint: "Comptez avec count(condition, reponse), calculez part après group_by(condition), puis superposez de petites courbes de fréquences ou utilisez des barres en facettes.", solution: `bilan <- contact |>
  filter(item == 1) |>
  count(condition, reponse) |>
  group_by(condition) |>
  mutate(part = n / sum(n))

bilan |> summarise(total = sum(part))

ggplot(bilan, aes(factor(reponse), part)) +
  geom_col(fill = "#087766") +
  facet_wrap(vars(condition)) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(title = "Les réponses au premier item selon la condition",
       subtitle = "Part par modalité parmi les réponses observées",
       x = "Réponse (1–9)", y = "Part",
       caption = "Source : Klein et al. (2014), Many Labs 1") +
  theme_minimal()`, interpretation: "Comparez les formes et les catégories les plus fréquentes. Ajoutez à votre commentaire que la figure ne montre ni les autres items ni les variations potentielles entre sites." }),
    ],
  },
};
