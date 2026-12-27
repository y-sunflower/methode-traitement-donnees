import { asset } from "./course";
import { rCompletions } from "./r-completions";
import { runtimePath } from "./r-runtime";

/** Packages du plus prioritaire au moins prioritaire, avec la fiche de chaque fonction. */
type HelpIndex = [name: string, pages: Record<string, string>][];
export type HelpPage = {
  name: string;
  package: string;
  summary?: string;
  html: string;
};

let index: Promise<HelpIndex> | undefined;

async function load(path: string) {
  const response = await fetch(asset(`${runtimePath}/aide/${path}`));
  if (!response.ok)
    throw new Error(`Aide R indisponible : ${path} (${response.status}).`);
  return response;
}

export async function findHelp(
  name: string,
  library?: string,
): Promise<HelpPage | null> {
  index ??= load("index.json").then((response) => response.json());
  try {
    const entry = (await index).find(
      ([id, pages]) =>
        (!library || id === library) && Object.hasOwn(pages, name),
    );
    if (!entry) return null;
    const [id, pages] = entry;
    const html = await (await load(`${id}/${pages[name]}.html`)).text();
    return {
      name,
      package: id,
      summary: rCompletions
        .find(({ label }) => label === name)
        ?.detail?.split(" · ")[1],
      html,
    };
  } catch {
    // Une coupure réseau ne doit pas désactiver l'aide pour le reste de la visite.
    index = undefined;
    return null;
  }
}
