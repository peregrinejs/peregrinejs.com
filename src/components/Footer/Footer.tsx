import type { JSX } from 'react'

import NextLink from 'next/link'

import Content from '@src/components/Content'
import CurrentYear from '@src/components/CurrentYear'
import Link from '@src/components/Link'
import LogoIcon from '@src/components/LogoIcon'

import List from './List'
import ListItem from './ListItem'

const Footer = (): JSX.Element => {
  return (
    <Content>
      <footer className="p-5 sm:grid sm:grid-cols-4">
        <div className="[&_a]:text-gray1">
          <Link href="/">
            <LogoIcon className="size-8" />
          </Link>
          <h6 className="my-2 font-light">
            Peregrine
            <br />
            &copy; <CurrentYear />{' '}
            <NextLink href="https://caracal.tech" target="_blank">
              Caracal LLC
            </NextLink>
          </h6>
        </div>
        <div>
          <h5 className="sm:mt-0">Overview</h5>
          <List>
            <ListItem href="/philosophy">Philosophy</ListItem>
            <ListItem href="/comparison">Comparison</ListItem>
            <ListItem href="/license">License</ListItem>
          </List>
        </div>
        <div>
          <h5 className="sm:mt-0">Docs</h5>
          <List>
            <ListItem href="/docs/ios/introduction">Introduction</ListItem>
            <ListItem href="/docs/ios/architecture">Architecture</ListItem>
            <ListItem href="/docs/ios/tour">Quick Tour</ListItem>
          </List>
        </div>
        <div>
          <h5 className="sm:mt-0">Community</h5>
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
