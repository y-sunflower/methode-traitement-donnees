import type { Metadata } from "next";
import { ArrowUpRight, Database, Download } from "lucide-react";
import { Breadcrumb } from "@/components/navigation";
import { DatasetCard } from "@/components/dataset-card";
import { asset, references } from "@/lib/course";
import { datasetIds } from "@/lib/datasets";

export const metadata: Metadata = { title: "Données et ressources" };

export default function ResourcesPage() {
  return <>
    <Breadcrumb label="Données & ressources" />
    <header className="interior-header">
      <span className="module-icon tone-mint"><Database size={22} /></span>
      <h1>Données & ressources</h1>
      <p>Explorez les données ouvertes du cours et retrouvez les références pour construire vos graphiques.</p>
    </header>
    <section className="resources-section" id="jeux-de-donnees">
      <div className="section-heading"><div><h2>Jeux de données</h2><p>Les tableaux et les exercices lisent les mêmes fichiers CSV.</p></div><a className="button button-small" href={asset("donnees/SOURCES.md")} download><Download size={15} /> Sources et transformations</a></div>
      {datasetIds.map((id) => <DatasetCard key={id} id={id} />)}
    </section>
    <section className="resources-section" aria-labelledby="references">
      <div className="section-heading"><h2 id="references">Références</h2></div>
      <div className="reference-grid">{references.map((reference) => <a key={reference.url} href={reference.url} target="_blank" rel="noreferrer" className="reference-card"><span>{reference.type}</span><strong>{reference.title} <ArrowUpRight size={17} /></strong><p>{reference.description}</p></a>)}</div>
    </section>
    <section className="resources-section prose" id="aide">
      <h2>Aide pour webR</h2>
      <p>Utilisez un navigateur récent. Au premier lancement, le site télécharge R et tidyverse. Les exécutions suivantes réutilisent la session ouverte sur cette page.</p>
      <p>Si R signale qu’un objet est introuvable, vérifiez l’orthographe et exécutez la partie du code qui crée cet objet. Si l’expression est incomplète, vérifiez les parenthèses et les guillemets. Chaque éditeur de chapitre dispose de son propre espace de travail.</p>
      <p>Vous pouvez aussi ouvrir les CSV et le <a href={asset("donnees/preparer.R")} download>script de préparation</a> localement. Placez les quatre fichiers dans le même dossier de travail R, puis ouvrez le script avec tidyverse installé.</p>
    </section>
  </>;
}
