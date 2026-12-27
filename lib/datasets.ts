export const datasets = {
  contact: {
    title: "Contact intergroupe imaginé",
    file: "contact.csv",
    study: "Many Labs 1 · Klein et al., 2014",
    description:
      "Des personnes imaginent une interaction avec une personne musulmane ou effectuent une tâche contrôle. Quatre items mesurent ensuite leurs intentions d'interagir.",
    unit: "Une réponse observée à un item par ligne",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://osf.io/wx7ck/",
    article: "https://doi.org/10.1027/1864-9335/a000178",
    codebook:
      "https://itemresponsewarehouse.org/tables/manylabs1_klein_2014_imagined_contact/",
    columns: {
      id: "Identifiant de la personne",
      site: "Site de collecte",
      condition: "Condition expérimentale",
      item: "Numéro de l'item, de 1 à 4",
      reponse: "Réponse sur une échelle de 1 à 9",
    },
    filter: { key: "condition", label: "Condition" },
  },
  cooperation: {
    title: "Coopération et biens publics",
    file: "cooperation.csv",
    study: "GIPO · Grosz, Fuchs et Back, 2025",
    description:
      "Dans un jeu en laboratoire, des groupes de huit personnes disposent d'argent réel. Les contributions au pot commun sont observées sur plusieurs tours.",
    unit: "Une personne par ligne, 33 groupes de huit",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    source: "https://osf.io/e3cpn/",
    article: "https://doi.org/10.1177/27000710251348400",
    codebook: "https://osf.io/hsme9/",
    columns: {
      id: "Identifiant de la personne",
      groupe: "Groupe expérimental",
      role: "Rôle durant les quatre premiers tours",
      tour_1: "Contribution au tour 1, en euros",
      tour_2: "Contribution au tour 2, en euros",
      tour_3: "Contribution au tour 3, en euros",
      tour_4: "Contribution au tour 4, en euros",
      tour_5:
        "Contribution au tour supplémentaire, en euros, avec des règles différentes",
    },
    filter: { key: "role", label: "Rôle" },
  },
  appartenance: {
    title: "Besoin d'appartenance",
    file: "appartenance.csv",
    study: "EAMMi2 · Grahe et al., 2018",
    description:
      "Dix items d'un questionnaire sur le besoin d'appartenance, recueillis dans une étude multisite sur l'entrée dans l'âge adulte.",
    unit: "Une réponse observée à un item par ligne",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://doi.org/10.17605/OSF.IO/QTQPB",
    article: "https://doi.org/10.5334/jopd.38",
    codebook:
      "https://itemresponsewarehouse.org/tables/eammi_grahe_2018_belong/",
    columns: {
      id: "Identifiant de la personne",
      item: "Numéro de l'item, de 1 à 10",
      reponse: "Modalité de réponse brute, de 1 à 5",
    },
    filter: { key: "item", label: "Item" },
  },
} as const;

export type DatasetId = keyof typeof datasets;
export const datasetIds = Object.keys(datasets) as DatasetId[];
