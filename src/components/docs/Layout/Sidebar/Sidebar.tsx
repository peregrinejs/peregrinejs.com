import type { JSX } from 'react'

import Search from '@src/components/docs/Layout/Search'
import Logo from '@src/components/Logo'
import SiteLink from '@src/components/SiteLink'

import Menu from './Menu'
import Nav from './Nav'

const Sidebar = (): JSX.Element => {
  return (
    <header className="shrink-0 border-b border-gray4 sm:sticky sm:top-0 sm:h-full sm:max-h-screen sm:w-64 sm:overflow-x-hidden sm:overflow-y-auto sm:border-r sm:border-b-0">
      <Menu
        logo={
          <SiteLink href="/en">
            <Logo />
          </SiteLink>
        }
        search={<Search />}
      >
        <Nav />
      </Menu>
    </header>
  )
}

export default Sidebar
