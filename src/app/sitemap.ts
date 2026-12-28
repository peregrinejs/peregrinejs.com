import type { MetadataRoute } from 'next'

import { getPageLocales } from '@src/lib/content'
import getSitemapPaths from '@src/lib/getSitemapPaths'
import { getPageUrl } from '@src/lib/site'

const sitemap = (): MetadataRoute.Sitemap =>
  getSitemapPaths().flatMap((path) =>
    getPageLocales(path).map((locale) => ({ url: getPageUrl(path, locale) })),
  )

export default sitemap
