import type { JSX } from 'react'

import useTranslate from '@src/i18n/useTranslate'
import Section from '@src/screens/Home/components/Section'

const IntroSection = (): JSX.Element => {
  const t = useTranslate()

  return (
    <Section className="flex items-end text-gray1 md:h-screen md:w-full">
      <div className="md:mb-16 md:w-[85%] lg:w-[65%]">
        <h2 className="mt-8 mb-0 text-[3rem] leading-[1em]">
          {t('Home.tagline')}
        </h2>
        <p className="md:text-lg">{t('Home.summary')}</p>
      </div>
    </Section>
  )
}

export default IntroSection
