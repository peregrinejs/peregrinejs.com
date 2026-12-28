import type { JSX } from 'react'

import { Trans, useLingui } from '@lingui/react/macro'

import Category from './Category'
import Item from './Item'
import OutboundItem from './OutboundItem'

const Nav = (): JSX.Element => {
  const { t } = useLingui()

  return (
    <nav
      aria-label={t`Docs`}
      className="mb-5 flex flex-col gap-4"
      id="docs-nav"
    >
      <Category heading={t`Overview`}>
        <Item href="introduction">
          <Trans>Introduction</Trans>
        </Item>
        <Item href="architecture">
          <Trans>Architecture 🚧</Trans>
        </Item>
      </Category>
      <Category heading={t`Getting Started`}>
        <Item href="requirements">
          <Trans>Project Requirements</Trans>
        </Item>
        <Item href="tour">
          <Trans>Quick Tour</Trans>
        </Item>
        <Item href="install">
          <Trans>Install 🚧</Trans>
        </Item>
      </Category>
      <Category heading={t`Reference`}>
        <Item href="reference/web-frames">
          <Trans>Web Frames 🚧</Trans>
        </Item>
        <Item href="reference/functions">
          <Trans>Functions</Trans>
        </Item>
        <Item href="reference/observables">
          <Trans>Observables</Trans>
        </Item>
        <Item href="reference/path-handlers">
          <Trans>Path Handlers</Trans>
        </Item>
        <Item href="reference/web-client">
          <Trans>Web Client</Trans>
        </Item>
      </Category>
      <Category heading={t`Community`}>
        <OutboundItem href="https://github.com/peregrinejs">
          GitHub
        </OutboundItem>
        <OutboundItem href="https://discord.gg/qHpG99q9Mp">
          Discord
        </OutboundItem>
        <OutboundItem href="https://fosstodon.org/@peregrine">
          Mastodon
        </OutboundItem>
      </Category>
    </nav>
  )
}

export default Nav
