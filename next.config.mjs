import nextMDX from '@next/mdx'
import mdxOptions from './src/mdxOptions.mjs'

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: { ...mdxOptions, providerImportSource: '@mdx-js/react' },
})

/** @type {import('next').NextConfig} */
const nextConfig = withMDX({
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  i18n: {
    // Pages live under /en. The 'default' locale only exists so that proxy.ts can
    // recognize unprefixed URLs.
    // https://nextjs.org/docs/advanced-features/i18n-routing#prefixing-the-default-locale
    locales: ['default', 'en'],
    defaultLocale: 'default',
    localeDetection: false,
  },
  async redirects() {
    // Also see proxy.ts, which redirects all other unprefixed URLs to /en.
    //
    // With `locale: false`, sources match the path after Next.js has added the
    // default locale to it, so `/default/docs` matches a request for `/docs`.
    // This lets each redirect reach its /en page in one hop.
    return [
      {
        source: '/:locale(default|en)/docs',
        destination: '/en/docs/ios/introduction',
        locale: false,
        permanent: false,
      },
      {
        source: '/:locale(default|en)/docs/:platform(android|ios)',
        destination: '/en/docs/:platform/introduction',
        locale: false,
        permanent: false,
      },
      {
        source: '/:locale(default|en)/licenses',
        destination: '/en/license',
        locale: false,
        permanent: false,
      },
      // The site used to have a Spanish version under /es.
      {
        source: '/default/es/docs',
        destination: '/en/docs/ios/introduction',
        locale: false,
        permanent: true,
      },
      {
        source: '/default/es/docs/:platform(android|ios)',
        destination: '/en/docs/:platform/introduction',
        locale: false,
        permanent: true,
      },
      {
        source: '/default/es/licenses',
        destination: '/en/license',
        locale: false,
        permanent: true,
      },
      // Separate from the rule below, which would redirect to `/en/` on Vercel.
      {
        source: '/default/es',
        destination: '/en',
        locale: false,
        permanent: true,
      },
      {
        source: '/default/es/:path+',
        destination: '/en/:path+',
        locale: false,
        permanent: true,
      },
    ]
  },
  // The sitemap lists these directories at request time.
  outputFileTracingIncludes: {
    '/sitemap.xml': ['./src/docs/**/*', './src/pages/**/*'],
  },
  experimental: {
    // The docs are a single NextJS page which utilizes `getStaticProps` with
    // markdown content, some of which exceeds the 128kb limit.
    largePageDataBytes: 512 * 1024,
  },
  webpack: config => {
    config.experiments = {
      ...config.experiments,
      layers: true,
      topLevelAwait: true,
    }

    return config
  },
})

export default nextConfig
