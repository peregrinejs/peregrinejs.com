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
    const element = ref.current

    if (!element) {
      return
    }

    // Observed rather than measured once, because Safari can run this before the
    // stylesheet applies.
    const observer = new ResizeObserver(() => {
      setState({ height: bp ? element.offsetHeight : 0 })
    })

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [bp, setState])

  return (
    <div
      ref={ref}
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
