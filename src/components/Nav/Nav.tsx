import type { JSX } from 'react'

import { Trans, useLingui } from '@lingui/react/macro'

import Item from './Item'

const Nav = (): JSX.Element => {
  const { t } = useLingui()

  return (
    <nav
      aria-label={t`Main`}
      className="flex flex-col flex-wrap gap-3 select-none sm:flex-row sm:items-center sm:gap-6"
    >
      <Item href="/philosophy">
        <Trans>Philosophy</Trans>
      </Item>
      <Item href="/comparison">
        <Trans>Comparison</Trans>
      </Item>
      <Item href="/docs/ios/introduction">
        <Trans>Docs</Trans>
      </Item>
      <Item href="https://github.com/peregrinejs">GitHub</Item>
    </nav>
  )
}

export default Nav
