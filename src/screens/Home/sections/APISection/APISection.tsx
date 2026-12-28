import type { JSX } from 'react'

import type Platform from '@src/Platform'

import ContentLanguage from '@src/components/ContentLanguage'
import { loadContent } from '@src/lib/content'
import getLocale from '@src/lib/getLocale'

import Samples from './Samples'

interface SampleProps {
  name: 'reactivity' | 'serialization'
  platform: Platform
}

const Sample = async ({
  name,
  platform,
}: SampleProps): Promise<JSX.Element> => {
  const { default: Content, locale } = await loadContent(
    `home/${platform}/${name}`,
    await getLocale(),
  )

  return (
    <ContentLanguage locale={locale}>
      <Content />
    </ContentLanguage>
  )
}

const APISection = (): JSX.Element => (
  <Samples
    samples={[
      {
        title: 'Type-safe serialization',
        ios: <Sample name="serialization" platform="ios" />,
        android: <Sample name="serialization" platform="android" />,
      },
      {
        title: 'Asynchronous reactivity',
        ios: <Sample name="reactivity" platform="ios" />,
        android: <Sample name="reactivity" platform="android" />,
      },
    ]}
  />
)

export default APISection
