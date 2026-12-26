import type { JSX } from 'react'

import clsx from 'clsx'
import Link from 'next/link'

import Logo from '@src/components/Logo'
import Nav from '@src/components/Nav'

export interface HeaderProps {
  home?: boolean
}

const Header = ({ home = false }: HeaderProps): JSX.Element => {
  return (
    <header
      className={clsx(
        'flex flex-col content-center justify-between gap-header p-header md:flex-row lg:mx-auto lg:max-w-[90vw] lg:px-0',
        home && '**:text-gray1',
      )}
    >
      <Link href="/">
        <Logo />
      </Link>
      <Nav />
    </header>
  )
}

export default Header
