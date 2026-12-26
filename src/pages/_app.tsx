import type { AppProps } from 'next/app'
import type { JSX } from 'react'

import { useMediaQuery } from '@imhoff/react-hooks'
import { MDXProvider } from '@mdx-js/react'
import { useAtom } from 'jotai'
import { useEffect } from 'react'

import type { MDXDirectory } from '@src/lib/mdx'

import bpAtom, { media } from '@src/atoms/bpAtom'
import sidebarAtom from '@src/atoms/sidebarAtom'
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
  const [bp, setBp] = useAtom(bpAtom)
  const [, setSidebar] = useAtom(sidebarAtom)
  const isSm = useMediaQuery(media.sm)
  const isXl = useMediaQuery(media.xl)

  useEffect(() => {
    setBp(() => (isXl ? 'xl' : isSm ? 'sm' : null))
  }, [isSm, isXl, setBp])

  useEffect(() => {
    if (bp === 'sm') {
      setSidebar((sidebar) => ({ ...sidebar, open: true }))
    }
  }, [bp, setSidebar])

  return (
    <MDXDirectoryContext.Provider value={pageProps.mdx ?? {}}>
      <MDXProvider components={baseComponents}>
        <Component {...pageProps} />
      </MDXProvider>
    </MDXDirectoryContext.Provider>
  )
}

export default MyApp
