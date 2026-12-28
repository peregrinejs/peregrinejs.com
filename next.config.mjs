import nextMDX from '@next/mdx'
import { linguiMacroSwcPlugin } from '@lingui/swc-plugin/options'
import { fileURLToPath } from 'node:url'

import shortcuts from './src/lib/shortcuts.ts'
import { getPagePath } from './src/lib/site.ts'
import { DEFAULT_LOCALE, LOCALES } from './src/Locale.ts'

const localPath = (path) => fileURLToPath(new URL(path, import.meta.url))
const localPlugin = (name) => localPath(`./src/mdx/${name}.mjs`)

// Turbopack needs options that can be serialized, so plugins are named here
// instead of imported. Those in src/mdx wrap plugins with other options.
const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [
      'remark-frontmatter',
      'remark-mdx-frontmatter',
      localPlugin('remarkTypography'),
      'remark-gfm',
    ],
    rehypePlugins: ['rehype-slug', localPlugin('rehypeHighlight')],
  },
})

/** @type {import('next').NextConfig} */
const nextConfig = withMDX({
  // Indexes the docs for search at the end of the build.
  adapterPath: localPath('./scripts/adapter.mjs'),
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  turbopack: {
    // Compiles the catalogs in `src/locales`.
    rules: {
      '*.po': {
        loaders: [
          { loader: '@lingui/loader', options: { failOnCompileError: true } },
        ],
        as: '*.js',
      },
    },
    // Turbopack warns that it does not optimize AVIF files. The hero photos
    // already are.
    ignoreIssue: [{ path: '**/*.avif', title: /AVIF image not supported/ }],
  },
  experimental: {
    // Turns the macros of Lingui into code.
    swcPlugins: [linguiMacroSwcPlugin()],
    // `app/global-not-found.tsx`. A root layout below `[locale]` can't have a
    // `not-found.tsx` for URLs that aren't pages.
    globalNotFound: true,
  },
  async redirects() {
    return [
      // `src/proxy.ts` redirects URLs without a locale.
      ...LOCALES.flatMap((locale) =>
        Object.entries(shortcuts).map(([source, destination]) => ({
          source: getPagePath(source, locale),
          destination: getPagePath(destination, locale),
          permanent: false,
        })),
      ),
      // The site used to have a Spanish version under /es. Remove these when it
      // has one again.
      ...Object.entries(shortcuts).map(([source, destination]) => ({
        source: `/es${source}`,
        destination: getPagePath(destination, DEFAULT_LOCALE),
        permanent: true,
      })),
      // Separate from the rule below, which would redirect to `/en/` on Vercel.
      {
        source: '/es',
        destination: getPagePath('/', DEFAULT_LOCALE),
        permanent: true,
      },
      {
        source: '/es/:path+',
        destination: getPagePath('/:path+', DEFAULT_LOCALE),
        permanent: true,
      },
    ]
  },
})

export default nextConfig
