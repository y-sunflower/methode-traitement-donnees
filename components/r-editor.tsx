"use client";

import { StreamLanguage, syntaxHighlighting, HighlightStyle } from "@codemirror/language";
import { formatDocument, formatKeymap } from "@codemirror/lsp-client";
import { r } from "@codemirror/legacy-modes/mode/r";
import { EditorState, Prec } from "@codemirror/state";
import { EditorView, keymap, placeholder } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { rLanguageServer } from "@/lib/r-language-server";

const language = StreamLanguage.define(r);
const highlighting = syntaxHighlighting(HighlightStyle.define([
  { tag: tags.comment, color: "#636f72", fontStyle: "italic" },
  { tag: tags.keyword, color: "#7543a2" },
  { tag: tags.string, color: "#187052" },
  { tag: [tags.number, tags.bool, tags.atom], color: "#a84c2c" },
  { tag: [tags.operator, tags.punctuation], color: "#4e5e62" },
  { tag: [tags.variableName, tags.name], color: "#233b3d" },
]));

export type REditorHandle = { format: () => void };

export default function REditor({ id, value, onChange, onRun, editorRef }: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onRun: (code: string) => void;
  editorRef: Ref<REditorHandle>;
}) {
  const host = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const props = useRef({ value, onChange, onRun });
  useEffect(() => { props.current = { value, onChange, onRun }; }, [value, onChange, onRun]);
  useImperativeHandle(editorRef, () => ({ format: () => {
    if (viewRef.current) formatDocument(viewRef.current);
  } }), []);

  useEffect(() => {
    if (!host.current) return;
    const view = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: props.current.value,
        extensions: [
          basicSetup, language, highlighting,
          rLanguageServer().plugin(`file:///exercices/${encodeURIComponent(id)}.R`, "r"),
          keymap.of(formatKeymap),
          placeholder("Écrivez du code R ici…"),
          EditorState.tabSize.of(2),
          EditorView.contentAttributes.of({ "aria-label": "Éditeur de code R", spellcheck: "false" }),
          Prec.high(keymap.of(["Ctrl-Enter", "Meta-Enter"].map((key) => ({
            key,
            run: (editor) => { props.current.onRun(editor.state.doc.toString()); return true; },
          })))),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) props.current.onChange(update.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    return () => { view.destroy(); viewRef.current = null; };
  }, [id]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || view.state.doc.toString() === value) return;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
  }, [value]);

  return <div ref={host} className="code-editor" />;
}
