import { copyFileSync, existsSync, mkdirSync, readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const sourceDir = path.join(repoRoot, "docs", "previews");
const targetDir = path.join(repoRoot, "public", "previews");

if (!existsSync(sourceDir)) {
  process.exit(0);
}

mkdirSync(targetDir, { recursive: true });

for (const fileName of readdirSync(sourceDir)) {
  if (!fileName.endsWith(".gif")) {
    continue;
  }
  copyFileSync(
    path.join(sourceDir, fileName),
    path.join(targetDir, fileName)
  );
}
