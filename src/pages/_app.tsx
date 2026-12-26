import type { AppProps } from 'next/app'
import type { JSX } from 'react'

import { MDXProvider } from '@mdx-js/react'
import Head from 'next/head'

import type { MDXDirectory } from '@src/lib/mdx'

import { fontVariables } from '@src/fonts'
import { MDXDirectoryContext } from '@src/lib/mdx'
import baseComponents from '@src/lib/mdx/components'
import '@src/styles/globals.css'

export interface AppPageProps {
  readonly mdx?: MDXDirectory
}

const MyApp = ({
  Component,
  pageProps,
}: AppProps<AppPageProps>): JSX.Element => {
  return (
    <MDXDirectoryContext.Provider value={pageProps.mdx ?? {}}>
      <Head>
        <style>{fontVariables}</style>
      </Head>
      <MDXProvider components={baseComponents}>
        <Component {...pageProps} />
      </MDXProvider>
    </MDXDirectoryContext.Provider>
  )
}

export default MyApp
