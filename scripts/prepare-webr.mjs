import { access, cp, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { WebR } from "webr";

const root = fileURLToPath(new URL("../", import.meta.url));
const entry = fileURLToPath(import.meta.resolve("webr"));
const dist = dirname(entry);
const { version } = JSON.parse(await readFile(join(dist, "../package.json"), "utf8"));
const target = resolve(root, "public/webr", version);
await mkdir(target, { recursive: true });

const runtimeFiles = ["R.js", "R.wasm", "libRblas.so", "libRlapack.so", "vfs", "webr.mjs", "webr-worker.js"];
await Promise.all([
  ...runtimeFiles.map((file) => cp(join(dist, file), join(target, file), { recursive: true })),
  cp(join(dist, "../LICENSE.md"), join(target, "LICENSE.md")),
]);

const bundle = join(target, "tidyverse.tar.gz");
const cached = await access(bundle).then(() => true, () => false);
if (!cached) {
  console.log("Preparing the tidyverse WebAssembly library…");
  const runtime = new WebR({ interactive: false, downloadTimeout: 25000 });
  try {
    await runtime.init();
    await runtime.evalRVoid(`
      dir.create("/opt/course-library", recursive = TRUE)
      .libPaths(c("/opt/course-library", .libPaths()))
    `);
    await runtime.installPackages("tidyverse", { mount: false });
    await runtime.evalRVoid(`
      stopifnot(requireNamespace("tidyverse", quietly = TRUE, lib.loc = "/opt/course-library"))
      setwd("/opt/course-library")
      utils::tar("/tmp/tidyverse.tar.gz", list.files(), compression = "gzip", tar = "internal")
    `);
    const bytes = await runtime.FS.readFile("/tmp/tidyverse.tar.gz");
    if (bytes.length >= 100 * 1024 * 1024) throw new Error("GitHub cannot store a library bundle over 100 MiB.");
    const staging = `${bundle}.${process.pid}.tmp`;
    await writeFile(staging, bytes);
    await rename(staging, bundle);
    console.log(`Tidyverse archive ready (${(bytes.length / 1024 / 1024).toFixed(1)} MiB).`);
  } finally {
    runtime.close();
  }
}
