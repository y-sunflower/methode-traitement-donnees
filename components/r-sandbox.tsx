"use client";

import { ChartNoAxesCombined, Code2, Download, ListIndentIncrease, LoaderCircle, Maximize2, Play, RotateCcw, Square, Terminal, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { executeR, runtimeState, stopR, type Execution } from "@/lib/r-runtime";
import type { REditorHandle } from "./r-editor";

const REditor = dynamic(() => import("./r-editor"), { ssr: false, loading: () => <div className="editor-loading">Chargement de l’éditeur…</div> });

export function RSandbox({ id, code: initialCode, solution, large = false }: { id: string; code: string; solution?: string; large?: boolean }) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<Execution | null>(null);
  const [tab, setTab] = useState<"console" | "plots">("console");
  const [failure, setFailure] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [ready, setReady] = useState(false);
  const [zoomed, setZoomed] = useState<number | null>(null);
  const plotDialog = useRef<HTMLDialogElement>(null);
  const editor = useRef<REditorHandle>(null);
  const runtime = useSyncExternalStore(runtimeState.subscribe, runtimeState.snapshot, runtimeState.serverSnapshot);
  const busy = runtime?.owner === id && runtime.phase !== "pret";
  const locked = runtime !== null && runtime.phase !== "pret";
  const key = `mtd:code:${id}`;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) setCode(saved);
    } catch { /* The editor remains usable when storage is disabled. */ }
    setReady(true);
  }, [key]);

  function update(value: string) {
    setCode(value);
    try { window.localStorage.setItem(key, value); } catch { /* Temporary editing still works. */ }
  }

  async function run(program: string) {
    if (locked || !program.trim()) return;
    setFailure("");
    setResult(null);
    try {
      const output = await executeR(id, program);
      setResult(output);
      setTab(output.plots.length ? "plots" : "console");
    } catch (error) {
      setTab("console");
      setFailure(error instanceof Error ? error.message : "L’exécution R n’a pas abouti.");
    }
  }

  const hasErrors = result?.lines.some((line) => line.type === "error");
  return (
    <div className={`sandbox${large ? " sandbox-large" : ""}`}>
      <div className="sandbox-top">
        <span className="sandbox-file"><Code2 size={17} /> exercice.R</span>
        <div className="sandbox-actions">
          <button type="button" className="button button-small reset" title="Réinitialiser le code" disabled={busy || code === initialCode} onClick={() => update(initialCode)}><RotateCcw size={15} /><span>Réinitialiser</span></button>
          <button type="button" className="button button-small format" title="Formater avec Air" aria-label="Formater avec Air" disabled={!ready || busy || !code.trim()} onClick={() => editor.current?.format()}><ListIndentIncrease size={15} /><span>Formater</span></button>
          {busy
            ? <button type="button" className="button button-small" onClick={() => stopR(id)}><Square size={13} /> Arrêter</button>
            : <button type="button" className="button button-primary button-small" disabled={!ready || locked || !code.trim()} onClick={() => run(code)}><Play size={14} fill="currentColor" /> Exécuter</button>}
        </div>
      </div>
      <div className="sandbox-body">
        <section className="editor-panel" aria-label="Code R">
          <REditor id={id} value={code} onChange={update} onRun={run} editorRef={editor} />
        </section>
        <section className="output-panel" aria-label="Résultats R" aria-busy={busy}>
          <div className="output-toggle" aria-label="Type de résultat">
            <button type="button" aria-pressed={tab === "console"} onClick={() => setTab("console")}><Terminal size={15} /> Console {hasErrors && <span className="error-dot" aria-label="Une erreur" />}</button>
            <button type="button" aria-pressed={tab === "plots"} onClick={() => setTab("plots")}><ChartNoAxesCombined size={15} /> Graphiques {result?.plots.length ? <span className="output-count">{result.plots.length}</span> : null}</button>
          </div>
          <div className="output-content" aria-live="polite">
            {busy ? (
              <div className="output-empty"><LoaderCircle className="spinner" size={22} />{runtime.phase === "chargement" ? "Chargement de R et de tidyverse…" : "Exécution du code…"}{runtime.phase === "chargement" && <small>Le premier chargement peut prendre un moment.</small>}</div>
            ) : tab === "console" ? (
              failure ? <p className="console-failure" role="alert">{failure}</p> : result?.lines.length
                ? <pre className="console-text">{result.lines.map(({ type, text }, index) => <span key={index} data-type={type}>{type === "error" ? "Erreur : " : type === "warning" ? "Avertissement : " : ""}{text}{text.endsWith("\n") ? "" : "\n"}</span>)}</pre>
                : <div className="output-empty"><Terminal size={22} />{result ? "Le code n’a rien affiché dans la console." : "Exécutez le code pour voir le résultat."}</div>
            ) : result?.plots.length ? (
              <div className="plots">{result.plots.map((url, index) => <figure key={index}>
                <div className="plot-actions">
                  <button type="button" className="button button-small" onClick={() => { setZoomed(index); plotDialog.current?.showModal(); }}><Maximize2 size={15} /> Agrandir</button>
                  <a className="button button-small" href={url} download={`graphique-${index + 1}.png`}><Download size={15} /> PNG</a>
                </div>
                <img src={url} alt={`Graphique R ${index + 1} produit par le code de cet éditeur`} />
              </figure>)}</div>
            ) : <div className="output-empty"><ChartNoAxesCombined size={22} />Aucun graphique à afficher.</div>}
          </div>
        </section>
      </div>
      <div className="sandbox-footer">
        <span><i /> R · tidyverse</span>
        <span><kbd>Ctrl</kbd> ou <kbd>⌘</kbd> + <kbd>Entrée</kbd> pour exécuter</span>
      </div>
      <dialog ref={plotDialog} className="plot-dialog" aria-label="Graphique agrandi" onClose={() => setZoomed(null)}>
        <div className="plot-dialog-heading">
          <strong>Graphique {zoomed === null ? "" : zoomed + 1}</strong>
          <button type="button" className="button button-small" onClick={() => plotDialog.current?.close()}><X size={15} /> Fermer</button>
        </div>
        {zoomed !== null && result?.plots[zoomed] && <img src={result.plots[zoomed]} alt={`Graphique R ${zoomed + 1} produit par le code de cet éditeur`} />}
      </dialog>
      {solution && <div className="sandbox-solution">
        <button type="button" className="text-button" aria-expanded={showSolution} onClick={() => setShowSolution(!showSolution)}>{showSolution ? "Masquer la correction" : "Voir la correction"}</button>
        {showSolution && <>
          <pre>{solution}</pre>
          <button type="button" className="button button-small" disabled={busy} onClick={() => update(solution)}>Charger dans l’éditeur</button>
        </>}
      </div>}
    </div>
  );
}
