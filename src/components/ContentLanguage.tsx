import type { JSX } from 'react'
import type React from 'react'

import type Locale from '@src/Locale'

import getLocale from '@src/lib/getLocale'

export interface ContentLanguageProps {
  /** The language of the content. */
  locale: Locale
  children: React.ReactNode
}

/**
 * Marks the language of content that isn't in the language of the page.
 */
const ContentLanguage = async ({
  locale,
  children,
}: ContentLanguageProps): Promise<JSX.Element> =>
  locale === (await getLocale()) ? (
    <>{children}</>
  ) : (
    <div className="*:first:mt-0" lang={locale}>
      {children}
    </div>
  )

export default ContentLanguage
