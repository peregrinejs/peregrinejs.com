'use client'

import type { JSX } from 'react'

import { useEffect, useSyncExternalStore } from 'react'

import SkipLink, { MAIN_ID } from '@src/components/SkipLink'
import { DEFAULT_LOCALE } from '@src/Locale'

export interface NotFoundProps {
  translations: Partial<
    Record<string, Record<'title' | 'message' | 'skip', string>>
  >
}

const subscribe = () => () => {}

/**
 * The 404 page. All URLs get the same file, in English, so this changes it to
 * the language in the URL.
 */
const NotFound = ({ translations }: NotFoundProps): JSX.Element => {
  const locale = useSyncExternalStore<string>(
    subscribe,
    () => location.pathname.split('/', 2)[1],
    () => DEFAULT_LOCALE,
  )
  const language = Object.keys(translations).includes(locale)
    ? locale
    : DEFAULT_LOCALE
  const text = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
      <title>{text?.title}</title>
      <SkipLink>{text?.skip}</SkipLink>
      <main
        className="flex h-screen items-center justify-center gap-5 outline-none"
        id={MAIN_ID}
        tabIndex={-1}
      >
        <h1 className="m-0 text-2xl">404</h1>
        <p className="m-0 text-sm">{text?.message}</p>
      </main>
    </>
  )
}

export default NotFound
