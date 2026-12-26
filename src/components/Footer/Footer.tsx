import type { JSX } from 'react'

import NextLink from 'next/link'

import Content from '@src/components/Content'
import CurrentYear from '@src/components/CurrentYear'
import Link from '@src/components/Link'
import LogoIcon from '@src/components/LogoIcon'
import useTranslate from '@src/i18n/useTranslate'

import List from './List'
import ListItem from './ListItem'

const Footer = (): JSX.Element => {
  const t = useTranslate()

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
          <h5 className="sm:mt-0">{t('Footer.Overview.title')}</h5>
          <List>
            <ListItem href="/philosophy">{t('Philosophy.name')}</ListItem>
            <ListItem href="/comparison">{t('Comparison.name')}</ListItem>
            <ListItem href="/license">{t('License.name')}</ListItem>
          </List>
        </div>
        <div>
          <h5 className="sm:mt-0">{t('Documentation.name')}</h5>
          <List>
            <ListItem href="/docs/ios/introduction">
              {t('Documentation.Introduction.name')}
            </ListItem>
            <ListItem href="/docs/ios/architecture">
              {t('Documentation.Architecture.name')}
            </ListItem>
            <ListItem href="/docs/ios/tour">
              {t('Documentation.QuickTour.name')}
            </ListItem>
          </List>
        </div>
        <div>
          <h5 className="sm:mt-0">{t('Footer.Community.title')}</h5>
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
