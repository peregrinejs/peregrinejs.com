import type { JSX } from 'react'

import { useState } from 'react'

import type Platform from '@src/Platform'

import useTranslate from '@src/i18n/useTranslate'
import { MDX, useMDXDirectory } from '@src/lib/mdx'
import Section from '@src/screens/Home/components/Section'

import Header from './Header'

const APISection = (): JSX.Element => {
  const [platform, setPlatform] = useState<Platform>('ios')
  const mdx = useMDXDirectory()
  const t = useTranslate()

  return (
    <Section className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <div>
        <Header platform={platform} onPlatformSelect={setPlatform}>
          {t('Home.APISection.Serialization.title')}
        </Header>
        <MDX {...mdx[`sections/APISection/${platform}/serialization.mdx`]} />
      </div>
      <div>
        <Header platform={platform} onPlatformSelect={setPlatform}>
          {t('Home.APISection.Reactivity.title')}
        </Header>
        <MDX {...mdx[`sections/APISection/${platform}/reactivity.mdx`]} />
      </div>
    </Section>
  )
}

export default APISection
