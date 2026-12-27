import { datasets, type DatasetId } from "@/lib/datasets";

/** Code R visible au début des éditeurs : chaque exemple charge lui-même ce qu’il utilise. */
export const tidyverse = "library(tidyverse)";

export const lire = (id: DatasetId, nom: string = id) => `${tidyverse}

${nom} <- read_csv("${datasets[id].file}", show_col_types = FALSE)`;

export const contributeurs = `${lire("cooperation")}
contributeurs <- filter(cooperation, role == "Contribution")`;

export const contributions = `${lire("cooperation")}

contributions <- cooperation |>
  pivot_longer(
    starts_with("tour_"),
    names_to = "tour",
    names_prefix = "tour_",
    names_transform = list(tour = as.integer),
    values_to = "euros"
  )`;
