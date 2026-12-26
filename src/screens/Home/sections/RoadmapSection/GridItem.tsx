import type { JSX } from 'react'
import type React from 'react'

import BookIcon from '@src/icons/BookIcon'
import ColorPaletteIcon from '@src/icons/ColorPaletteIcon'
import FlashIcon from '@src/icons/FlashIcon'
import RadioIcon from '@src/icons/RadioIcon'
import RocketIcon from '@src/icons/RocketIcon'

export interface GridItemProps {
  title: string
  description: React.ReactNode
  icon: keyof typeof icons
}

const icons = {
  'rocket': RocketIcon,
  'book': BookIcon,
  'flash': FlashIcon,
  'radio': RadioIcon,
  'color-palette': ColorPaletteIcon,
}

const GridItem = ({
  title,
  description,
  icon: iconName,
}: GridItemProps): JSX.Element => {
  const Icon = icons[iconName]

  return (
    <div className="flex items-center">
      <Icon className="mx-[1em] size-[26px] md:size-[32px] lg:size-[48px]" />
      <div className="flex-1">
        <h4 className="m-0">{title}</h4>
        <p className="m-0">{description}</p>
      </div>
    </div>
  )
}

export default GridItem
