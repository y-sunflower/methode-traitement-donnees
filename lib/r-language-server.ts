import { LSPClient, serverCompletion, serverDiagnostics } from "@codemirror/lsp-client";
import { asset } from "./course";
import { rCompletions } from "./r-completions";

let client: LSPClient | undefined;

export function rLanguageServer() {
  if (client) return client;
  const worker = new Worker(asset("air/worker.mjs"), { type: "module", name: "r-language-server" });
  const listeners = new Set<(message: string) => void>();
  worker.addEventListener("message", ({ data }: MessageEvent<string>) => listeners.forEach((listener) => listener(data)));
  client = new LSPClient({
    extensions: [serverDiagnostics(), serverCompletion({ override: true, validFor: /^[\w.]*$/ })],
    initializationOptions: {
      completions: rCompletions.map(({ label, detail, type }) => ({ label, detail, kind: type === "function" ? 3 : 6 })),
    },
  }).connect({
    send: (message) => worker.postMessage(message),
    subscribe: (listener) => { listeners.add(listener); },
    unsubscribe: (listener) => { listeners.delete(listener); },
  });
  return client;
}
