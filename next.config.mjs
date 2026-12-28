import nextMDX from '@next/mdx'
import { fileURLToPath } from 'node:url'

const localPath = path => fileURLToPath(new URL(path, import.meta.url))
const localPlugin = name => localPath(`./src/mdx/${name}.mjs`)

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
    // Turbopack warns that it does not optimize AVIF files. The hero photos
    // already are.
    ignoreIssue: [{ path: '**/*.avif', title: /AVIF image not supported/ }],
  },
  async redirects() {
    return [
      {
        source: '/:en(en)?/docs',
        destination: '/en/docs/ios/introduction',
        permanent: false,
      },
      {
        source: '/:en(en)?/docs/:platform(android|ios)',
        destination: '/en/docs/:platform/introduction',
        permanent: false,
      },
      {
        source: '/:en(en)?/licenses',
        destination: '/en/license',
        permanent: false,
      },
      // The site used to have a Spanish version under /es.
      {
        source: '/es/docs',
        destination: '/en/docs/ios/introduction',
        permanent: true,
      },
      {
        source: '/es/docs/:platform(android|ios)',
        destination: '/en/docs/:platform/introduction',
        permanent: true,
      },
      {
        source: '/es/licenses',
        destination: '/en/license',
        permanent: true,
      },
      // Separate from the rule below, which would redirect to `/en/` on Vercel.
      {
        source: '/es',
        destination: '/en',
        permanent: true,
      },
      {
        source: '/es/:path+',
        destination: '/en/:path+',
        permanent: true,
      },
      // All other URLs without /en, except for files.
      {
        source: '/',
        destination: '/en',
        permanent: false,
      },
      {
        source: '/:path((?!en/|en$|_next/|api/|.*\\.).+)',
        destination: '/en/:path',
        permanent: false,
      },
    ]
  },
})

export default nextConfig
