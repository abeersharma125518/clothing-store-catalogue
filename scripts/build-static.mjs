import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/**
 * Build the GitHub Pages export.
 *
 * Next.js cannot export API route handlers, so during this build the API
 * folder is temporarily moved outside src/app and restored afterwards. The
 * app uses browser-side demo fallbacks when NEXT_PUBLIC_STATIC_DEMO is true.
 */
const root = process.cwd();
const apiDir = join(root, "src", "app", "api");
const backupDir = join(root, ".static-build", "api");
const outDir = join(root, "out");
const nextBin = join(root, "node_modules", "next", "dist", "bin", "next");

const env = {
  ...process.env,
  NEXT_PUBLIC_STATIC_DEMO: "true",
  NEXT_PUBLIC_BASE_PATH: "/clothing-store-catalogue",
  NEXT_PUBLIC_SITE_URL:
    "https://abeersharma125518.github.io/clothing-store-catalogue",
};

rmSync(outDir, { recursive: true, force: true });

let moved = false;
let status = 0;

try {
  if (existsSync(apiDir)) {
    mkdirSync(dirname(backupDir), { recursive: true });
    rmSync(backupDir, { recursive: true, force: true });
    renameSync(apiDir, backupDir);
    moved = true;
  }

  const result = spawnSync(process.execPath, [nextBin, "build"], {
    cwd: root,
    env,
    stdio: "inherit",
  });
  status = result.status ?? (result.error ? 1 : 0);
  if (result.error) console.error(result.error);
} finally {
  if (moved) renameSync(backupDir, apiDir);
}

if (status === 0) {
  writeFileSync(join(outDir, ".nojekyll"), "");
  console.log("\nStatic export ready in out/ — deploy that folder to GitHub Pages.");
}

process.exit(status);
