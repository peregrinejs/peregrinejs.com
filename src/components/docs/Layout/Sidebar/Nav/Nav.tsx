import type { JSX } from 'react'

import Category from './Category'
import Item from './Item'

const Nav = (): JSX.Element => {
  return (
    <nav aria-label="Docs" className="mb-5 flex flex-col gap-4" id="docs-nav">
      <Category heading="Overview">
        <Item href="introduction">Introduction</Item>
        <Item href="architecture">Architecture 🚧</Item>
      </Category>
      <Category heading="Getting Started">
        <Item href="requirements">Project Requirements</Item>
        <Item href="tour">Quick Tour</Item>
        <Item href="install">Install 🚧</Item>
      </Category>
      <Category heading="Reference">
        <Item href="reference/web-frames">Web Frames 🚧</Item>
        <Item href="reference/functions">Functions</Item>
        <Item href="reference/observables">Observables</Item>
        <Item href="reference/path-handlers">Path Handlers</Item>
        <Item href="reference/web-client">Web Client</Item>
      </Category>
      <Category heading="Community">
        <Item href="https://github.com/peregrinejs">GitHub</Item>
        <Item href="https://discord.gg/qHpG99q9Mp">Discord</Item>
        <Item href="https://fosstodon.org/@peregrine">Mastodon</Item>
      </Category>
    </nav>
  )
}

export default Nav
