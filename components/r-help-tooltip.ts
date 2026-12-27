import { syntaxTree } from "@codemirror/language";
import { hoverTooltip } from "@codemirror/view";
import { findHelp, type HelpPage } from "@/lib/r-help";

// Un nom suivi d'une parenthèse, avec ou sans package : `filter(`, `scales::label_percent(`.
const call = /(?:([\w.]+)::)?([\p{L}.][\p{L}\p{N}._]*)(?=\s*\()/gu;

function element(tag: string, className: string, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function render(help: HelpPage) {
  const dom = element("div", "r-help");
  const heading = element("div", "r-help-heading");
  heading.append(
    element("code", "r-help-name", `${help.name}()`),
    element("span", "r-help-package", help.package),
  );
  const page = element("div", "r-help-page");
  page.tabIndex = 0;
  if (help.summary) page.append(element("p", "r-help-summary", help.summary));
  const body = element("div", "r-help-body");
  body.lang = "en";
  // Fiches générées par scripts/prepare-webr.mjs depuis la documentation des packages.
  body.innerHTML = help.html;
  page.append(body);
  dom.append(heading, page);
  return dom;
}

/** Affiche la fiche d'aide R au survol d'un appel de fonction. */
export const rHelpTooltip = hoverTooltip(
  async (view, pos) => {
    const line = view.state.doc.lineAt(pos);
    const offset = pos - line.from;
    const match = [...line.text.matchAll(call)].find(
      ({ index, 0: text }) => index <= offset && offset <= index + text.length,
    );
    if (
      !match ||
      /comment|string/.test(
        syntaxTree(view.state).resolveInner(line.from + match.index, 1).name,
      )
    )
      return null;
    const help = await findHelp(match[2], match[1]);
    if (!help) return null;
    const start = line.from + match.index;
    return {
      pos: start,
      end: start + match[0].length,
      create: () => ({ dom: render(help) }),
    };
  },
  { hoverTime: 350 },
);
