'use client'

import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useState } from 'react'

import IconButton from '@src/components/IconButton'
import MenuIcon from '@src/icons/MenuIcon'

export interface MenuProps {
  logo: React.ReactNode
  children: React.ReactNode
}

/**
 * Shows the logo and the docs navigation, which phones can hide.
 */
const Menu = ({ logo, children }: MenuProps): JSX.Element => {
  const [open, setOpen] = useState(true)

  const toggleMenu = () => {
    setOpen((prev) => !prev)
  }

  return (
    <>
      <div className="m-5 flex content-center justify-between select-none">
        {logo}
        <IconButton
          aria-controls="docs-nav"
          aria-expanded={open}
          aria-label="Docs menu"
          className="sm:hidden"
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
