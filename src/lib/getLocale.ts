import { locale } from 'next/root-params'

import type Locale from '@src/Locale'

/**
 * Returns the locale of the current page, in server components.
 */
const getLocale = async (): Promise<Locale> => (await locale()) as Locale

export default getLocale
