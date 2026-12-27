library(tidyverse)

contact <- read_csv("contact.csv", show_col_types = FALSE)
cooperation <- read_csv("cooperation.csv", show_col_types = FALSE)
appartenance <- read_csv("appartenance.csv", show_col_types = FALSE)

contributions <- cooperation |>
  pivot_longer(
    starts_with("tour_"), names_to = "tour",
    names_prefix = "tour_", names_transform = list(tour = as.integer),
    values_to = "euros"
  )
