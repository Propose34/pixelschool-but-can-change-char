import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => fs.readFileSync(resolve(root, name), "utf8");
const html = read("index.html")
  .replace(/<link [^>]*href="(src\/[^"]+\.css)"[^>]*>/g, (_, file) => "<style>\n" + read(file) + "\n</style>")
  .replace(/<script src="(src\/[^"]+\.js)"><\/script>/g, (_, file) => "<script>\n" + read(file) + "\n</script>");
if (/src="src\/|href="src\//.test(html)) throw Error("Check asset paths in index.html");
fs.writeFileSync(resolve(root, "Blue-Mage-V2.html"), html);
