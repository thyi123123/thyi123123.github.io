import { readdir, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const entries = await readdir(new URL("gallery/", root), { withFileTypes: true });
const names = entries.filter(entry => entry.isFile() && /\.(jpe?g|png|webp)$/i.test(entry.name))
  .map(entry => entry.name).sort();
await writeFile(new URL("gallery-list.js", root), "window.galleryUploads = " + JSON.stringify(names) + ";\n");
