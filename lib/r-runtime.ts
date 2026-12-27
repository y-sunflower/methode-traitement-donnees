import type { REnvironment, RFunction, WebR } from "webr";
import { asset } from "./course";
import { datasetIds, datasets } from "./datasets";
import manifest from "@/package.json";

type Session = {
  runtime: WebR;
  environments: Map<string, REnvironment>;
};

type Phase = "chargement" | "execution" | "pret";
type RuntimeState = { phase: Phase; owner: string } | null;
export type OutputLine = { type: string; text: string };
export type Execution = { lines: OutputLine[]; plots: string[] };

const runtimePath = `webr/${manifest.dependencies.webr}`;
const listeners = new Set<() => void>();
let state: RuntimeState = null;
let session: Session | undefined;
let active: { cancel: () => void; controller: AbortController } | undefined;

export const runtimeState = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  },
  snapshot: () => state,
  serverSnapshot: () => null,
};

function publish(next: RuntimeState) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function getBytes(path: string, signal: AbortSignal) {
  const response = await fetch(asset(path), { signal });
  if (!response.ok) throw new Error(`Impossible de charger ${path} (${response.status}).`);
  return new Uint8Array(await response.arrayBuffer());
}

async function loadSession(signal: AbortSignal) {
  if (session) return session;
  const { WebR } = await import("webr");
  signal.throwIfAborted();
  const runtime = new WebR({
    baseUrl: new URL(asset(`${runtimePath}/`), window.location.origin).href,
    interactive: false,
    downloadTimeout: 25000,
  });
  const current: Session = { runtime, environments: new Map() };
  const close = () => runtime.close();
  signal.addEventListener("abort", close, { once: true });
  try {
    const [library] = await Promise.all([
      getBytes(`${runtimePath}/tidyverse.tar.gz`, signal),
      runtime.init(),
    ]);
    await runtime.FS.writeFile("/tmp/tidyverse.tar.gz", library);
    await runtime.evalRVoid(`
      dir.create("/opt/course-library", recursive = TRUE)
      utils::untar("/tmp/tidyverse.tar.gz", exdir = "/opt/course-library", tar = "internal")
      unlink("/tmp/tidyverse.tar.gz")
      .libPaths(c("/opt/course-library", .libPaths()))
      options(tidyverse.quiet = TRUE)
    `);
    const files = [...datasetIds.map((id) => datasets[id].file), "preparer.R"];
    await Promise.all(files.map(async (file) => {
      await runtime.FS.writeFile(`/home/web_user/${file}`, await getBytes(`donnees/${file}`, signal));
    }));
    await runtime.evalRVoid('source("/home/web_user/preparer.R", encoding = "UTF-8")');
    signal.throwIfAborted();
    session = current;
    return current;
  } catch (error) {
    if (!signal.aborted) runtime.close();
    throw error;
  } finally {
    signal.removeEventListener("abort", close);
  }
}

function plotUrl(bitmap: ImageBitmap) {
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  try {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("L’affichage du graphique est indisponible.");
    context.drawImage(bitmap, 0, 0);
    return canvas.toDataURL("image/png");
  } finally {
    bitmap.close();
  }
}

export async function executeR(owner: string, code: string): Promise<Execution> {
  if (active) throw new Error("Une exécution R est déjà en cours.");
  const controller = new AbortController();
  const cancellation = new Promise<never>((_, reject) => {
    controller.signal.addEventListener("abort", () => reject(controller.signal.reason), { once: true });
  });
  const operation = { controller, cancel: () => controller.abort(new Error("Exécution arrêtée. La session R a été redémarrée.")) };
  active = operation;
  publish({ phase: session ? "execution" : "chargement", owner });
  try {
    return await Promise.race([cancellation, (async () => {
      const current = await loadSession(controller.signal);
      controller.signal.throwIfAborted();
      publish({ phase: "execution", owner });
      const { runtime, environments } = current;
      let env = environments.get(owner);
      if (!env) {
        env = await runtime.evalR("new.env(parent = globalenv())") as REnvironment;
        environments.set(owner, env);
      }
      const shelter = await new runtime.Shelter();
      try {
        const result = await shelter.captureR(code, {
          env,
          withAutoprint: true,
          throwJsException: false,
          captureGraphics: { width: 800, height: 500, pointsize: 14, bg: "white", capture: true },
        });
        controller.signal.throwIfAborted();
        const lines: OutputLine[] = [];
        let conditionMessage: RFunction | undefined;
        for (const { type, data } of result.output) {
          if (typeof data === "string") {
            lines.push({ type, text: data });
          } else {
            conditionMessage ??= await shelter.evalR("base::conditionMessage") as RFunction;
            const message = await conditionMessage(data) as { values: (string | null)[] };
            lines.push({ type, text: message.values[0] ?? "Condition signalée par R." });
          }
        }
        return { lines, plots: result.images.map(plotUrl) };
      } finally {
        if (!controller.signal.aborted) await shelter.purge();
      }
    })()]);
  } finally {
    if (active === operation) {
      active = undefined;
      publish(session ? { phase: "pret", owner: "" } : null);
    }
  }
}

export function stopR(owner: string) {
  if (state?.owner !== owner || !active) return;
  active.cancel();
  session?.runtime.close();
  session = undefined;
  active = undefined;
  publish(null);
}
