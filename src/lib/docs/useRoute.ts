import { useParams } from 'next/navigation'

import type Platform from '@src/Platform'

export interface Route {
  page: string
  platform: Platform
}

/**
 * Returns the platform and page of the current docs page.
 */
export default function useRoute(): Route {
  const { page, platform } = useParams<{ page: string[]; platform: Platform }>()

  return { page: page.join('/'), platform }
}
