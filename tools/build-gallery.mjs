import { readdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const entries = await readdir(new URL("gallery/", root), { withFileTypes: true });
const names = entries.filter(entry => entry.isFile() && /\.(jpe?g|png|webp)$/i.test(entry.name))
  .map(entry => entry.name).sort();
const order = JSON.parse(await readFile(new URL("gallery/order.json", root), "utf8"));
const sorted = [...new Set([...order.filter(name => names.includes(name)), ...names])];
await writeFile(new URL("gallery-list.js", root), "window.galleryUploads = " + JSON.stringify(sorted) + ";\n");
