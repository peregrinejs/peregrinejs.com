'use client'

import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useState } from 'react'

import IconButton from '@src/components/IconButton'
import MenuIcon from '@src/icons/MenuIcon'

export interface MenuProps {
  label: string
  logo: React.ReactNode
  search: React.ReactNode
  children: React.ReactNode
}

/**
 * Shows the logo, the search and the docs navigation, which phones can hide.
 */
const Menu = ({ label, logo, search, children }: MenuProps): JSX.Element => {
  const [open, setOpen] = useState(true)

  const toggleMenu = () => {
    setOpen((prev) => !prev)
  }

  return (
    <>
      <div className="m-5 flex flex-wrap content-center select-none">
        {logo}
        {search}
        <IconButton
          aria-controls="docs-nav"
          aria-expanded={open}
          aria-label={label}
          className="ml-3 sm:hidden"
          onClick={toggleMenu}
        >
          <MenuIcon className="size-full" />
        </IconButton>
      </div>
      <div className={clsx(!open && 'max-sm:hidden')}>{children}</div>
    </>
  )
}

export default Menu
