'use client'

import type { JSX } from 'react'
import type React from 'react'

import { plural } from '@lingui/core/macro'
import { Trans, useLingui } from '@lingui/react/macro'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { MAIN_ID } from '@src/components/SkipLink'
import CloseIcon from '@src/icons/CloseIcon'
import SearchIcon from '@src/icons/SearchIcon'
import { loadIndex } from '@src/lib/docs/searchDocs'
import useRoute from '@src/lib/docs/useRoute'
import useLocale from '@src/lib/useLocale'
import { prettyPlatform } from '@src/Platform'

import Result from './Result'
import useSearch from './useSearch'

const subscribe = () => () => {}

/** The shortcut as the visitor's keyboard names it, once that is known. */
const useShortcut = (): string | null =>
  useSyncExternalStore(
    subscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'),
    () => null,
  )

/**
 * A button that opens a dialog to search the docs of the current platform.
 */
const Search = (): JSX.Element => {
  const pathname = usePathname()
  const { platform } = useRoute()
  const locale = useLocale()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  // The result that was clicked, until its page is open.
  const followedRef = useRef<URL>(null)
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const query = text.trim()
  const { outcome, pending, retry } = useSearch(query, platform, open)
  const shortcut = useShortcut()
  const { t } = useLingui()
  const platformName = prettyPlatform(platform)
  const title = t`Search the ${platformName} docs`

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { altKey, ctrlKey, key, metaKey, shiftKey } = event

      if (
        !altKey &&
        !shiftKey &&
        metaKey !== ctrlKey &&
        key.toLowerCase() === 'k'
      ) {
        event.preventDefault()
        setOpen(true)
        // If the dialog is already open.
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    followedRef.current = null

    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal()
    }

    inputRef.current?.select()
    // Searching reports the error if this fails.
    // eslint-disable-next-line unicorn/prefer-await
    loadIndex(platform, locale).catch(() => undefined)
  }, [locale, open, platform])

  // Moves the focus to the result that was followed. The page has scrolled
  // there by now.
  useEffect(() => {
    const url = followedRef.current

    if (open || url?.pathname !== pathname) {
      return
    }

    followedRef.current = null

    const target = document.querySelector<HTMLElement>(
      url.hash || `#${MAIN_ID}`,
    )
    const link = target?.closest('a') ?? target

    link?.focus({ preventScroll: true })
  }, [open, pathname])

  const handleResultClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // These open the result elsewhere.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return
    }

    followedRef.current = new URL(event.currentTarget.href)
    dialogRef.current?.close()
  }

  const handleDialogKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) {
      return
    }

    const links = [...event.currentTarget.querySelectorAll<HTMLElement>('a')]
    const index = links.indexOf(document.activeElement as HTMLElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      links[index + 1]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      ;(links[index - 1] ?? inputRef.current)?.focus()
    } else if (event.key === 'Enter' && event.target === inputRef.current) {
      event.preventDefault()

      // Not the results of an earlier query.
      if (!pending) {
        links[0]?.click()
      }
    }
  }

  const getStatus = (): string => {
    if (!query) {
      return t`Find a topic, function or class.`
    }

    if (!outcome) {
      return t`Searching…`
    }

    if (!outcome.pages) {
      return process.env.NODE_ENV === 'development'
        ? 'There is no search index. Run “pnpm build” once to create it.'
        : t`Search could not be loaded. Check your connection and try again.`
    }

    const count = outcome.pages.length
    const { query: searched } = outcome

    return t`${plural(count, {
      0: `No pages for “${searched}” in the ${platformName} docs`,
      one: `# page for “${searched}” in the ${platformName} docs`,
      other: `# pages for “${searched}” in the ${platformName} docs`,
    })}`
  }

  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        className="relative ml-auto flex size-8 cursor-pointer items-center gap-2 text-gray3 before:absolute before:-inset-1.5 hover:text-gray1 focus:text-gray1 focus-visible:outline-2 focus-visible:outline-accent2 sm:mt-4 sm:ml-0 sm:w-full sm:bg-gray5 sm:px-2.5 sm:text-sm sm:ring-1 sm:ring-gray4 sm:hover:ring-border"
        type="button"
        onClick={(event) => {
          // Safari does not focus buttons on click, and the dialog returns the
          // focus to where it was.
          event.currentTarget.focus()
          setOpen(true)
        }}
      >
        <SearchIcon className="size-7 max-sm:mx-auto sm:size-4" />
        <span className="max-sm:sr-only">
          <Trans>Search docs</Trans>
        </span>
        <kbd
          aria-hidden
          className="ml-auto font-sans text-xs max-sm:hidden [@media(hover:none)]:hidden"
        >
          {shortcut}
        </kbd>
      </button>
      {/* The keyboard can also close it with Escape. */}
      {}
      <dialog
        ref={dialogRef}
        aria-label={title}
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-contentbg text-gray2 shadow-2xl shadow-bg select-text backdrop:bg-bg/70 backdrop:backdrop-blur-xs open:flex sm:mx-auto sm:mt-[10vh] sm:h-fit sm:max-h-[80vh] sm:max-w-xl sm:border sm:border-gray4"
        onClick={(event) => {
          // The content covers the dialog, so this is outside of it.
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        onClose={() => {
          setOpen(false)
        }}
        onKeyDown={handleDialogKeyDown}
      >
        {open ? (
          <>
            <div className="flex shrink-0 items-center border-b-2 border-gray4 has-[input:focus]:border-accent1">
              <SearchIcon
                aria-hidden
                className="ml-4 size-5 shrink-0 text-gray3 sm:ml-5"
              />
              <input
                ref={inputRef}
                aria-label={title}
                autoCapitalize="none"
                autoComplete="off"
                autoCorrect="off"
                className="h-14 min-w-0 flex-1 px-3 text-base text-gray1 outline-none placeholder:text-gray3"
                enterKeyHint="search"
                placeholder={title}
                spellCheck={false}
                type="text"
                value={text}
                onChange={(event) => {
                  setText(event.target.value)
                }}
              />
              <button
                aria-label={t`Close search`}
                className="mx-1 flex size-11 shrink-0 cursor-pointer items-center justify-center text-gray3 hover:text-gray1 focus:text-gray1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent2"
                type="button"
                onClick={() => {
                  dialogRef.current?.close()
                }}
              >
                <CloseIcon className="size-7" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <p className="mx-4 my-3 text-xs text-gray3 sm:mx-5" role="status">
                {getStatus()}
              </p>
              {outcome && !outcome.pages ? (
                <button
                  className="mx-4 mb-4 min-h-11 cursor-pointer bg-gray4 px-4 font-bold text-gray1 focus-visible:outline-2 focus-visible:outline-accent2 sm:mx-5"
                  type="button"
                  onClick={() => {
                    retry()
                    inputRef.current?.focus()
                  }}
                >
                  <Trans>Try again</Trans>
                </button>
              ) : null}
              {outcome?.pages?.length ? (
                <ul className="m-0 list-none p-0">
                  {outcome.pages.map(({ headings, ...page }) => (
                    <li
                      key={page.url}
                      className="my-0 border-t border-gray4 py-2"
                    >
                      <Result {...page} onClick={handleResultClick} />
                      {headings.length > 0 ? (
                        <ul className="my-0 mr-0 ml-4 list-none border-l border-gray4 p-0 sm:ml-5">
                          {headings.map((heading) => (
                            <li key={heading.url} className="my-0">
                              <Result
                                {...heading}
                                heading
                                onClick={handleResultClick}
                              />
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </>
        ) : null}
      </dialog>
    </>
  )
}

export default Search
