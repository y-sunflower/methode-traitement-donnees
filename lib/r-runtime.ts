import type { RFunction, WebR } from "webr";
import { asset } from "./course";
import { datasetIds, datasets } from "./datasets";
import { gunzip, indexTar } from "./tar";
import manifest from "@/package.json";

type RuntimeState =
  | { phase: "chargement" | "pret" }
  | { phase: "execution"; owner: string }
  | { phase: "erreur"; message: string };
export type OutputLine = { type: string; text: string };
export type Execution = { lines: OutputLine[]; plots: string[] };

export const runtimePath = `webr/${manifest.dependencies.webr}`;
const loading: RuntimeState = { phase: "chargement" };
const listeners = new Set<() => void>();
let state: RuntimeState = loading;
let session: WebR | undefined;
let startup: Promise<void> | undefined;
let active: AbortController | undefined;

export const runtimeState = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  snapshot: () => state,
  serverSnapshot: () => loading,
};

function publish(next: RuntimeState) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function getBytes(path: string, signal: AbortSignal) {
  const response = await fetch(asset(path), { signal });
  if (!response.ok)
    throw new Error(`Impossible de charger ${path} (${response.status}).`);
  return new Uint8Array(await response.arrayBuffer());
}

async function loadSession() {
  const { WebR } = await import("webr");
  const runtime = new WebR({
    baseUrl: new URL(asset(`${runtimePath}/`), window.location.origin).href,
    interactive: false,
    downloadTimeout: 25000,
  });
  const controller = new AbortController();
  try {
    const [library] = await Promise.all([
      getBytes(`${runtimePath}/tidyverse.tar.gz`, controller.signal).then(
        gunzip,
      ),
      runtime.init(),
    ]);
    await runtime.FS.mkdir("/course-library");
    await runtime.FS.mount(
      "WORKERFS",
      {
        packages: [{ metadata: indexTar(library), blob: new Blob([library]) }],
      },
      "/course-library",
    );
    await runtime.evalRVoid(`
      .libPaths(c("/course-library", .libPaths()))
      options(tidyverse.quiet = TRUE, readr.show_col_types = FALSE)
      # Charge les packages en mémoire sans les attacher : library() reste nécessaire, mais rapide.
      for (package in tidyverse:::core) loadNamespace(package)
    `);
    await Promise.all(
      datasetIds.map(async (id) => {
        const { file } = datasets[id];
        await runtime.FS.writeFile(
          `/home/web_user/${file}`,
          await getBytes(`donnees/${file}`, controller.signal),
        );
      }),
    );
    return runtime;
  } catch (error) {
    controller.abort();
    runtime.close();
    throw error;
  }
}

export function prepareR() {
  if (session) return Promise.resolve();
  if (startup) return startup;
  startup = loadSession()
    .then(
      (runtime) => {
        session = runtime;
        publish({ phase: "pret" });
      },
      (error: unknown) => {
        publish({
          phase: "erreur",
          message:
            error instanceof Error ? error.message : "R n'a pas pu démarrer.",
        });
      },
    )
    .finally(() => {
      startup = undefined;
    });
  publish(loading);
  return startup;
}

function plotUrl(bitmap: ImageBitmap) {
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  try {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("L'affichage du graphique est indisponible.");
    context.drawImage(bitmap, 0, 0);
    return canvas.toDataURL("image/png");
  } finally {
    bitmap.close();
  }
}

async function evaluate(
  runtime: WebR,
  code: string,
  signal: AbortSignal,
): Promise<Execution> {
  const shelter = await new runtime.Shelter();
  try {
    const result = await shelter.captureR(code, {
      withAutoprint: true,
      throwJsException: false,
      captureGraphics: {
        width: 800,
        height: 500,
        pointsize: 14,
        bg: "white",
        capture: true,
      },
    });
    signal.throwIfAborted();
    const lines: OutputLine[] = [];
    let conditionMessage: RFunction | undefined;
    for (const { type, data } of result.output) {
      if (typeof data === "string") {
        lines.push({ type, text: data });
      } else {
        conditionMessage ??= (await shelter.evalR(
          "base::conditionMessage",
        )) as RFunction;
        const message = (await conditionMessage(data)) as {
          values: (string | null)[];
        };
        lines.push({
          type,
          text: message.values[0] ?? "Condition signalée par R.",
        });
      }
    }
    return { lines, plots: result.images.map(plotUrl) };
  } finally {
    if (!signal.aborted) await shelter.purge();
  }
}

export async function executeR(
  owner: string,
  code: string,
): Promise<Execution> {
  if (!session) throw new Error("R est en cours de chargement.");
  if (active) throw new Error("Une exécution R est déjà en cours.");
  const runtime = session;
  const controller = new AbortController();
  const cancellation = new Promise<never>((_, reject) => {
    controller.signal.addEventListener(
      "abort",
      () => reject(controller.signal.reason),
      { once: true },
    );
  });
  active = controller;
  publish({ phase: "execution", owner });
  try {
    return await Promise.race([
      cancellation,
      evaluate(runtime, code, controller.signal),
    ]);
  } finally {
    if (active === controller) {
      active = undefined;
      publish({ phase: "pret" });
    }
  }
}

export function stopR() {
  if (!active) return;
  active.abort(
    new Error("Exécution arrêtée. La session R a été réinitialisée."),
  );
  session?.close();
  session = undefined;
  active = undefined;
  void prepareR();
}
