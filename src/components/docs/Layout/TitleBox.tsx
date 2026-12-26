import type { JSX } from 'react'

import createSlug from '@src/lib/createSlug'
import useFrontmatterContext from '@src/lib/docs/useFrontmatterContext'

import PlatformSelect from './PlatformSelect'

const TitleBox = (): JSX.Element => {
  const { title } = useFrontmatterContext()
  const slug = title ? createSlug(title) : undefined
  const href = slug ? `#${slug}` : undefined

  return (
    <div
      className="flex items-center justify-between sm:sticky sm:top-0 sm:z-1 sm:bg-contentbg/70 sm:py-2 sm:backdrop-blur-xs sm:backdrop-saturate-250"
      id={slug}
    >
      <a href={href}>
        <h1 className="leading-none">{title}</h1>
      </a>
      <PlatformSelect />
    </div>
  )
}

export default TitleBox
