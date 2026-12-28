import type { JSX } from 'react'

import LinguiProvider from '@src/components/LinguiProvider'
import getLocale from '@src/lib/getLocale'
import { loadMessages } from '@src/lib/initLingui'

import Search from './Search'

/**
 * The search, with the catalog that `lingui.config.ts` has for it.
 */
const TranslatedSearch = async (): Promise<JSX.Element> => {
  const locale = await getLocale()

  return (
    <LinguiProvider
      locale={locale}
      messages={await loadMessages(locale, 'search')}
    >
      <Search />
    </LinguiProvider>
  )
}

export default TranslatedSearch
