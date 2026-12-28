import { lire } from "./code";
import { data, exercise, figures, prose, question, type Lesson } from "./types";

export const theorieDataviz: Record<string, Lesson> = {
  pourquoi: {
    blocks: [
      figures(
        "Le quartet d'Anscombe",
        "Le statisticien Francis Anscombe a construit ces quatre petits jeux de données en 1973 pour montrer l'intérêt de tracer ses données avant de les analyser. Chaque panneau montre un jeu de données et sa droite de régression.",
        [
          {
            file: "anscombe.png",
            alt: "Quatre nuages avec des droites d'ajustement semblables. Le premier est dispersé autour d'une droite, le deuxième suit une courbe, le troisième contient un point éloigné et le quatrième concentre ses points sur une verticale.",
          },
        ],
      ),
      figures(
        "Le Datasaurus Dozen",
        "Alberto Cairo a dessiné le dinosaure, puis Justin Matejka et George Fitzmaurice en ont tiré douze autres nuages en 2017, en déplaçant ses points petit à petit.",
        [
          {
            file: "datasaurus.png",
            alt: "Treize nuages de points, dont un dinosaure, des cercles, des lignes et une étoile.",
          },
        ],
      ),
    ],
  },
  diagnostic: {
    blocks: [
      figures(
        "Les interpellations à la frontière sud-ouest des États-Unis",
        "Fox News compare le nombre d'interpellations à la frontière sud-ouest des États-Unis, d'octobre à avril, pour 2011, 2012 et 2013, d'après les chiffres de la U.S. Border Patrol. [Article de Fox News sur ces chiffres](https://www.foxnews.com/politics/stats-show-surge-in-illegal-immigrant-border-traffic-despite-napolitano-claims).",
        [
          {
            file: "bad-chart-1.webp",
            alt: "Graphique en barres. Les valeurs affichées sont de 165 244 en 2011, 170 223 en 2012 et 192 298 en 2013.",
          },
        ],
        "La première graduation est à 155 000. En coupant le bas des barres, le graphique grossit l’écart visuel. Les interpellations augmentent d’environ 16 % de 2011 à 2013, alors que la dernière barre paraît plusieurs fois plus haute que la première.",
      ),
      figures(
        "Les prélèvements obligatoires en France de 2007 à 2013",
        "En mars 2015, le Front national diffuse ce graphique dans un tract pour les élections départementales. Les montants sont exprimés en milliards d’euros. [Graphique du tract reproduit par Les Décodeurs](https://www.lemonde.fr/les-decodeurs/article/2018/05/22/sept-conseils-pour-ne-pas-se-faire-avoir-par-les-representations-graphiques_5302680_4355770.html).",
        [
          {
            url: "https://img.lemde.fr/2018/05/21/0/0/534/558/664/0/75/0/159afb1_13905-1pfijh7.ho5k.jpg",
            alt: "Courbe des prélèvements obligatoires avec cinq montants indiqués, de 818,3 milliards d’euros en 2007 à 945,6 en 2013.",
          },
        ],
        "La hausse d’environ 16 % occupe presque toute la hauteur du graphique, sans graduation verticale pour donner un repère. La courbe relie aussi directement 2008 à 2011 et masque la baisse de 2009, où le montant est descendu à 795,8 milliards d’euros. Une courbe peut commencer au-dessus de zéro si son échelle reste lisible.",
      ),
      figures(
        "La cote de popularité de Jean-Luc Mélenchon en 2017",
        "Le journal de 20 heures de France 2 du 25 novembre 2017 présente l’évolution des opinions favorables à Jean-Luc Mélenchon entre mai et novembre. [Baromètre Ipsos–Le Point](https://www.ipsos.com/sites/default/files/ct/news/documents/2017-11/Rapport%20Barometre%20politique%20Ipsos%20Le%20Point_Novembre%202017_0.pdf#page=8) · [Capture d’antenne archivée par Alain Michel](https://web.archive.org/web/20210606005130/https://alain-michel.canoprof.fr/eleve/culture-numerique/2.Fake-news-et-manipulations-des-images-02/res/graphique03.jpg).",
        [
          {
            file: "france-2-popularite-melenchon-2017.jpg",
            alt: "Graphique diffusé par France 2. Mai 36 %, juin 32 %, juillet 34 %, septembre 31 %, octobre 30 %, novembre 28 %.",
            topFrame: { width: 577, height: 298 },
          },
        ],
        "La cote passe de 36 % en mai à 28 % en novembre, soit une baisse de 8 points. Cette baisse occupe une grande partie de la hauteur du tracé. Sans axe vertical gradué, la pente donne l’impression d’une chute beaucoup plus forte. Une échelle indiquée permettrait de juger l’ampleur de la baisse.",
      ),
      figures(
        "Les homicides par arme à feu en Floride",
        "En février 2014, Reuters publie une série sur les homicides par arme à feu en Floride à partir des chiffres du Florida Department of Law Enforcement. Une annotation situe l'adoption de la loi « Stand Your Ground » en 2005. [Graphique de Reuters repris par Pacific Standard](https://psmag.com/news/mislead-charts-stand-ground-laws-gun-deaths-79726/).",
        [
          {
            file: "bad-chart-4.webp",
            alt: "Graphique en aires des homicides par arme à feu en Floride. L'année 2005 est annotée.",
          },
        ],
        "Le zéro est placé en haut. Lorsque la courbe descend après 2005, le nombre d’homicides augmente. La proximité de cette hausse et de l’annotation sur la loi ne suffit pas à établir un lien de cause à effet.",
      ),
      figures(
        "La température moyenne mondiale",
        "National Review publie cette courbe sur Twitter en décembre 2015. Elle présente la température moyenne mondiale de 1880 à 2015, en degrés Fahrenheit. [Publication de National Review](https://x.com/NRO/status/676516015078039556).",
        [
          {
            file: "bad-chart-6.jpg",
            alt: "Courbe annuelle de la température moyenne mondiale de 1880 à 2015, en degrés Fahrenheit.",
          },
        ],
        "L’axe vertical couvre une plage bien plus large que les variations observées. La courbe paraît presque plate, ce qui masque la hausse sur la période. Des écarts par rapport à une moyenne de référence rendraient l’évolution plus lisible.",
      ),
      figures(
        "La perception de la criminalité violente",
        "CNN présente la part d'adultes qui considèrent la criminalité violente comme un très gros problème aux États-Unis. Les données proviennent d'enquêtes menées entre 2018 et 2021. [Rapport du Pew Research Center](https://www.pewresearch.org/wp-content/uploads/sites/20/2021/04/PP_2021.04.15_biden-100-days_REPORT.pdf#page=45).",
        [
          {
            file: "bad-chart-9.jpg",
            alt: "Graphique des résultats de quatre sondages. Avril 2021, 48 %. Juin 2020, 41 %. Mars 2019, 49 %. Octobre 2018, 52 %.",
          },
        ],
        "Les dates se lisent de la plus récente à la plus ancienne et sont espacées régulièrement malgré des intervalles différents. Dans l’ordre chronologique, le pourcentage passe de 52 % à 49 %, puis à 41 % avant de remonter à 48 %.",
      ),
      figures(
        "Les intentions de vote pour la présidentielle de 2027",
        "Franceinfo présente à l'antenne les intentions de vote au premier tour de la présidentielle de 2027, d'après un sondage Elabe pour La Tribune et BFMTV auprès de 1 501 personnes.",
        [
          {
            file: "bad-chart-7-bis.jpg",
            alt: "Graphique en barres des intentions de vote par candidature. Version A.",
            caption: "Version A",
          },
          {
            file: "bad-chart-7.jpg",
            alt: "Graphique en barres des intentions de vote par candidature. Version B.",
            caption: "Version B",
          },
        ],
        "**Version A.** Les deux barres étiquetées 5,5 % ont des hauteurs différentes. Les barres à 6,5 % et à 12 % ont presque la même hauteur.\n\n**Version B.** Les barres à 5,5 % ont désormais la même hauteur, mais celle à 6 % reste plus courte que celles à 5,5 %. Dans les deux versions, une échelle commune partant de zéro permettrait de comparer les scores.",
      ),
      figures(
        "Un sondage sur le Super Bowl",
        "Le Winnipeg Sun, un quotidien canadien, publie le résultat d'un vote organisé sur son site.",
        [
          {
            file: "bad-chart-2.webp",
            alt: "Diagramme circulaire du vote. Les étiquettes indiquent 73 % pour le non et 28 % pour le oui.",
          },
        ],
        "Le secteur étiqueté 73 % occupe environ un quart du cercle. Les valeurs affichées totalisent 101 %, ce qui peut venir des arrondis. De plus, « oui » et « non » ne répondent pas à la question sur la meilleure partie du Super Bowl.",
      ),
      figures(
        "L'expérimentation du cannabis aux États-Unis",
        "CBSN, la chaîne d'information en continu de CBS News, montre la part d'Américains qui disent avoir déjà essayé le cannabis. Les chiffres viennent de sondages de 1997, 2015 (« last year ») et 2016 (« today »). [Résultats du sondage publiés par CBS News](https://www.cbsnews.com/miami/news/support-for-legalized-marijuana-hits-new-high/).",
        [
          {
            file: "bad-chart-5.webp",
            alt: "Diagramme circulaire avec trois résultats datés sur l'expérimentation du cannabis.",
          },
        ],
        "Les trois pourcentages viennent de trois sondages distincts. Ils totalisent 128 % et ne sont donc pas des parts d’un même ensemble. Des points ou des barres placés par année permettraient de comparer les résultats sur une même échelle.",
      ),
      figures(
        "Les chances électorales de Julia Gillard",
        "Le Herald Sun, un quotidien de Melbourne, publie le résultat d'un vote de ses lecteurs. Il leur demandait si Julia Gillard, alors Première ministre australienne, pouvait gagner les prochaines élections fédérales.",
        [
          {
            file: "bad-chart-8.jpg",
            alt: "Diagramme des résultats du vote. Les étiquettes indiquent 10 % pour le oui (53 votes) et 90 % pour le non (517 votes).",
          },
        ],
        "Le grand secteur est vert, la couleur du oui, alors que 517 votes sur 570 sont des non. Les couleurs et les surfaces dessinent presque l’inverse du résultat annoncé.",
      ),
      figures(
        "L’élection présidentielle américaine de 2016",
        "En 2019, Lara puis Donald Trump partagent une carte des résultats de la présidentielle de 2016. Karim Douïeb publie cette animation en réponse. Lancez-la avec le bouton de lecture. [Animation de Karim Douïeb](https://x.com/karim_douieb/status/1181934417650040832) · [Publication relayée par Fox News](https://www.foxnews.com/politics/trump-dares-congress-brandishing-deep-red-2016-election-map-try-to-impeach-this).",
        [
          {
            url: "https://platform.twitter.com/embed/Tweet.html?id=1181934417650040832&hideThread=true",
            embed: true,
            alt: "Carte animée des résultats de la présidentielle américaine de 2016 par comté, en rouge et bleu.",
          },
        ],
        "Dans la première carte, un grand comté peu peuplé peut occuper plus de place qu’une ville qui compte bien davantage d’habitants. Les points sont dimensionnés selon la population des comtés. Leur couleur désigne encore un seul gagnant par comté, ce qui masque les voix données aux autres candidats.",
      ),
      figures(
        "Les dépenses militaires de six pays",
        "En janvier 2023, la Réserve fédérale de Saint-Louis publie les dépenses militaires de six pays entre 1992 et 2021, à partir des données du Stockholm International Peace Research Institute. [Publication d’origine de la Réserve fédérale de Saint-Louis](https://www.stlouisfed.org/on-the-economy/2023/jan/military-expenditures-how-top-spending-nations-compare).",
        [
          {
            file: "st-louis-fed-depenses-militaires.png",
            alt: "Six courbes de dépenses militaires, pour les États-Unis, la Chine, la Russie, le Royaume-Uni, l’Inde et l’Arabie saoudite.",
          },
        ],
        "Le croisement des courbes vers 2013 donne l’impression que la Chine dépasse les États-Unis. Les deux pays se lisent sur des axes différents, pourtant exprimés dans la même unité. En 2021, les dépenses des États-Unis sont d’environ 770 milliards de dollars, contre 270 pour la Chine.",
      ),
      figures(
        "Le produit intérieur brut de cinq pays en 2010",
        "La Maison-Blanche accompagne la retransmission du discours sur l’état de l’Union de Barack Obama, le 25 janvier 2011, d’un graphique comparant le produit intérieur brut de cinq pays. [Retransmission originale dans les archives de la Maison-Blanche](https://obamawhitehouse.archives.gov/photos-and-video/video/2011/01/26/2011-state-union-address-enhanced-version/index__q_page%3D13.html).",
        [
          {
            file: "state-of-the-union-2011-pib.png",
            alt: "Le PIB de cinq pays en 2010. États-Unis, 14 600 milliards de dollars. Chine, 5 700. Japon, 5 300. Allemagne, 3 300. France, 2 500.",
          },
        ],
        "Les diamètres suivent les montants, mais l’œil compare surtout les surfaces. Le PIB des États-Unis vaut environ 2,6 fois celui de la Chine, alors que son disque occupe environ six fois plus de surface.",
      ),
      figures(
        "L’âge au premier achat immobilier aux États-Unis",
        "En août 2025, Visual Capitalist présente l’âge médian des personnes qui achètent leur premier logement, d’après les données de la National Association of Realtors. [Publication de Visual Capitalist](https://www.visualcapitalist.com/sp/ter01-the-rising-age-of-first-time-home-buyers/).",
        [
          {
            url: "https://cdn.voronoiapp.com/public/images/d4231b59-3d71-4cad-97c1-dfd86a3dd577.jpeg",
            alt: "Infographie qui représente chaque âge médian par une échelle, de 30 ans en 2010 à 38 ans en 2024.",
          },
        ],
        "L’axe présente une rupture à 18 ans, mais les échelles dessinées continuent sous cette rupture. Entre 2010 et 2024, l’âge augmente d’environ 27 %. La dernière échelle paraît environ 50 % plus haute que la première. Des points sur un axe gradué permettraient de lire l’évolution sans assimiler la hauteur du dessin à l’âge.",
      ),
      figures(
        "Les diplômes de fin de lycée aux États-Unis",
        "En décembre 2015, la Maison-Blanche publie les taux d’obtention du diplôme de fin de lycée de 2007–2008 à 2013–2014. [Publication d’origine de la Maison-Blanche](https://x.com/ObamaWhiteHouse/status/677189256834609152) · [Graphique repris par Quartz](https://qz.com/580859/the-most-misleading-charts-of-2015-fixed).",
        [
          {
            file: "maison-blanche-diplomes-2015.jpg",
            alt: "Sept piles de livres représentant les taux d’obtention du diplôme de fin de lycée. Les taux affichés vont de 75 % à 82 %.",
          },
        ],
        "La pile à 82 % est près de trois fois plus haute que celle à 75 %. La hausse est de 7 points de pourcentage. Les hauteurs ne sont donc pas proportionnelles aux taux qu’elles représentent.",
      ),
      figures(
        "La trajectoire prévue de l’ouragan Dorian",
        "Le 4 septembre 2019, la Maison-Blanche présente une carte de prévision de l’ouragan Dorian datée du 29 août. [Point presse de la Maison-Blanche](https://www.youtube.com/watch?v=ysLQSsc4qkU&t=32s) · [Bulletin du National Hurricane Center](https://www.nhc.noaa.gov/archive/2019/al05/al052019.public.021.shtml).",
        [
          {
            file: "dorian-point-presse-2019.png",
            alt: "Donald Trump présente une carte de prévision de l’ouragan Dorian à la Maison-Blanche.",
            caption: "Point presse du 4 septembre",
          },
          {
            file: "dorian-bulletin-21.png",
            alt: "Carte de prévision du National Hurricane Center datée du 29 août 2019.",
            caption: "Bulletin du 29 août",
          },
        ],
        "Un trait noir prolonge le cône de prévision vers l’Alabama sur la carte présentée à la presse. Il reprend le contour du cône et peut passer pour une prévision officielle. Le cône du bulletin d’origine s’arrête plus à l’est.",
      ),
      prose(
        `## Tester votre œil

- [Principes de design](https://www.matplotlib-journey.com/bonus/design-principles)
- [Archives de FlowingData](https://flowingdata.com/category/statistics/mistaken-data/)
- [Exemples commentés par Les Décodeurs](https://www.lemonde.fr/les-decodeurs/article/2018/05/22/sept-conseils-pour-ne-pas-se-faire-avoir-par-les-representations-graphiques_5302680_4355770.html)
- [Graphiques d’archives de The Economist](https://medium.com/the-economist/mistakes-weve-drawn-a-few-8cdd8a42d368)
- [Les graphiques de The Irish Times sur les JO, analysés par Datawrapper](https://www.datawrapper.de/blog/irish-times-chart-redesigned-olympics)`,
      ),
    ],
  },
};

export const bonnesPratiques: Record<string, Lesson> = {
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
