'use client'

import type { JSX } from 'react'

import SiteLink from '@src/components/SiteLink'
import createSlug from '@src/lib/createSlug'
import useRoute from '@src/lib/docs/useRoute'

import PlatformSelect from './PlatformSelect'

export interface TitleBoxProps {
  /** The title of every docs page. */
  titles: Record<string, string>
}

/**
 * The title of the current docs page. It is part of the layout, so that the
 * platform buttons keep their focus when they open another page.
 */
const TitleBox = ({ titles }: TitleBoxProps): JSX.Element => {
  const { page } = useRoute()
  const title = titles[page]
  const slug = createSlug(title)

  return (
    <div
      className="flex items-center justify-between sm:sticky sm:top-0 sm:z-1 sm:bg-contentbg/70 sm:py-2 sm:backdrop-blur-xs sm:backdrop-saturate-250"
      id={slug}
    >
      <SiteLink href={`#${slug}`}>
        <h1 className="leading-none">{title}</h1>
      </SiteLink>
      <PlatformSelect />
    </div>
  )
}

export default TitleBox
