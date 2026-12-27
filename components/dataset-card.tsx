import { Database, Download, ExternalLink } from "lucide-react";
import { asset } from "@/lib/course";
import { datasets, type DatasetId } from "@/lib/datasets";
import { DataTable } from "./data-table";

export function DatasetCard({ id }: { id: DatasetId }) {
  const data = datasets[id];
  return (
    <div className="dataset-card" id={id}>
      <div className="dataset-heading">
        <div>
          <p className="dataset-study"><Database size={15} aria-hidden="true" />{data.study}</p>
          <h2>{data.title}</h2>
          <p>{data.description}</p>
        </div>
        <a className="button button-small" href={asset(`donnees/${data.file}`)} download><Download size={15} /> CSV</a>
      </div>
      <DataTable id={id} />
      <div className="dataset-meta">
        <span>{data.unit}</span>
        <div>
          <a href={data.article} target="_blank" rel="noreferrer">Article <ExternalLink size={12} /></a>
          <a href={data.source} target="_blank" rel="noreferrer">Dépôt <ExternalLink size={12} /></a>
          <a href={data.codebook} target="_blank" rel="noreferrer">Dictionnaire <ExternalLink size={12} /></a>
          <a href={data.licenseUrl} target="_blank" rel="noreferrer">{data.license}</a>
        </div>
      </div>
      <details className="dataset-dictionary">
        <summary>Comprendre les colonnes</summary>
        <dl>{Object.entries(data.columns).map(([column, description]) => <div key={column}><dt><code>{column}</code></dt><dd>{description}</dd></div>)}</dl>
      </details>
    </div>
  );
}
