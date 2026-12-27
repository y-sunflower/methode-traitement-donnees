import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Database, Terminal } from "lucide-react";
import { Breadcrumb } from "@/components/navigation";
import { RSandbox } from "@/components/r-sandbox";
import { datasetIds, datasets } from "@/lib/datasets";

export const metadata: Metadata = { title: "Atelier R" };

const starter = `# Les données du cours sont prêtes à utiliser.
# Essayez ce graphique, puis modifiez l’item ou les couleurs.

contact |>
  filter(item == 1) |>
  ggplot(aes(factor(reponse))) +
  geom_bar(fill = "#087766") +
  facet_wrap(vars(condition)) +
  labs(x = "Réponse (1–9)", y = "Effectif") +
  theme_minimal()`;

export default function WorkshopPage() {
  return <>
    <Breadcrumb label="Atelier R" />
    <header className="interior-header">
      <span className="module-icon tone-mint"><Terminal size={22} /></span>
      <h1>Atelier R</h1>
      <p>Expérimentez avec R, tidyverse et ggplot2. La console et les graphiques s’affichent à côté du code.</p>
    </header>
    <RSandbox id="atelier" code={starter} large />
    <div className="workspace-details">
      <section>
        <h2>Données disponibles dans R</h2>
        <p>Les objets ci-dessous sont chargés au démarrage. <code>contributions</code> est la version longue de <code>cooperation</code>.</p>
        <div className="workspace-datasets">{datasetIds.map((id) => <Link key={id} href={`/ressources/#${id}`}><Database size={17} /> <code>{id}</code><span>{datasets[id].title}</span> <ArrowUpRight size={15} /></Link>)}</div>
      </section>
      <section>
        <h2>Utiliser l’éditeur</h2>
        <p>Appuyez sur <kbd>Ctrl</kbd> ou <kbd>⌘</kbd> + <kbd>Entrée</kbd> pour lancer le code. L’éditeur suggère des fonctions du cours et signale les erreurs de syntaxe pendant la saisie. Le bouton <strong>Formater</strong> applique le style d’Air.</p>
        <p>Le navigateur conserve votre code sur cet appareil. Si vous arrêtez un calcul, les objets définis pendant la session R seront recréés à la prochaine exécution.</p>
      </section>
    </div>
  </>;
}
