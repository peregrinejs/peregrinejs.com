import type { JSX } from 'react'

import useTranslate from '@src/i18n/useTranslate'

import Item from './Item'

const Nav = (): JSX.Element => {
  const t = useTranslate()

  return (
    <nav className="flex flex-col flex-wrap gap-3 select-none sm:flex-row sm:items-center sm:gap-6">
      <Item href="/philosophy">{t('Philosophy.name')}</Item>
      <Item href="/comparison">{t('Comparison.name')}</Item>
      <Item href="/docs/ios/introduction">{t('Documentation.name')}</Item>
      <Item href="https://github.com/peregrinejs">GitHub</Item>
    </nav>
  )
}

export default Nav
