# Rassemble les fiches d'aide des fonctions exportées par un package :
# `index` associe chaque fonction à sa fiche, `pages` contient le HTML des fiches.
extraire_aide <- function(package) {
  espace <- asNamespace(package)
  exports <- if (package == "base") {
    ls(baseenv(), all.names = TRUE)
  } else {
    getNamespaceExports(package)
  }
  exports <- exports[vapply(
    exports,
    exists,
    logical(1),
    envir = espace,
    mode = "function"
  )]
  index <- list()
  pages <- list()
  fiches <- tools::Rd_db(package)
  for (fichier in names(fiches)) {
    fiche <- fiches[[fichier]]
    nom <- tools::file_path_sans_ext(basename(fichier))
    balises <- vapply(fiche, attr, character(1), "Rd_tag")
    alias <- trimws(vapply(
      fiche[balises == "\\alias"],
      function(x) paste(unlist(x), collapse = ""),
      character(1)
    ))
    alias <- intersect(alias, exports)
    # Les réexports renvoient seulement vers la fiche du package d'origine.
    if (nom == "reexports" || !length(alias)) {
      next
    }
    sortie <- tempfile()
    tools::Rd2HTML(fiche, sortie, package = package, fragment = TRUE)
    pages[[nom]] <- paste(
      readLines(sortie, encoding = "UTF-8"),
      collapse = "\n"
    )
    unlink(sortie)
    index[alias] <- nom
  }
  jsonlite::toJSON(list(index = index, pages = pages), auto_unbox = TRUE)
}
