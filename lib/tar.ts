import type { FSMetaData } from "webr";

const decoder = new TextDecoder();

/** Décompresse une archive .tar.gz, sauf si le serveur l'a déjà fait. */
export async function gunzip(bytes: Uint8Array<ArrayBuffer>) {
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return bytes;
  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** Indique où se trouve chaque fichier dans une archive tar, pour la monter sans l'extraire. */
export function indexTar(archive: Uint8Array): FSMetaData {
  const files: FSMetaData["files"] = [];
  let longName = "";
  for (
    let header = 0;
    header + 512 <= archive.length && archive[header] !== 0;
  ) {
    const text = (offset: number, length: number) =>
      decoder
        .decode(archive.subarray(header + offset, header + offset + length))
        .split("\0", 1)[0];
    const size = Number.parseInt(text(124, 12).trim() || "0", 8);
    const type = text(156, 1);
    const start = header + 512;
    if (type === "L") {
      longName = decoder
        .decode(archive.subarray(start, start + size))
        .split("\0", 1)[0];
    } else {
      const prefix = text(345, 155);
      const name =
        longName || (prefix ? `${prefix}/${text(0, 100)}` : text(0, 100));
      longName = "";
      if (type === "" || type === "0")
        files.push({ filename: `/${name}`, start, end: start + size });
      else if (type !== "5")
        throw new Error(`Entrée tar non prise en charge : ${name} (${type}).`);
    }
    header = start + Math.ceil(size / 512) * 512;
  }
  return { files, gzip: false };
}
