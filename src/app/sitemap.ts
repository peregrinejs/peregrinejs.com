import type { MetadataRoute } from 'next'

import getSitemapPaths from '@src/lib/getSitemapPaths'
import { getPageUrl } from '@src/lib/site'

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const paths = await getSitemapPaths()

  return paths.map((p) => ({ url: getPageUrl(p) }))
}

export default sitemap
