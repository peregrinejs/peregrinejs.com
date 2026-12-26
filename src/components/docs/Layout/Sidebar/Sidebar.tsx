import type { JSX } from 'react'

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
    <div className="shrink-0 border-b border-gray4 md:sticky md:top-0 md:h-full md:max-h-screen md:w-[256px] md:overflow-x-hidden md:overflow-y-auto md:border-r md:border-b-0 lg:w-[332px]">
      <div className="m-header flex content-center justify-between select-none">
        <Link href="/">
          <Logo />
        </Link>
        <IconButton
          className="md:hidden"
          icon={MenuIcon}
          onClick={toggleSidebar}
        />
      </div>
      {sidebar.open ? <Nav /> : null}
    </div>
  )
}

export default Sidebar
