/**
 * Creates a URL-friendly slug, e.g. `Path Handlers` becomes `path-handlers`.
 */
export default function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')
}
