'use client'

import type { JSX } from 'react'

import type Locale from '@src/Locale'

import SiteLink from '@src/components/SiteLink'
import createSlug from '@src/lib/createSlug'
import useRoute from '@src/lib/docs/useRoute'
import useLocale from '@src/lib/useLocale'

import PlatformSelect from './PlatformSelect'

export interface TitleBoxProps {
  platformLabel: string
  /** The title of every docs page, and the language it is in. */
  titles: Record<string, { title: string; locale: Locale }>
}

/**
 * The title of the current docs page. It is part of the layout, so that the
 * platform buttons keep their focus when they open another page.
 */
const TitleBox = ({ platformLabel, titles }: TitleBoxProps): JSX.Element => {
  const { page } = useRoute()
  const pageLocale = useLocale()
  const { title, locale } = titles[page]
  const slug = createSlug(title)

  return (
    <div
      className="flex items-center justify-between sm:sticky sm:top-0 sm:z-1 sm:bg-contentbg/70 sm:py-2 sm:backdrop-blur-xs sm:backdrop-saturate-250"
      id={slug}
    >
      <SiteLink href={`#${slug}`}>
        <h1
          className="leading-none"
          lang={locale === pageLocale ? undefined : locale}
        >
          {title}
        </h1>
      </SiteLink>
      <PlatformSelect label={platformLabel} />
    </div>
  )
}

export default TitleBox
