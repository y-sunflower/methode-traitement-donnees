# Données de psychologie sociale

Les trois CSV sont des extraits de données de recherche. Les colonnes et identifiants locaux sont adaptés pour le cours. Les identifiants n’ont aucun lien entre fichiers. Les nombres et réponses observés n’ont pas été simulés.

## `contact.csv` · Many Labs 1

Klein, R. A., Ratliff, K. A., Vianello, M., et al. (2014). *Investigating Variation in Replicability: A “Many Labs” Replication Project*. Social Psychology, 45(3), 142–152. [Article](https://doi.org/10.1027/1864-9335/a000178) · [Données d’origine](https://osf.io/wx7ck/) · [Dictionnaire et export IRW](https://itemresponsewarehouse.org/tables/manylabs1_klein_2014_imagined_contact/) · [CSV utilisé (v14.0)](https://redivis.com/api/v1/tables/datapages.item_response_warehouse_5:v14_0.manylabs1_klein_2014_imagined_contact/rows?format=csv) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

25 309 réponses observées de 6 336 personnes dans 36 sites. `id` remplace `id`, `site` remplace `cluster_id`, `condition` traduit `treat` (0 Contrôle, 1 Contact imaginé), `item` va de 1 à 4 et `reponse` correspond à `resp` (1–9). Les réponses absentes sont implicites dans le fichier long. Les sites ont été recodés sans clé de correspondance publiée ici.

## `cooperation.csv` · GIPO

Grosz, M. P., Fuchs, J., & Back, M. D. (2025). *The GIPO data: A publicly available data set on personality and incentivized prosocial behavior*. Personality Science. [Article](https://doi.org/10.1177/27000710251348400) · [Données d’origine](https://osf.io/e3cpn/) · [Codebook](https://osf.io/hsme9/) · [CSV utilisé, `250518_GIPO_without_informants.csv`](https://osf.io/nvu97/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Extrait pédagogique des 33 sessions à huit places (264 lignes). `id` et `groupe` recodent `pers_ID` et `session_ID`. `role` est dérivé de la position de jeu (`pers_nr` 1–4 pour la contribution, 5–8 pour la sanction, conformément à la version à huit personnes du codebook). `tour_1` à `tour_5` reprennent `contr1` à `contr5` en euros, avec le point décimal. Les zéros exportés pour le rôle Sanction aux quatre premiers tours deviennent des cellules vides, car la contribution ne faisait pas partie de leur tâche. Le tour 5 ouvre la contribution aux deux rôles et change les règles du jeu. Les résultats du cours décrivent cet extrait et ne reproduisent pas une analyse publiée.

## `appartenance.csv` · EAMMi2

Grahe, J. E., Chalk, H. M., Cramblet Alvarez, L. D., Faas, C., Hermann, A. D., & McFall, J. P. (2018). *Emerging Adulthood Measured at Multiple Institutions 2: The Data*. Journal of Open Psychology Data, 6(1). [Article](https://doi.org/10.5334/jopd.38) · [Données d’origine](https://doi.org/10.17605/OSF.IO/QTQPB) · [Dictionnaire et export IRW](https://itemresponsewarehouse.org/tables/eammi_grahe_2018_belong/) · [CSV utilisé (v41.0)](https://redivis.com/api/v1/tables/datapages.item_response_warehouse_2:v41_0.eammi_grahe_2018_belong/rows?format=csv) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

31 781 réponses observées de 3 179 personnes à dix items sur le besoin d’appartenance. `id` est recodé, `item` indique le numéro d’item et `reponse` reprend la modalité exportée par l’IRW (1–5). Les covariables et dates ne sont pas incluses. Les modalités sont présentées item par item. Pour calculer un score global, consulter les consignes de cotation dans la documentation d’origine.
