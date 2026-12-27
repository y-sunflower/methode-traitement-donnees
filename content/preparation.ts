import { data, exercise, note, prose, question, type Lesson } from "./types";

export const preparation: Record<string, Lesson> = {
  inspecter: {
    intro: "Lire un fichier et comprendre ce que représente chaque ligne avant de modifier quoi que ce soit.",
    blocks: [
      prose(`### Partir de la question

Dans la réplication Many Labs 1, on compare les intentions d’interagir après deux tâches. Dans une condition, les personnes imaginent un contact intergroupe. Dans l’autre, elles effectuent la tâche contrôle. Avant d’estimer une différence, repérez **la condition**, **la mesure** et **l’unité d’observation**.

Cherchez l’identifiant \`P0001\` dans le tableau. La répétition d’un identifiant est attendue puisque la personne répond à plusieurs items. Essayez ensuite le filtre de condition et triez les réponses.`),
      data("contact"),
      prose(`### Du CSV au tibble

Un fichier CSV contient des lignes de texte séparées en colonnes. \`read_csv()\` de readr le transforme en **tibble**, la table du tidyverse. \`<-\` donne un nom au résultat. \`glimpse()\` résume les dimensions, les noms et le type des colonnes. \`chr\` désigne du texte et \`dbl\` du numérique. Un identifiant peut ressembler à un nombre et reste une étiquette.

Les fichiers du cours sont déjà disponibles dans webR. Exécutez le code, puis comparez l’aperçu R au tableau interactif.`),
      exercise({ title: "Lire les premières lignes", code: `contact <- read_csv("contact.csv", show_col_types = FALSE)
glimpse(contact)
slice_head(contact, n = 6)`, prompt: "Affichez huit lignes et comptez le nombre de colonnes indiqué par glimpse().", hint: "Changez uniquement la valeur de l’argument n dans slice_head().", solution: `contact <- read_csv("contact.csv", show_col_types = FALSE)
glimpse(contact)
slice_head(contact, n = 8)`, interpretation: "Le fichier comporte 25 309 lignes et cinq colonnes. Il contient des réponses, avec au plus une réponse à chaque item par personne." }),
      question("Pourquoi 25 309 lignes ne signifie-t-il pas 25 309 personnes ?", "Une même personne peut répondre à quatre items. Comptez les identifiants distincts avec `summarise(personnes = n_distinct(id))`. Le fichier contient 6 336 personnes."),
    ],
  },
  transformer: {
    intro: "Enchaîner des verbes dplyr et choisir le bon dénominateur.",
    blocks: [
      prose(`### Une étape à la fois

\`|>\` envoie la table obtenue à la fonction suivante. Lisez le pipeline de haut en bas. \`select()\` conserve des colonnes, \`filter()\` des lignes, \`mutate()\` crée ou modifie une colonne, \`arrange()\` change l’ordre. Le test d’égalité s’écrit \`==\`. Plusieurs conditions séparées par une virgule dans \`filter()\` doivent toutes être vraies.

\`count()\` dénombre des lignes dans chaque groupe. Avec \`group_by()\` puis \`summarise()\` on demande explicitement une ligne de résumé par groupe. Dans un résumé, \`n()\` compte les lignes et \`n_distinct(id)\` les personnes représentées.`),
      exercise({ title: "Isoler un item et trier les réponses", code: `contact |>
  filter(item == 1) |>
  select(id, site, condition, reponse) |>
  arrange(desc(reponse)) |>
  slice_head(n = 8)`, prompt: "Gardez l’item 2 et uniquement la condition Contact imaginé. Affichez les huit réponses les plus faibles.", hint: "Enlevez desc() pour trier du plus petit au plus grand. Le texte doit être entre guillemets.", solution: `contact |>
  filter(item == 2, condition == "Contact imaginé") |>
  select(id, site, condition, reponse) |>
  arrange(reponse) |>
  slice_head(n = 8)` }),
      exercise({ title: "Résumer au bon niveau", code: `contact |>
  group_by(condition) |>
  summarise(reponses = n(), personnes = n_distinct(id))`, prompt: "Calculez par condition le nombre de personnes et la médiane des réponses à l’item 1. Nommez l’objet résultat bilan.", hint: "Filtrez avant de regrouper. Ajoutez mediane = median(reponse) dans summarise().", solution: `bilan <- contact |>
  filter(item == 1) |>
  group_by(condition) |>
  summarise(personnes = n_distinct(id), mediane = median(reponse))
bilan`, interpretation: "À l’échelle de cet item, le nombre de lignes égale le nombre de personnes ayant répondu. Certaines personnes n’apparaissent pas dans ce sous-ensemble." }),
      note("Dénominateur", "Pour comparer la part de réponses élevées, décidez d’abord si vous voulez décrire les personnes ayant répondu à l’item ou l’ensemble des personnes de l’étude. Indiquez ce choix avec le résultat."),
    ],
  },
  nettoyer: {
    intro: "Vérifier les clés, distinguer les absences réelles des absences structurelles et examiner les valeurs atypiques.",
    blocks: [
      prose(`### Auditer les clés et les bornes

Une **clé** identifie ce que la ligne représente. Ici, \`id\` et \`item\` identifient une réponse. Une ligne en double peut provenir d’un réimport. Deux lignes portant la même clé et des réponses différentes exigent un retour à la source. Vérifiez la clé avec \`count()\` et les bornes attendues avec \`between()\`.

Sur une table réelle, gardez le fichier d’origine et écrivez les décisions de nettoyage dans un script. Pour harmoniser des libellés, \`str_squish()\` retire les espaces superflus. Ne fusionnez des modalités qu’après avoir vérifié leur sens.`),
      exercise({ title: "Vérifier plutôt que supprimer", code: `contact |> count(id, item) |> filter(n > 1)
contact |> filter(!between(reponse, 1, 9))`, prompt: "Vérifiez aussi si une personne apparaît dans plusieurs conditions. Une vérification peut renvoyer zéro ligne.", hint: "Gardez d’abord les couples distincts id et condition avec distinct(id, condition).", solution: `contact |>
  distinct(id, condition) |>
  count(id) |>
  filter(n > 1)`, interpretation: "Un tableau vide est un résultat d’audit. Les vérifications portent sur le fichier pédagogique et les règles qui viennent d’être définies." }),
      prose(`### Quatre façons d’avoir une case vide

- Sous l’hypothèse **MCAR** (complètement au hasard), la probabilité d’absence ne dépend ni des variables observées ni de la valeur absente.
- Sous l’hypothèse **MAR** (au hasard conditionnellement), à variables observées fixées, la probabilité d’absence ne dépend plus de la valeur absente.
- Sous l’hypothèse **MNAR** (non au hasard), la probabilité d’absence dépend encore d’une information non observée, par exemple de la réponse qui manque.
- Une valeur est absente **par construction** lorsque la mesure est sans objet pour cette personne.

Ces mécanismes sont des hypothèses. Le fichier seul permet de repérer des motifs, et le protocole aide à les interpréter.`),
      question("Une version du formulaire, enregistrée pour tout le monde, omet parfois une question. Quel mécanisme est plausible ?", "MAR si, une fois la version du formulaire connue, l’absence est indépendante de la valeur exacte de la réponse. Une interruption purement aléatoire serait compatible avec MCAR. Un refus lié à la réponse elle-même est compatible avec MNAR."),
      exercise({ title: "Rendre visibles les réponses absentes", code: `contact |>
  complete(nesting(id, site, condition), item = 1:4) |>
  group_by(item) |>
  summarise(absentes = sum(is.na(reponse)))`, prompt: "Ajoutez la condition au regroupement pour examiner si la non-réponse varie selon le groupe.", hint: "nesting() conserve les combinaisons personne–site–condition effectivement observées.", solution: `contact |>
  complete(nesting(id, site, condition), item = 1:4) |>
  group_by(item, condition) |>
  summarise(absentes = sum(is.na(reponse)), .groups = "drop")`, interpretation: "Le complément équilibre les quatre emplacements pour chaque personne déjà représentée dans le fichier. Il ne retrouve pas les personnes absentes de l’export entier." }),
      question("Un montant de 2 € est rare dans un groupe, mais autorisé. Un montant de 20 € apparaît alors que la mise est limitée à 2 €. Même décision ?", "Conservez la valeur de 2 € si le protocole s’applique et que rien ne signale une erreur. Inspectez la source, l’unité et les règles pour 20 €. Si c’est une erreur sans correction possible, documentez sa mise à `NA`. Pour une valeur extrême valide, comparez par exemple moyenne et médiane avant de conclure."),
    ],
  },
  restructurer: {
    intro: "Transformer des mesures répétées et distinguer un zéro réel d’un tour sans objet.",
    blocks: [
      prose(`### Une colonne par variable

GIPO présente quatre tours sous les mêmes règles et un tour supplémentaire. Le fichier **large** comporte une ligne par personne et une colonne par tour. Sélectionnez le rôle Sanction dans le tableau et comparez les quatre premières colonnes de tours à la cinquième. Pour les quatre premiers tours, ce rôle pouvait sanctionner et n’avait pas la possibilité de contribuer. Le CSV pédagogique représente ces cas avec une case vide. Un zéro dans le rôle Contribution signifie que la personne a choisi de ne rien verser.

Le format **long** réunit le numéro de tour dans une colonne et le montant dans une autre. Il facilite les résumés par tour et les tracés avec ggplot2.`),
      data("cooperation"),
      exercise({ title: "Passer un jeu de coopération au format long", code: `contributions <- cooperation |>
  pivot_longer(
    starts_with("tour_"),
    names_to = "tour",
    names_prefix = "tour_",
    names_transform = list(tour = as.integer),
    values_to = "euros"
  )
slice_head(contributions, n = 10)`, prompt: "Comptez les lignes et les montants observés pour chaque rôle aux tours 1 à 4.", hint: "Les lignes sans montant restent présentes après pivot_longer(). Utilisez filter(tour <= 4), group_by(role) et sum(!is.na(euros)).", solution: `contributions |>
  filter(tour <= 4) |>
  group_by(role) |>
  summarise(lignes = n(), montants = sum(!is.na(euros)))`, interpretation: "Chaque rôle occupe 528 emplacements sur les quatre tours. Les 528 montants observés appartiennent tous au rôle Contribution." }),
      prose(`### Revenir au format large

\`pivot_wider()\` prend les valeurs de \`names_from\` pour nommer les nouvelles colonnes et celles de \`values_from\` pour remplir les cellules. Vérifiez que chaque combinaison ligne–colonne correspond à une seule valeur avant le pivot. Par exemple, \`contact |> pivot_wider(names_from = item, names_prefix = "item_", values_from = reponse)\` donne une ligne par personne et rend les réponses absentes explicites.`),
      note("À retenir", "Dans une analyse, notez l’unité de chaque table, le traitement des absences et la raison de chaque exclusion. Gardez le CSV de départ pour pouvoir rejouer les étapes."),
    ],
  },
};
