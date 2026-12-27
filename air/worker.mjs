import init, { diagnose_r, format_r } from "./course_air.js";

const documents = new Map();
const engine = init().then(
  () => null,
  (error) => error,
);
let completions = [];

function send(message) {
  self.postMessage(JSON.stringify({ jsonrpc: "2.0", ...message }));
}

function position(text, offset) {
  const lines = text.slice(0, offset).split("\n");
  return { line: lines.length - 1, character: lines.at(-1).length };
}

async function checkDocument(document) {
  const { uri, version, text } = document;
  if ((await engine) || documents.get(uri) !== document) return;
  const diagnostics = JSON.parse(diagnose_r(text)).map(
    ({ start, end, message }) => ({
      range: { start: position(text, start), end: position(text, end) },
      severity: 1,
      source: "Air",
      message,
    }),
  );
  send({
    method: "textDocument/publishDiagnostics",
    params: { uri, version, diagnostics },
  });
}

async function handle({ id, method, params }) {
  switch (method) {
    case "initialize":
      completions = params.initializationOptions?.completions ?? [];
      return {
        capabilities: {
          textDocumentSync: { openClose: true, change: 1 },
          documentFormattingProvider: true,
          completionProvider: { triggerCharacters: ["$"] },
        },
      };
    case "textDocument/didOpen": {
      const document = params.textDocument;
      documents.set(document.uri, document);
      await checkDocument(document);
      return;
    }
    case "textDocument/didChange": {
      const document = {
        ...params.textDocument,
        text: params.contentChanges.at(-1).text,
      };
      documents.set(document.uri, document);
      await checkDocument(document);
      return;
    }
    case "textDocument/didClose":
      documents.delete(params.textDocument.uri);
      return;
    case "textDocument/completion": {
      const text = documents.get(params.textDocument.uri)?.text;
      if (text === undefined) return [];
      const { line, character } = params.position;
      const prefix =
        text
          .split("\n")
          [line]?.slice(0, character)
          .match(/[\p{L}\p{N}_.]*$/u)?.[0] ?? "";
      const editRange = {
        start: { line, character: character - prefix.length },
        end: params.position,
      };
      return {
        isIncomplete: false,
        itemDefaults: { editRange },
        items: completions,
      };
    }
    case "textDocument/formatting": {
      const text = documents.get(params.textDocument.uri)?.text;
      if (text === undefined) return [];
      if (await engine)
        throw new Error("Le formateur Air n'a pas pu être chargé.");
      const formatted = format_r(text);
      if (text === formatted) return [];
      return [
        {
          range: {
            start: { line: 0, character: 0 },
            end: position(text, text.length),
          },
          newText: formatted,
        },
      ];
    }
    case "shutdown":
      documents.clear();
      return null;
    case "exit":
      self.close();
      return;
    default:
      if (id !== undefined)
        send({ id, error: { code: -32601, message: "Méthode LSP inconnue." } });
      return;
  }
}

self.addEventListener("message", async ({ data }) => {
  const request = JSON.parse(data);
  try {
    const result = await handle(request);
    if (request.id !== undefined && result !== undefined)
      send({ id: request.id, result });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (request.id !== undefined)
      send({ id: request.id, error: { code: -32803, message } });
    else send({ method: "window/logMessage", params: { type: 2, message } });
  }
});
