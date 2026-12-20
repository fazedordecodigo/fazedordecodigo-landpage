import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const output = "dist";
const placeholder = "YOUR_WEB3FORMS_ACCESS_KEY";
const index = readFileSync("index.html", "utf8");
const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

if (!index.includes(placeholder)) {
  throw new Error("Web3Forms access key placeholder not found in index.html");
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output);

execFileSync(
  "npx",
  ["--yes", "--package", "typescript@5.9.3", "tsc", "--outDir", `${output}/js`],
  { stdio: "inherit" },
);

for (const path of ["assets", "css", "robots.txt", "sitemap.xml"]) {
  cpSync(path, `${output}/${path}`, { recursive: true });
}

const escapedKey = accessKey
  ?.replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

writeFileSync(
  `${output}/index.html`,
  escapedKey ? index.replace(placeholder, () => escapedKey) : index,
);
