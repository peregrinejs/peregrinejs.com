import type Platform from '@src/Platform'

/**
 * Resolves the `href` of a link within the docs, which can be:
 *  - External: starts with `https://`
 *  - Internal: starts with `/`, e.g. `/license`
 *  - Relative: starts with `#`, e.g. `#introduction`
 *  - otherwise, the path of a docs page, e.g. `reference/functions`
 */
export default function getDocsHref(href: string, platform: Platform): string {
  return /^(?:https:\/\/|\/|#)/.test(href) ? href : `/docs/${platform}/${href}`
}
