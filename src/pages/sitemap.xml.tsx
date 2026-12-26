import type { GetServerSideProps } from 'next'

import getSitemapPaths from '@src/lib/getSitemapPaths'
import { getPageUrl } from '@src/lib/site'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const paths = await getSitemapPaths()
  const urls = paths.map((p) => `  <url><loc>${getPageUrl(p)}</loc></url>`)

  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=86400')
  res.end(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n'),
  )

  return { props: {} }
}

const Sitemap = (): null => null

export default Sitemap
