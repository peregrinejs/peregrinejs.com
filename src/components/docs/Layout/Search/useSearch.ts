import { useEffect, useState } from 'react'

import type { PageMatch } from '@src/lib/docs/searchDocs'
import type Platform from '@src/Platform'

import searchDocs from '@src/lib/docs/searchDocs'
import useLocale from '@src/lib/useLocale'

interface Outcome {
  query: string
  platform: Platform
  /** Missing if the search failed. */
  pages?: PageMatch[]
}

export interface Search {
  /** The latest outcome, which can be of an earlier query. */
  outcome?: Outcome
  /** Whether the outcome is still to be updated. */
  pending: boolean
  retry: () => void
}

/**
 * Searches the docs of a platform while the query changes.
 */
export default function useSearch(
  query: string,
  platform: Platform,
  enabled: boolean,
): Search {
  const locale = useLocale()
  const [latest, setOutcome] = useState<Outcome>()
  const outcome = query && latest?.platform === platform ? latest : undefined
  const pending = query !== '' && outcome?.query !== query

  useEffect(() => {
    if (!enabled || !pending) {
      return
    }

    let current = true
    const timeout = window.setTimeout(() => {
      void searchDocs(query, platform, locale)
        .catch(() => undefined)
        .then((pages) => {
          if (current) {
            setOutcome({ query, platform, pages })
          }
        })
    }, 100)

    return () => {
      current = false
      window.clearTimeout(timeout)
    }
  }, [enabled, locale, pending, platform, query])

  return {
    outcome,
    pending,
    retry: () => {
      setOutcome(undefined)
    },
  }
}
