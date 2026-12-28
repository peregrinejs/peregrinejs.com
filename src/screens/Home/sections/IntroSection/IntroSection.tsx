import type { JSX } from 'react'

import { Trans } from '@lingui/react/macro'

import Section from '@src/screens/Home/components/Section'

const IntroSection = (): JSX.Element => {
  return (
    <Section className="flex items-end text-gray1 sm:h-screen sm:w-full">
      <div className="sm:mb-16 sm:w-5/6 xl:w-2/3">
        <h1 className="mt-8 mb-0 text-5xl leading-none">
          <Trans>Build truly artisanal hybrid apps</Trans>
        </h1>
        <p className="sm:text-lg">
          <Trans>
            Peregrine was built for{' '}
            <strong>curious, detail-oriented developers</strong> to explore the{' '}
            <strong>full potential of iOS and Android</strong> while providing
            the essentials for <strong>feature-rich web views</strong>.
          </Trans>
        </p>
      </div>
    </Section>
  )
}

export default IntroSection
