import { useParams } from 'next/navigation'

import type Locale from '@src/Locale'

/**
 * Returns the locale of the current page, in client components.
 */
const useLocale = (): Locale => useParams<{ locale: Locale }>().locale

export default useLocale
