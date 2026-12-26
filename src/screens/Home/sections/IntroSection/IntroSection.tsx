import type { JSX } from 'react'

import useTranslate from '@src/i18n/useTranslate'
import Section from '@src/screens/Home/components/Section'

const IntroSection = (): JSX.Element => {
  const t = useTranslate()

  return (
    <Section className="flex items-end text-gray1 sm:h-screen sm:w-full">
      <div className="sm:mb-16 sm:w-5/6 xl:w-2/3">
        <h2 className="mt-8 mb-0 text-5xl leading-none">{t('Home.tagline')}</h2>
        <p className="sm:text-lg">{t('Home.summary')}</p>
      </div>
    </Section>
  )
}

export default IntroSection
