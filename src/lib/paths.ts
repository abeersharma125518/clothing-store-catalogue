/**
 * GitHub Pages serves the exported site from a repository sub-path such as
 * /clothing-store-catalogue. Next.js adds basePath to <Link> and router calls
 * automatically, but code that writes to window.history directly has to add it
 * itself.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/$/,
  "",
);

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
