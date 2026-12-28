import { asset } from "./course";
import { datasets } from "./datasets";

const courseFiles = new Set<string>(
  Object.values(datasets).map(({ file }) => file),
);

const whitespace = String.raw`(?:\s|#[^\r\n]*)*`;
const csvReader = String.raw`(?<![\w.])(?:read_csv2?|read\.csv2?)\s*\(`;
const fileArgument = String.raw`(?<quote>["'])(?:\./)?(?<file>[\w.-]+\.csv)\k<quote>`;
const commentOrString = /#[^\r\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/;
const csvReadsOrText = new RegExp(
  String.raw`(?<call>${csvReader}${whitespace}(?:file\s*=${whitespace})?)${fileArgument}(?=${whitespace}[,)])|${commentOrString.source}`,
  "g",
);

export function codeForRStudio(code: string, origin: string) {
  return code.replace(csvReadsOrText, (match, call, quote, file) => {
    if (!courseFiles.has(file)) return match;
    const url = new URL(asset(`donnees/${file}`), origin).href;
    return `${call}${quote}${url}${quote}`;
  });
}
