import { contributions, lire, tidyverse } from "./code";
import { data, exercise, prose, question, type Lesson } from "./types";

export const preparation: Record<string, Lesson> = {
  "premiers-pas": {
    blocks: [
      prose(
        `Les éditeurs du cours partagent la même session dans cet onglet. Vous pourrez donc utiliser dans un autre éditeur un objet que vous avez déjà créé. Recharger la page relance R.`,
      ),
      exercise({
        title: "Faire un calcul",
        code: `12 + 8`,
        prompt:
          "1. Exécutez le code. La console affiche `[1] 20`. Le nombre entre crochets indique la position du premier résultat.\n2. Remplacez `+` par `*`, puis relancez.\n3. Sur une deuxième ligne, ajoutez `(12 + 8) / 2` et vérifiez les deux résultats.",
        solution: `12 * 8
(12 + 8) / 2`,
      }),
      exercise({
        title: "Donner un nom à un résultat",
        code: `total <- 12 + 8
total`,
        prompt:
          "La flèche `<-` range la valeur à droite sous le nom à gauche. C’est la deuxième ligne, `total`, qui affiche la valeur. Exécutez, puis remplacez `8` par `18` et relancez.",
      }),
      exercise({
        title: "Réutiliser le résultat dans un autre éditeur",
        code: `total / 2`,
        prompt:
          "Exécutez sans recopier la ligne `total <- …`. Après la modification de l’exemple précédent, la console doit afficher `15`. Si R indique `object 'total' not found`, relancez l’éditeur précédent.",
      }),
      exercise({
        title: "Appeler une fonction",
        code: `scores <- c(3, 5, 7)
mean(scores)`,
        prompt:
          "`c()` rassemble les trois nombres et `mean()` calcule leur moyenne. Les valeurs transmises à une fonction se mettent entre parenthèses. Ajoutez un score de `9`, puis affichez aussi le plus grand score avec `max(scores)`.",
        solution: `scores <- c(3, 5, 7, 9)
mean(scores)
max(scores)`,
      }),
    ],
  },
  inspecter: {
    blocks: [
      prose(
        `Cherchez \`P0001\` dans le tableau. Comptez les lignes affichées et vérifiez ce qui change d’une ligne à l’autre.`,
      ),
      data("contact"),
      exercise({
        title: "Ouvrir le CSV",
        code: `${tidyverse}

reponses_contact <- read_csv("contact.csv", show_col_types = FALSE)
slice_head(reponses_contact, n = 3)`,
        prompt:
          "`library(tidyverse)` rend disponibles les fonctions du cours, comme `read_csv()` et `slice_head()`. `read_csv()` lit le fichier et `<-` donne un nom à la table. `slice_head()` affiche ses premières lignes. Changez `n = 3` en `n = 5`. Gardez les guillemets autour du nom du fichier et laissez le nombre sans guillemets.",
        solution: `${tidyverse}

reponses_contact <- read_csv("contact.csv", show_col_types = FALSE)
slice_head(reponses_contact, n = 5)`,
      }),
      exercise({
        title: "Lire les dimensions et les types",
        code: `${lire("contact", "reponses_contact")}

glimpse(reponses_contact)`,
        prompt:
          "Relevez les nombres de lignes et de colonnes. Quelles colonnes sont du texte (`chr`) et lesquelles sont numériques (`dbl`) ?",
        interpretation:
          "Le fichier comporte 25 309 lignes et cinq colonnes. `id`, `site` et `condition` sont du texte. `item` et `reponse` sont des nombres. Les répétitions d’un identifiant sont attendues puisque chaque ligne représente une réponse à un item.",
      }),
    ],
  },
  transformer: {
    blocks: [
      prose(
        `\`select()\` choisit des colonnes. \`filter()\` choisit des lignes. Chaque éditeur commence par charger le tidyverse et lire le fichier dont il a besoin.`,
      ),
      exercise({
        title: "Choisir des colonnes",
        code: `${lire("contact")}

colonnes_contact <- select(contact, id, reponse)
slice_head(colonnes_contact, n = 4)`,
        prompt:
          "Ajoutez `condition` entre `id` et `reponse`. Changez-les ensuite d’ordre et relancez. Comparez les en-têtes affichés.",
      }),
      exercise({
        title: "Garder les lignes qui répondent à une condition",
        code: `${lire("contact")}

item_un <- filter(contact, item == 1)
slice_head(item_un, n = 4)`,
        prompt:
          '`==` teste l’égalité. Remplacez `1` par `2`, puis ajoutez un deuxième test `condition == "Contrôle"`. Avec deux tests séparés par une virgule, les deux doivent être vrais.',
        solution: `${lire("contact")}

item_deux_controle <- filter(contact, item == 2, condition == "Contrôle")
slice_head(item_deux_controle, n = 4)`,
      }),
      exercise({
        title: "Enchaîner les étapes avec le pipe",
        code: `${lire("contact")}

contact |>
  filter(item == 1) |>
  select(id, condition, reponse) |>
  arrange(reponse) |>
  slice_head(n = 5)`,
        prompt:
          "Lisez le code de haut en bas. `|>` envoie la table obtenue à la fonction suivante. Affichez les cinq réponses les plus élevées à l’item 2 dans la condition Contact imaginé.",
        hint: "Utilisez `arrange(desc(reponse))` pour trier du plus grand au plus petit.",
        solution: `${lire("contact")}

contact |>
  filter(item == 2, condition == "Contact imaginé") |>
  select(id, condition, reponse) |>
  arrange(desc(reponse)) |>
  slice_head(n = 5)`,
      }),
    ],
  },
  resumer: {
    blocks: [
      exercise({
        title: "Compter des lignes par condition",
        code: `${lire("contact")}

contact |>
  filter(item == 1) |>
  count(condition)`,
        prompt:
          "Le résultat comporte une ligne par condition et une colonne `n`. Relancez pour l’item 2, puis essayez `count(condition, reponse)` pour obtenir un effectif par modalité.",
      }),
      prose(
        `\`group_by()\` définit les groupes et \`summarise()\` calcule un résumé dans chacun. \`n()\` compte les lignes. \`n_distinct(id)\` compte les identifiants distincts.`,
      ),
      exercise({
        title: "Compter les personnes et calculer la médiane",
        code: `${lire("contact")}

contact |>
  group_by(condition) |>
  summarise(reponses = n(), personnes = n_distinct(id))`,
        prompt:
          "Comparez les deux nombres. Filtrez l’item 1 avant de regrouper, puis ajoutez `mediane = median(reponse)`. Relevez l’effectif et la médiane dans chaque condition.",
        solution: `${lire("contact")}

contact |>
  filter(item == 1) |>
  group_by(condition) |>
  summarise(personnes = n_distinct(id), mediane = median(reponse))`,
        interpretation:
          "L’item 1 compte 3 166 réponses pour Contact imaginé et 3 157 pour Contrôle. Chacune a une médiane de 5. Une même médiane peut correspondre à des distributions différentes.",
      }),
      exercise({
        title: "Calculer une proportion",
        code: `${lire("contact")}

contact |>
  filter(item == 1) |>
  group_by(condition) |>
  summarise(n = n(), hautes = sum(reponse >= 6)) |>
  mutate(part = hautes / n)`,
        prompt:
          "`mutate()` ajoute une colonne. Remplacez `>= 6` par `>= 8` pour voir comment le seuil change les proportions. Dans une phrase, indiquez ce que `n` compte et à qui la proportion s’applique.",
      }),
    ],
  },
  nettoyer: {
    blocks: [
      prose(`## Clés et valeurs possibles

Le couple \`id\`–\`item\` identifie une réponse. Une ligne en double peut provenir d’un réimport. Si deux lignes partagent cette clé mais contiennent des réponses différentes, vérifiez l’export avant de décider. Les réponses possibles vont de 1 à 9.`),
      exercise({
        title: "Auditer une table",
        code: `${lire("contact")}

contact |> count(id, item) |> filter(n > 1)
contact |> filter(!between(reponse, 1, 9))`,
        prompt:
          "Expliquez ce qu’une ligne dans chacun des deux résultats signalerait. Vérifiez ensuite si une personne apparaît dans plusieurs conditions.",
        hint: "Gardez les couples avec `distinct(id, condition)`, puis comptez `id`.",
        solution: `${lire("contact")}

contact |>
  distinct(id, condition) |>
  count(id) |>
  filter(n > 1)`,
      }),
      prose(`## Valeurs manquantes

- **MCAR**. La probabilité d’absence est indépendante des données observées et de la valeur absente.
- **MAR**. Une fois les variables observées prises en compte, cette probabilité est indépendante de la valeur absente.
- **MNAR**. La probabilité d’absence dépend encore d’une information non observée, par exemple de la réponse qui manque.
- **Par construction**. La mesure est sans objet pour la personne dans cette situation.

Un fichier peut révéler des motifs d’absence. Le protocole et le contexte aident à choisir une explication plausible.`),
      question(
        "Une version du formulaire omet une question. Quel mécanisme est plausible ?",
        "MAR si, une fois la version du formulaire connue, l’absence est indépendante de la réponse. Une coupure sans relation avec les variables serait compatible avec MCAR. Un refus lié à la réponse elle-même est compatible avec MNAR.",
      ),
      exercise({
        title: "Compter les réponses absentes",
        code: `${lire("contact")}

contact |>
  complete(nesting(id, site, condition), item = 1:4) |>
  group_by(item) |>
  summarise(absentes = sum(is.na(reponse)))`,
        prompt:
          "`complete()` ajoute les emplacements manquants pour chaque personne présente dans le fichier. Comptez ensuite par item **et** par condition. Rédigez une phrase sur ce que ce comptage permet d’observer.",
        solution: `${lire("contact")}

contact |>
  complete(nesting(id, site, condition), item = 1:4) |>
  group_by(item, condition) |>
  summarise(absentes = sum(is.na(reponse)), .groups = "drop")`,
      }),
      question(
        "Une personne verse 2 € et une autre 20 €. La mise maximale est de 2 €. Que faites-vous ?",
        "Gardez les 2 € si rien ne signale une erreur. Inspectez la source, l’unité et les règles pour 20 €. Si c’est une erreur sans correction possible, documentez sa mise à `NA`. Pour une valeur extrême valide, comparez par exemple moyenne et médiane avant de conclure.",
      ),
    ],
  },
  restructurer: {
    blocks: [
      prose(
        `GIPO observe des contributions à plusieurs tours. Le fichier **large** comporte une ligne par personne et une colonne par tour. Sélectionnez **Sanction** dans le tableau. La contribution n’était prévue pour ce rôle qu’au tour 5. Une case vide signale alors un tour sans objet ou une valeur non observée. Un zéro signale une contribution de 0 €.`,
      ),
      data("cooperation"),
      exercise({
        title: "Mettre les tours dans une colonne",
        code: `${lire("cooperation")}

contributions <- cooperation |>
  pivot_longer(
    starts_with("tour_"),
    names_to = "tour",
    names_prefix = "tour_",
    names_transform = list(tour = as.integer),
    values_to = "euros"
  )
slice_head(contributions, n = 10)`,
        prompt:
          "Une ligne représente maintenant une personne à un tour. Affichez les lignes du groupe `G0001` au `tour == 2`. Combien ont un montant observé ?",
        solution: `${contributions}

contributions |>
  filter(groupe == "G0001", tour == 2) |>
  summarise(lignes = n(), montants = sum(!is.na(euros)))`,
        interpretation:
          "Il reste huit lignes, dont quatre avec un montant observé.",
      }),
      exercise({
        title: "Revenir au format large",
        code: `${lire("contact")}

contact |>
  pivot_wider(
    names_from = item,
    names_prefix = "item_",
    values_from = reponse
  ) |>
  slice_head(n = 5)`,
        prompt:
          "`names_from` donne les futures colonnes. `values_from` donne le contenu des cellules. Identifiez l’unité de chaque ligne et expliquez où apparaissent maintenant les réponses absentes.",
      }),
    ],
  },
  bilan: {
    blocks: [
      prose(`Produisez une table qui permettra de tracer l’évolution des contributions au jeu A de GIPO. Gardez les contributions observées aux tours 1 à 4 et résumez-les par tour. Affichez l’effectif, la moyenne et la médiane dans chaque ligne.

En binôme, comparez vos résultats. Repérez le tour où moyenne et médiane s’écartent le plus. Vérifiez le nombre de personnes et expliquez pourquoi les zéros doivent rester. Reprenez ensuite l’analyse pour deux groupes de votre choix et relevez une différence.`),
      exercise({
        title: "Préparer les résumés par tour",
        code: `${contributions}

contributions |> slice_head(n = 6)`,
        prompt:
          "Enregistrez le premier résultat dans `bilan_cooperation`. Vérifiez ensuite qu’une ligne correspond à un tour.",
        hint: "Filtrez `role` et `tour`, retirez les montants manquants avec `drop_na(euros)`, puis utilisez `group_by(tour)` et `summarise()`. Pour les deux groupes, ajoutez `groupe` au regroupement.",
        solution: `${contributions}

bilan_cooperation <- contributions |>
  filter(role == "Contribution", tour <= 4) |>
  drop_na(euros) |>
  group_by(tour) |>
  summarise(effectif = n(), moyenne = mean(euros), mediane = median(euros))
bilan_cooperation`,
      }),
    ],
  },
};
