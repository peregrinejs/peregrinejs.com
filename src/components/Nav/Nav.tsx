import type { JSX } from 'react'

import Item from './Item'

const Nav = (): JSX.Element => {
  return (
    <nav
      aria-label="Main"
      className="flex flex-col flex-wrap gap-3 select-none sm:flex-row sm:items-center sm:gap-6"
    >
      <Item href="/philosophy">Philosophy</Item>
      <Item href="/comparison">Comparison</Item>
      <Item href="/docs/ios/introduction">Docs</Item>
      <Item href="https://github.com/peregrinejs">GitHub</Item>
    </nav>
  )
}

export default Nav
