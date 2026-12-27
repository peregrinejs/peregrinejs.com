import { useEffect, useState } from 'react'

import type { PageMatch } from '@src/lib/docs/searchDocs'
import type Platform from '@src/Platform'

import searchDocs from '@src/lib/docs/searchDocs'

interface Outcome {
  query: string
  platform: Platform
  /**
  Missing if the search failed.
  */
  pages?: PageMatch[]
}

export interface Search {
  /**
  The latest outcome, which can be of an earlier query.
  */
  outcome?: Outcome
  /**
  Whether the outcome is still to be updated.
  */
  pending: boolean
  retry: () => void
}

/**
Searches the docs of a platform while the query changes.
*/
export default function useSearch(
  query: string,
  platform: Platform,
  isEnabled: boolean,
): Search {
  const [latest, setOutcome] = useState<Outcome>()
  const outcome = query && latest?.platform === platform ? latest : undefined
  const isPending = query !== '' && outcome?.query !== query

  useEffect(() => {
    if (!isEnabled || !isPending) {
      return
    }

    let isCurrent = true
    const timeout = window.setTimeout(() => {
      void searchDocs(query, platform)
        .catch(() => undefined)
        .then((pages) => {
          if (isCurrent) {
            setOutcome({ query, platform, pages })
          }
        })
    }, 100)

    return () => {
      isCurrent = false
      window.clearTimeout(timeout)
    }
  }, [isEnabled, isPending, platform, query])

  return {
    outcome,
    pending: isPending,
    retry: () => {
      setOutcome(undefined)
    },
  }
}
