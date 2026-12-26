import type { JSX } from 'react'

import { useAtom } from 'jotai'
import React, { useEffect, useRef } from 'react'

import bpAtom from '@src/atoms/bpAtom'
import docsTitleBoxAtom from '@src/atoms/docsTitleBoxAtom'
import createSlug from '@src/lib/createSlug'
import useFrontmatterContext from '@src/lib/docs/useFrontmatterContext'

import PlatformSelect from './PlatformSelect'

const TitleBox = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null)
  const [bp] = useAtom(bpAtom)
  const [, setState] = useAtom(docsTitleBoxAtom)
  const { title } = useFrontmatterContext()
  const slug = title ? createSlug(title) : undefined
  const href = slug ? `#${slug}` : undefined

  useEffect(() => {
    if (ref.current) {
      const currentHeight = ref.current.offsetHeight

      setState((state) =>
        bp
          ? state.height === currentHeight
            ? state
            : { ...state, height: currentHeight }
          : { ...state, height: 0 },
      )
    }
  }, [bp, title, setState])

  return (
    <div
      ref={ref}
      className="flex items-center justify-between md:sticky md:top-0 md:z-1 md:bg-contentbg/70 md:py-2 md:backdrop-blur-[2.5px] md:backdrop-saturate-250"
      id={slug}
    >
      <a href={href}>
        <h1 className="leading-[1em]">{title}</h1>
      </a>
      <PlatformSelect />
    </div>
  )
}

export default TitleBox
