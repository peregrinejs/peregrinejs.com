import type { JSX } from 'react'

import { useAtom } from 'jotai'

import platformAtom from '@src/atoms/platformAtom'
import useTranslate from '@src/i18n/useTranslate'
import { MDX, useMDXDirectory } from '@src/lib/mdx'
import Section from '@src/screens/Home/components/Section'

import Header from './Header'

const APISection = (): JSX.Element => {
  const [platform] = useAtom(platformAtom)
  const mdx = useMDXDirectory()
  const t = useTranslate()

  return (
    <Section className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <div>
        <Header>{t('Home.APISection.Serialization.title')}</Header>
        <MDX {...mdx[`sections/APISection/${platform}/serialization.mdx`]} />
      </div>
      <div>
        <Header>{t('Home.APISection.Reactivity.title')}</Header>
        <MDX {...mdx[`sections/APISection/${platform}/reactivity.mdx`]} />
      </div>
    </Section>
  )
}

export default APISection
