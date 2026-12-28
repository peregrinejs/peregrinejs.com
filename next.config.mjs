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
        source: '/docs',
        destination: '/docs/ios/introduction',
        permanent: false,
      },
      {
        source: '/docs/:platform(android|ios)',
        destination: '/docs/:platform/introduction',
        permanent: false,
      },
      {
        source: '/licenses',
        destination: '/license',
        permanent: false,
      },
      // The site used to have a Spanish version under /es. These skip the
      // shortcuts above.
      {
        source: '/es/docs',
        destination: '/docs/ios/introduction',
        permanent: true,
      },
      {
        source: '/es/docs/:platform(android|ios)',
        destination: '/docs/:platform/introduction',
        permanent: true,
      },
      {
        source: '/es/licenses',
        destination: '/license',
        permanent: true,
      },
      // All pages used to be under /en. The home page has its own rule, because
      // Vercel handles an empty path differently.
      {
        source: '/:locale(en|es)',
        destination: '/',
        permanent: true,
      },
      {
        source: '/:locale(en|es)/:path+',
        destination: '/:path+',
        permanent: true,
      },
    ]
  },
})

export default nextConfig
