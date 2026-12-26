import type { JSX } from 'react'

import clsx from 'clsx'
import { useAtom } from 'jotai'
import Link from 'next/link'

import sidebarAtom from '@src/atoms/sidebarAtom'
import IconButton from '@src/components/IconButton'
import Logo from '@src/components/Logo'
import MenuIcon from '@src/icons/MenuIcon'

import Nav from './Nav'

const Sidebar = (): JSX.Element => {
  const [sidebar, setSidebar] = useAtom(sidebarAtom)

  const toggleSidebar = () => {
    setSidebar((prev) => ({ ...prev, open: !prev.open }))
  }

  return (
    <div className="shrink-0 border-b border-gray4 sm:sticky sm:top-0 sm:h-full sm:max-h-screen sm:w-64 sm:overflow-x-hidden sm:overflow-y-auto sm:border-r sm:border-b-0">
      <div className="m-5 flex content-center justify-between select-none">
        <Link href="/">
          <Logo />
        </Link>
        <IconButton className="sm:hidden" onClick={toggleSidebar}>
          <MenuIcon className="size-full" />
        </IconButton>
      </div>
      <div className={clsx(!sidebar.open && 'max-sm:hidden')}>
        <Nav />
      </div>
    </div>
  )
}

export default Sidebar
