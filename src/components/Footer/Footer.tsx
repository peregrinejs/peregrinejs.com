import type { JSX } from 'react'

import { Trans, useLingui } from '@lingui/react/macro'
import NextLink from 'next/link'

import Content from '@src/components/Content'
import CurrentYear from '@src/components/CurrentYear'
import Link from '@src/components/Link'
import LogoIcon from '@src/components/LogoIcon'

import List from './List'
import ListItem from './ListItem'

const Footer = (): JSX.Element => {
  const { t } = useLingui()

  return (
    <Content>
      <footer className="p-5 sm:grid sm:grid-cols-4">
        <div className="[&_a]:text-gray1">
          <Link href="/">
            <LogoIcon alt={t`Peregrine home`} className="size-8" />
          </Link>
          <p className="my-2 text-sm leading-normal font-light text-gray1">
            Peregrine
            <br />
            &copy; <CurrentYear />{' '}
            <NextLink href="https://caracal.tech" target="_blank">
              Caracal LLC
            </NextLink>
          </p>
        </div>
        <div>
          <h2 className="text-base sm:mt-0">
            <Trans>Overview</Trans>
          </h2>
          <List>
            <ListItem href="/philosophy">
              <Trans>Philosophy</Trans>
            </ListItem>
            <ListItem href="/comparison">
              <Trans>Comparison</Trans>
            </ListItem>
            <ListItem href="/license">
              <Trans>License</Trans>
            </ListItem>
          </List>
        </div>
        <div>
          <h2 className="text-base sm:mt-0">
            <Trans>Docs</Trans>
          </h2>
          <List>
            <ListItem href="/docs/ios/introduction">
              <Trans>Introduction</Trans>
            </ListItem>
            <ListItem href="/docs/ios/architecture">
              <Trans>Architecture</Trans>
            </ListItem>
            <ListItem href="/docs/ios/tour">
              <Trans>Quick Tour</Trans>
            </ListItem>
          </List>
        </div>
        <div>
          <h2 className="text-base sm:mt-0">
            <Trans>Community</Trans>
          </h2>
          <List>
            <ListItem href="https://github.com/peregrinejs">GitHub</ListItem>
            <ListItem href="https://discord.gg/qHpG99q9Mp">Discord</ListItem>
            <ListItem href="https://fosstodon.org/@peregrine">
              Mastodon
            </ListItem>
          </List>
        </div>
      </footer>
    </Content>
  )
}

export default Footer
