import type { JSX } from 'react'

import clsx from 'clsx'

import Logo from '@src/components/Logo'
import Nav from '@src/components/Nav'
import SiteLink from '@src/components/SiteLink'

export interface HeaderProps {
  home?: boolean
}

const Header = ({ home = false }: HeaderProps): JSX.Element => {
  return (
    <header
      className={clsx(
        'flex flex-col content-center justify-between gap-5 p-5 sm:flex-row xl:mx-auto xl:max-w-[90vw] xl:px-0',
        home && '**:text-gray1',
      )}
    >
      <SiteLink href="/en">
        <Logo />
      </SiteLink>
      <Nav />
    </header>
  )
}

export default Header
