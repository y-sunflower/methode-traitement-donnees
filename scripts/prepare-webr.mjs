import {
  access,
  cp,
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { WebR } from "webr";

const root = fileURLToPath(new URL("../", import.meta.url));
const entry = fileURLToPath(import.meta.resolve("webr"));
const dist = dirname(entry);
const { version } = JSON.parse(
  await readFile(join(dist, "../package.json"), "utf8"),
);
const target = resolve(root, "public/webr", version);
await mkdir(target, { recursive: true });

const runtimeFiles = [
  "R.js",
  "R.wasm",
  "libRblas.so",
  "libRlapack.so",
  "vfs",
  "webr.mjs",
  "webr-worker.js",
];
await Promise.all([
  ...runtimeFiles.map((file) =>
    cp(join(dist, file), join(target, file), { recursive: true }),
  ),
  cp(join(dist, "../LICENSE.md"), join(target, "LICENSE.md")),
]);

const bundle = join(target, "tidyverse.tar.gz");
const help = join(target, "aide");
const helpIndex = join(help, "index.json");
// L'index est écrit en dernier : sa présence garantit que l'archive et les fiches sont complètes.
const cached = await access(helpIndex).then(
  () => true,
  () => false,
);
if (!cached) await prepareLibrary();

async function startR(library) {
  const runtime = new WebR({ interactive: false, downloadTimeout: 25000 });
  await runtime.init();
  await runtime.FS.mkdir("/course-library");
  await runtime.FS.mount("NODEFS", { root: library }, "/course-library");
  await runtime.evalRVoid('.libPaths(c("/course-library", .libPaths()))');
  return runtime;
}

/** Garde le titre et le contenu d'une fiche, sans les liens internes et images qui n'existent pas dans le cours. */
function cleanPage(html) {
  const title = html.match(/<h3>Title<\/h3>\s*<p>([\s\S]*?)<\/p>/)?.[1] ?? "";
  const body = html
    .slice(html.indexOf("<h3>", html.indexOf("<h3>Name</h3>") + 1))
    .replace(/<p>(?:(?!<\/p>)[\s\S])*\\Sexpr\[[\s\S]*?<\/p>/g, "")
    .replace(/<img\b[^>]*?\balt=(["'])(.*?)\1[^>]*>/g, "<strong>$2</strong>")
    .replace(/<img\b[^>]*>/g, "")
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (_, attributes, label) => {
      const url = attributes.match(/href=(["'])(https?:.*?)\1/)?.[2];
      return url
        ? `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`
        : label;
    })
    .replace(/ id=(["']).*?\1/g, "")
    .replaceAll("&#8288;", "");
  return `<h2>${title}</h2>\n${body}`;
}

async function writeHelp(library, core) {
  // Du plus prioritaire au moins prioritaire quand deux packages exportent le même nom.
  const packages = [...core, "tidyselect", "base", "stats", "utils", "scales"];
  const source = await readFile(join(root, "scripts/aide.R"), "utf8");
  const extracted = {};
  const queue = [
    "base",
    "stats",
    "ggplot2",
    ...packages.filter((name) => !["base", "stats", "ggplot2"].includes(name)),
  ];
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const runtime = await startR(library);
      try {
        await runtime.evalRVoid(source);
        for (let name = queue.shift(); name; name = queue.shift()) {
          extracted[name] = JSON.parse(
            await runtime.evalRString(`extraire_aide("${name}")`),
          );
        }
      } finally {
        runtime.close();
      }
    }),
  );
  await rm(help, { recursive: true, force: true });
  for (const name of packages) {
    await mkdir(join(help, name), { recursive: true });
    await Promise.all(
      Object.entries(extracted[name].pages).map(([page, html]) =>
        writeFile(join(help, name, `${page}.html`), cleanPage(html)),
      ),
    );
  }
  return packages.map((name) => [name, extracted[name].index]);
}

async function prepareLibrary() {
  console.log(
    "Preparing the tidyverse WebAssembly library and its help pages…",
  );
  const library = await mkdtemp(join(tmpdir(), "course-library-"));
  let runtime;
  try {
    runtime = await startR(library);
    await runtime.installPackages("tidyverse", { mount: false });
    const core = await (await runtime.evalR("tidyverse:::core")).toArray();
    const index = await writeHelp(library, core);
    // Le cours n'utilise que les packages principaux du tidyverse, leurs dépendances, et aucune documentation dans R.
    await runtime.evalRVoid(`
      setwd("/course-library")
      core <- tidyverse:::core
      needed <- unlist(tools::package_dependencies(core, installed.packages(), c("Depends", "Imports"), recursive = TRUE))
      files <- list.files(intersect(c("tidyverse", core, needed), list.files()), recursive = TRUE, full.names = TRUE)
      files <- files[!grepl("^[^/]+/(help|doc|html|tests|bench|demo)/", files)]
      utils::tar("/tmp/tidyverse.tar.gz", files, compression = "gzip", tar = "internal")
    `);
    const bytes = await runtime.FS.readFile("/tmp/tidyverse.tar.gz");
    const staging = `${bundle}.${process.pid}.tmp`;
    await writeFile(staging, bytes);
    await rename(staging, bundle);
    await writeFile(helpIndex, JSON.stringify(index));
    console.log(
      `Tidyverse archive ready (${(bytes.length / 1024 / 1024).toFixed(1)} MiB).`,
    );
  } finally {
    runtime?.close();
    await rm(library, { recursive: true, force: true });
  }
}
