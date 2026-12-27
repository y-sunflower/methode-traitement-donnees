import { contributeurs, contributions, lire } from "./code";
import { data, exercise, prose, question, type Lesson } from "./types";

export const ggplot2: Record<string, Lesson> = {
  grammaire: {
    blocks: [
      data("cooperation"),
      exercise({
        title: "Poser les axes",
        code: `${lire("cooperation")}
contributeurs <- filter(cooperation, role == "Contribution")
ggplot(contributeurs, aes(x = tour_1, y = tour_4))`,
        prompt:
          "Exécutez et ouvrez **Graphiques**. `ggplot()` reçoit la table. `aes()` associe une colonne à chaque axe. Les points apparaîtront quand vous ajouterez une couche.",
      }),
      exercise({
        title: "Ajouter les points",
        code: `${contributeurs}

ggplot(contributeurs, aes(x = tour_1, y = tour_4)) +
  geom_point()`,
        prompt:
          'Le signe `+` ajoute la couche `geom_point()`. Passez de `tour_4` à `tour_2`. Ajoutez ensuite `colour = "#087766", alpha = 0.45` entre les parenthèses de `geom_point()`.',
        solution: `${contributeurs}

ggplot(contributeurs, aes(x = tour_1, y = tour_2)) +
  geom_point(colour = "#087766", alpha = 0.45)`,
      }),
      exercise({
        title: "Repérer qui a augmenté sa contribution",
        code: `${contributeurs}

ggplot(contributeurs, aes(x = tour_1, y = tour_4)) +
  geom_abline(slope = 1, intercept = 0, linetype = "dashed") +
  geom_point(alpha = 0.45)`,
        prompt:
          "Repérez un point au-dessus et un point sous la diagonale. Décrivez le changement pour chacune des personnes représentées.",
        interpretation:
          "Au-dessus, la contribution du tour 4 est plus élevée. En dessous, elle est plus faible. Plusieurs personnes peuvent partager un même point.",
      }),
      question(
        "Que change la position de colour ?",
        'Dans `geom_point(colour = "#087766")`, la couleur est fixe. Dans `aes(colour = role)`, elle dépend d\'une colonne et ggplot2 peut créer une légende.',
      ),
    ],
  },
  distributions: {
    blocks: [
      prose(
        `Un histogramme compte les valeurs par intervalle. Sa forme peut changer avec la largeur des classes. Pour une question à cinq choix ordonnés, utilisez une barre par modalité.`,
      ),
      exercise({
        title: "Comparer deux histogrammes",
        code: `${lire("cooperation")}

cooperation |>
  filter(role == "Contribution") |>
  ggplot(aes(x = tour_1)) +
  geom_histogram(
    binwidth = 0.25,
    boundary = 0,
    fill = "#087766",
    colour = "white"
  ) +
  labs(x = "Contribution au tour 1 (€)", y = "Personnes")`,
        prompt:
          "Comparez `binwidth = 0.25` et `binwidth = 0.5`. Trouvez un motif qui reste visible et un détail qui disparaît. Essayez ensuite une largeur de `0.1`. Laquelle des trois figures choisiriez-vous pour montrer combien de personnes ont versé la mise maximale ? Pourquoi ?",
      }),
      data("appartenance"),
      exercise({
        title: "Compter les réponses à un item",
        code: `${lire("appartenance")}

appartenance |>
  filter(item == 1) |>
  ggplot(aes(x = factor(reponse))) +
  geom_bar() +
  labs(x = "Modalité de réponse", y = "Effectif")`,
        prompt:
          "`factor(reponse)` traite les valeurs 1 à 5 comme des catégories ordonnées par leurs niveaux. Comparez les items 1 et 2 en changeant le filtre. Pour chaque item, notez la modalité la plus fréquente et vérifiez-la avec `count(reponse, sort = TRUE)`.",
      }),
    ],
  },
  comparer: {
    blocks: [
      prose(`## Comparer des parts

\`geom_bar()\` compte les lignes. \`geom_col()\` trace les hauteurs que vous avez calculées. Pour comparer des parts, le dénominateur se calcule dans chaque groupe.`),
      exercise({
        title: "Comparer deux items en facettes",
        code: `${lire("appartenance")}

appartenance |>
  filter(item %in% c(1, 2)) |>
  count(item, reponse) |>
  group_by(item) |>
  mutate(part = n / sum(n)) |>
  ggplot(aes(factor(reponse), part)) +
  geom_col(fill = "#087766") +
  facet_wrap(vars(item), labeller = label_both) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(x = "Modalité de réponse", y = "Part parmi les réponses")`,
        prompt:
          "Ajoutez l'item 10. Expliquez pourquoi chaque panneau a son propre dénominateur. Enlevez `group_by(item)` et comparez la lecture des pourcentages, puis remettez-le.",
      }),
      prose(`## Lire une boîte à moustaches

Le trait central indique la médiane et la boîte va du premier au troisième quartile. Les moustaches atteignent les observations les plus éloignées encore dans la limite de 1,5 fois l'écart interquartile. Les points au-delà restent des observations.`),
      exercise({
        title: "Comparer les réponses dans les deux conditions",
        code: `${lire("contact")}

contact |>
  filter(item == 1) |>
  ggplot(aes(condition, reponse)) +
  geom_boxplot(width = 0.5, fill = "#c2e9dd") +
  labs(x = NULL, y = "Réponse à l'item 1 (1–9)")`,
        prompt:
          "Relevez les médianes et les quartiles. Refaites la figure pour l'item 3. En binôme, comparez ce que vous voyez ici et ce qui serait visible avec les fréquences par modalité.",
        interpretation:
          "Une boîte résume quelques quantiles. Deux conditions peuvent partager une médiane et présenter des distributions différentes sur l'échelle de 1 à 9.",
      }),
    ],
  },
  evolutions: {
    blocks: [
      prose(
        `Avec des mesures répétées, \`group = id\` demande à \`geom_line()\` de relier les observations d'une même personne. Pour le jeu A de GIPO, comparez les tours 1 à 4 chez le rôle Contribution. Le tour supplémentaire suit des règles différentes.`,
      ),
      exercise({
        title: "Tracer les trajectoires d'un groupe",
        code: `${contributions}

premier_groupe <- contributions |>
  filter(groupe == "G0001", role == "Contribution", tour <= 4)

ggplot(premier_groupe, aes(tour, euros, group = id, colour = id)) +
  geom_line() +
  geom_point() +
  scale_x_continuous(breaks = 1:4) +
  scale_y_continuous(limits = c(0, 2)) +
  labs(x = "Tour", y = "Contribution (€)", colour = "Personne")`,
        prompt:
          "Passez au groupe G0002. Comparez les deux groupes côte à côte. Repérez une trajectoire que la moyenne du groupe pourrait masquer.",
        hint: 'Utilisez `groupe %in% c("G0001", "G0002")` et ajoutez `facet_wrap(vars(groupe))`.',
        solution: `${contributions}

contributions |>
  filter(groupe %in% c("G0001", "G0002"), role == "Contribution", tour <= 4) |>
  ggplot(aes(tour, euros, group = id, colour = id)) +
  geom_line() +
  geom_point() +
  facet_wrap(vars(groupe)) +
  scale_x_continuous(breaks = 1:4) +
  scale_y_continuous(limits = c(0, 2)) +
  labs(x = "Tour", y = "Contribution (€)", colour = "Personne")`,
      }),
      exercise({
        title: "Superposer une moyenne",
        code: `${contributions}

donnees <- contributions |>
  filter(role == "Contribution", tour <= 4)

moyennes <- donnees |>
  group_by(tour) |>
  summarise(euros = mean(euros, na.rm = TRUE))

ggplot(donnees, aes(tour, euros, group = id)) +
  geom_line(alpha = 0.09, colour = "#52746c") +
  geom_line(
    data = moyennes,
    aes(tour, euros),
    inherit.aes = FALSE,
    colour = "#087766",
    linewidth = 1.4
  ) +
  scale_x_continuous(breaks = 1:4) +
  labs(x = "Tour", y = "Contribution (€)")`,
        prompt:
          "`inherit.aes = FALSE` évite que la couche des moyennes cherche la colonne `id`. Ajoutez les points de la moyenne et un sous-titre qui explique les couches. Remplacez ensuite la moyenne par la médiane et comparez les lignes résumées.",
      }),
      question(
        "Les quatre points de la moyenne proviennent-ils de quatre échantillons indépendants ?",
        "Les mêmes personnes reviennent à plusieurs tours. Elles jouent aussi avec les mêmes partenaires au sein d'une session. Une analyse d'incertitude doit tenir compte de cette structure.",
      ),
    ],
  },
  finitions: {
    blocks: [
      prose(
        `\`labs()\` définit les textes, \`scale_*()\` règle les axes et couleurs, et \`theme()\` modifie leur apparence. \`coord_cartesian()\` zoome en conservant les données pour les calculs des couches.`,
      ),
      exercise({
        title: "Rendre la figure autonome",
        code: `${lire("contact")}

contact |>
  filter(item == 1) |>
  count(condition, reponse) |>
  group_by(condition) |>
  mutate(part = n / sum(n)) |>
  ggplot(aes(factor(reponse), part, fill = condition)) +
  geom_col(show.legend = FALSE, width = 0.75) +
  facet_wrap(vars(condition)) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(x = "Réponse", y = "Part") +
  theme_minimal(base_size = 13)`,
        prompt:
          "Donnez à la figure un titre, indiquez l'échelle 1–9 et ajoutez la source Klein et al. (2014), Many Labs 1. Appliquez la même couleur aux deux panneaux. Téléchargez le PNG et vérifiez la lisibilité à la taille prévue.",
        hint: "Fixez `fill` dans `geom_col()` hors de `aes()`. Utilisez `title`, `caption` et `x` dans `labs()`.",
      }),
      question(
        "Pourquoi garder des axes communs aux deux panneaux ?",
        "Des barres de même hauteur représentent la même proportion. Des échelles indépendantes masqueraient ou amplifieraient les différences entre conditions.",
      ),
      prose(
        `Retrouvez les arguments des échelles, des légendes et des thèmes dans la [référence ggplot2](https://ggplot2.tidyverse.org/reference/).`,
      ),
    ],
  },
  pratique: {
    blocks: [
      prose(`La répartition des réponses au premier item de Many Labs 1 est-elle similaire dans les deux conditions ?

1. Construisez le tableau de proportions et vérifiez que leur somme vaut 1 par condition.
2. Tracez deux versions. Faites d'abord des barres en facettes, puis des lignes ou des points sur des axes communs. Affichez les neuf modalités.
3. Échangez les versions en binôme. Demandez à l'autre personne laquelle l'aide le mieux à comparer une modalité précise et laquelle montre mieux les profils. Révisez les titres et les légendes selon ses réponses.
4. Refaites la comparaison sur un second item. Rédigez une phrase descriptive et une limite commune aux deux comparaisons.`),
      exercise({
        title: "Préparer les proportions et les tracer",
        code: `${lire("contact")}

contact |> filter(item == 1) |> slice_head(n = 5)`,
        hint: "Utilisez `count(condition, reponse)`, puis `group_by(condition)` et `mutate(part = n / sum(n))`. Pour relier les points, placez `colour = condition` dans `aes()`.",
        solution: `${lire("contact")}

bilan_items <- contact |>
  filter(item == 1) |>
  count(condition, reponse) |>
  group_by(condition) |>
  mutate(part = n / sum(n))

bilan_items |> summarise(total = sum(part))

ggplot(bilan_items, aes(factor(reponse), part)) +
  geom_col(fill = "#087766") +
  facet_wrap(vars(condition)) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(
    title = "Réponses au premier item selon la condition",
    x = "Réponse (1–9)",
    y = "Part des réponses",
    caption = "Many Labs 1, Klein et al. (2014)"
  ) +
  theme_minimal()

ggplot(bilan_items, aes(reponse, part, colour = condition)) +
  geom_line() +
  geom_point() +
  scale_x_continuous(breaks = 1:9) +
  scale_y_continuous(labels = scales::label_percent()) +
  labs(x = "Réponse (1–9)", y = "Part des réponses", colour = "Condition") +
  theme_minimal()`,
      }),
    ],
  },
};
