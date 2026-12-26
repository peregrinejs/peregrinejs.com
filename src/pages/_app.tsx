import type { AppProps } from 'next/app'
import type { JSX } from 'react'

import { useEvent, useMediaQuery } from '@imhoff/react-hooks'
import { MDXProvider } from '@mdx-js/react'
import { useAtom } from 'jotai'
import inRange from 'lodash/fp/inRange'
import { useEffect } from 'react'

import type { MDXDirectory } from '@src/lib/mdx'

import bpAtom, { media } from '@src/atoms/bpAtom'
import sidebarAtom from '@src/atoms/sidebarAtom'
import { MDXDirectoryContext } from '@src/lib/mdx'
import baseComponents from '@src/lib/mdx/components'
import '@src/styles/globals.css'

// Keep in sync with the copy button in src/styles/shiki.css.
const shikiCopySpacing = 13
const shikiCopySize = 18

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

  useEvent(
    typeof document !== 'undefined' ? document : undefined,
    'click',
    (event: Event) => {
      if (
        event instanceof MouseEvent &&
        event.target instanceof HTMLPreElement &&
        event.target.classList.contains('shiki')
      ) {
        // `innerText` keeps the rendered line breaks
        // eslint-disable-next-line unicorn/prefer-dom-node-text-content
        const { dataset, innerText: text, offsetWidth: width } = event.target
        const { offsetX: x, offsetY: y } = event
        const positionX = width - shikiCopySpacing - shikiCopySize
        const positionY = shikiCopySpacing

        if (
          inRange(positionX, positionX + shikiCopySize, x) &&
          inRange(positionY, positionY + shikiCopySize, y)
        ) {
          navigator.clipboard
            .writeText(text.replace(/\n\n/g, '\n'))
            .then(() => {
              dataset.copied = 'true'
              window.setTimeout(() => delete dataset.copied, 1000)
            })
            .catch(() => {
              alert('Browser does not support clipboard access')
            })
        }
      }
    },
  )

  return (
    <MDXDirectoryContext.Provider value={pageProps.mdx ?? {}}>
      <MDXProvider components={baseComponents}>
        <Component {...pageProps} />
      </MDXProvider>
    </MDXDirectoryContext.Provider>
  )
}

export default MyApp
