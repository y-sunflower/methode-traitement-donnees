"use client";

import {
  StreamLanguage,
  syntaxHighlighting,
  HighlightStyle,
} from "@codemirror/language";
import {
  formatDocument,
  formatKeymap,
  LSPPlugin,
} from "@codemirror/lsp-client";
import { r } from "@codemirror/legacy-modes/mode/r";
import { EditorState, Prec } from "@codemirror/state";
import { EditorView, keymap, placeholder } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { rLanguageServer } from "@/lib/r-language-server";
import { rHelpTooltip } from "./r-help-tooltip";

const language = StreamLanguage.define(r);
const highlighting = syntaxHighlighting(
  HighlightStyle.define([
    { tag: tags.comment, color: "#636f72", fontStyle: "italic" },
    { tag: tags.keyword, color: "#7543a2" },
    { tag: tags.string, color: "#187052" },
    { tag: [tags.number, tags.bool, tags.atom], color: "#a84c2c" },
    { tag: [tags.operator, tags.punctuation], color: "#4e5e62" },
    { tag: [tags.variableName, tags.name], color: "#233b3d" },
  ]),
);

export type REditorHandle = {
  format: () => void;
  formatForRun: () => Promise<string>;
};

/** Position après le même nombre de caractères visibles, pour garder le curseur en place. */
function matchingPosition(before: string, position: number, after: string) {
  let remaining = before.slice(0, position).replace(/\s/g, "").length;
  let index = 0;
  for (; remaining > 0 && index < after.length; index++) {
    if (/\S/.test(after[index])) remaining--;
  }
  return index;
}

/** Formate le document avec Air et renvoie le code à exécuter, inchangé si Air ne peut pas le formater. */
async function formatForRun(view: EditorView) {
  const plugin = LSPPlugin.get(view);
  const doc = view.state.doc;
  if (!plugin) return doc.toString();
  let edits: { newText: string }[] | null;
  try {
    plugin.client.sync();
    edits = await plugin.client.request("textDocument/formatting", {
      textDocument: { uri: plugin.uri },
      options: { tabSize: view.state.tabSize, insertSpaces: true },
    });
  } catch {
    // Une erreur de syntaxe doit rester visible dans la console R.
    return view.state.doc.toString();
  }
  // Le serveur renvoie au plus une modification, qui remplace tout le document.
  const before = doc.toString();
  // Air termine toujours par un saut de ligne, inutile à ajouter dans l'éditeur.
  const insert = before.endsWith("\n")
    ? edits?.[0]?.newText
    : edits?.[0]?.newText.trimEnd();
  if (insert !== undefined && insert !== before && view.state.doc.eq(doc)) {
    const { anchor, head } = view.state.selection.main;
    view.dispatch({
      changes: { from: 0, to: doc.length, insert },
      selection: {
        anchor: matchingPosition(before, anchor, insert),
        head: matchingPosition(before, head, insert),
      },
      userEvent: "format",
    });
  }
  return view.state.doc.toString();
}

export default function REditor({
  id,
  value,
  onChange,
  onRun,
  editorRef,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
  editorRef: Ref<REditorHandle>;
}) {
  const host = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const props = useRef({ value, onChange, onRun });
  useEffect(() => {
    props.current = { value, onChange, onRun };
  }, [value, onChange, onRun]);
  useImperativeHandle(
    editorRef,
    () => ({
      format: () => {
        if (viewRef.current) formatDocument(viewRef.current);
      },
      formatForRun: async () =>
        viewRef.current ? formatForRun(viewRef.current) : props.current.value,
    }),
    [],
  );

  useEffect(() => {
    if (!host.current) return;
    const view = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: props.current.value,
        extensions: [
          basicSetup,
          language,
          highlighting,
          rHelpTooltip,
          rLanguageServer().plugin(
            `file:///exercices/${encodeURIComponent(id)}.R`,
            "r",
          ),
          keymap.of(formatKeymap),
          placeholder("Écrivez du code R ici…"),
          EditorState.tabSize.of(2),
          EditorView.contentAttributes.of({
            "aria-label": "Éditeur de code R",
            spellcheck: "false",
          }),
          Prec.high(
            keymap.of(
              ["Ctrl-Enter", "Meta-Enter"].map((key) => ({
                key,
                run: () => {
                  props.current.onRun();
                  return true;
                },
              })),
            ),
          ),
          EditorView.updateListener.of((update) => {
            if (update.docChanged)
              props.current.onChange(update.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [id]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || view.state.doc.toString() === value) return;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: value },
    });
  }, [value]);

  return <div ref={host} className="code-editor" />;
}
