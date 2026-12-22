import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => fs.readFileSync(resolve(root, name), "utf8");
const html = read("blue-mage-source.html")
  .replace(/<link [^>]*href="(src\/[^"]+\.css)"[^>]*>/g, (_, file) => "<style>\n" + read(file) + "\n</style>")
  .replace(/<script src="(src\/[^"]+\.js)"><\/script>/g, (_, file) => "<script>\n" + read(file) + "\n</script>");
if (/src="src\/|href="src\//.test(html)) throw Error("Check asset paths in blue-mage-source.html");
fs.writeFileSync(resolve(root, "Blue-Mage-V2.html"), html);

const folder = "characters/chibi-realms/";
const standalone = read(folder + "index.html").replace(
  /<script src="([^"]+)"><[/]script>/g,
  (_, file) => "<script>\n" + read(folder + file) + "\n</script>"
);
if (standalone.includes("<script src=")) throw Error("Check Chibi Realms script paths");
fs.writeFileSync(resolve(root, "Chibi-Realms.html"), standalone);
