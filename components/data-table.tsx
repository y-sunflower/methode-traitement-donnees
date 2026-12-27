"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Search,
} from "lucide-react";
import Papa from "papaparse";
import { useEffect, useMemo, useState } from "react";
import { asset } from "@/lib/course";
import { datasets, type DatasetId } from "@/lib/datasets";

type Row = Record<string, string>;
type Sort = { column: string; ascending: boolean };
const pageSize = 10;
const collator = new Intl.Collator("fr", {
  numeric: true,
  sensitivity: "base",
});
const formatter = new Intl.NumberFormat("fr-FR");
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
const cache = new Map<string, Promise<Row[]>>();

function loadRows(file: string) {
  const cached = cache.get(file);
  if (cached) return cached;
  const pending = fetch(asset(`donnees/${file}`))
    .then(async (response) => {
      if (!response.ok) throw new Error("Le fichier n'a pas pu être chargé.");
      const parsed = Papa.parse<Row>(await response.text(), {
        header: true,
        skipEmptyLines: true,
      });
      if (parsed.errors.length)
        throw new Error("Le fichier CSV n'a pas pu être lu.");
      return parsed.data;
    })
    .catch((error: unknown) => {
      cache.delete(file);
      throw error;
    });
  cache.set(file, pending);
  return pending;
}

function compare(a: string, b: string) {
  if (
    a !== "" &&
    b !== "" &&
    Number.isFinite(Number(a)) &&
    Number.isFinite(Number(b))
  ) {
    return Number(a) - Number(b);
  }
  return collator.compare(a, b);
}

export function DataTable({ id }: { id: DatasetId }) {
  const { title, file, columns, filter } = datasets[id];
  const [rows, setRows] = useState<Row[] | null>(null);
  const [query, setQuery] = useState("");
  const [choice, setChoice] = useState("");
  const [sort, setSort] = useState<Sort | null>(null);
  const [page, setPage] = useState(0);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let mounted = true;
    loadRows(file)
      .then((data) => {
        if (mounted) setRows(data);
      })
      .catch(() => {
        if (mounted) setFailed(true);
      });
    return () => {
      mounted = false;
    };
  }, [file, attempt]);

  const options = useMemo(
    () =>
      Array.from(new Set(rows?.map((row) => row[filter.key]))).sort(compare),
    [rows, filter.key],
  );
  const filtered = useMemo(() => {
    const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
    const result = (rows ?? []).filter((row) => {
      if (choice && row[filter.key] !== choice) return false;
      if (!terms.length) return true;
      const text = normalize(Object.values(row).join(" "));
      return terms.every((term) => text.includes(term));
    });
    if (sort) {
      result.sort((first, second) => {
        const a = first[sort.column];
        const b = second[sort.column];
        if (a === "" || b === "") return Number(a === "") - Number(b === "");
        return compare(a, b) * (sort.ascending ? 1 : -1);
      });
    }
    return result;
  }, [rows, choice, filter.key, query, sort]);

  if (failed)
    return (
      <div className="table-message" role="status">
        Le tableau n'a pas pu être chargé.{" "}
        <button
          className="button button-small"
          onClick={() => {
            setFailed(false);
            setAttempt(attempt + 1);
          }}
        >
          Réessayer
        </button>
      </div>
    );
  if (!rows)
    return (
      <div className="table-message" role="status">
        Chargement du tableau…
      </div>
    );

  const headings = Object.entries(columns);
  const start = page * pageSize;
  const end = Math.min(start + pageSize, filtered.length);
  return (
    <div className="data-table">
      <div className="table-controls">
        <label className="table-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={query}
            placeholder="Rechercher dans le tableau"
            aria-label={`Rechercher dans ${title}`}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
          />
        </label>
        <label className="table-filter">
          {filter.label}
          <select
            value={choice}
            onChange={(event) => {
              setChoice(event.target.value);
              setPage(0);
            }}
          >
            <option value="">Toutes les valeurs</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="table-scroll"
        tabIndex={0}
        role="region"
        aria-label={title}
      >
        <table>
          <caption className="sr-only">
            {title}. Utilisez les en-têtes pour trier les données.
          </caption>
          <thead>
            <tr>
              {headings.map(([column, description]) => {
                const order =
                  sort?.column === column
                    ? sort.ascending
                      ? "ascending"
                      : "descending"
                    : undefined;
                const Icon =
                  order === "ascending"
                    ? ArrowUp
                    : order === "descending"
                      ? ArrowDown
                      : ArrowUpDown;
                return (
                  <th scope="col" key={column} aria-sort={order}>
                    <button
                      type="button"
                      title={description}
                      onClick={() => {
                        setSort({ column, ascending: order !== "ascending" });
                        setPage(0);
                      }}
                    >
                      {column}
                      <Icon size={13} aria-hidden="true" />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {filtered.slice(start, end).map((row, i) => (
              <tr key={start + i}>
                {headings.map(([column]) => (
                  <td key={column}>
                    {row[column] === "" ? (
                      <span
                        className="missing-value"
                        aria-label="Valeur manquante"
                      >
                        NA
                      </span>
                    ) : (
                      row[column]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <p className="table-empty">Aucune ligne ne correspond aux filtres.</p>
        )}
      </div>
      <div className="table-footer">
        <span aria-live="polite">
          {filtered.length
            ? `${formatter.format(start + 1)}–${formatter.format(end)} sur ${formatter.format(filtered.length)} lignes`
            : "0 ligne"}
        </span>
        <div className="pagination">
          <button
            type="button"
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
            title="Page précédente"
            aria-label="Page précédente"
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            disabled={end >= filtered.length}
            title="Page suivante"
            aria-label="Page suivante"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
