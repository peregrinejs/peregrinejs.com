import type { JSX } from 'react'

import { Trans, useLingui } from '@lingui/react/macro'

import Link from '@src/components/Link'
import Section from '@src/screens/Home/components/Section'

import GridItem from './GridItem'

const RoadmapSection = (): JSX.Element => {
  const { t } = useLingui()

  return (
    <Section>
      <h2>
        <Trans>Roadmap</Trans>
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3">
        <GridItem
          description={
            <Trans>
              Create a shared repository for native code snippets, called{' '}
              <Link href="/philosophy#recipes-not-plugins">Recipes</Link>.
            </Trans>
          }
          icon="book"
          title={t`Recipe Book`}
        />
        <GridItem
          description={t`Reach version 1.0.0 on Peregrine for Web, iOS, and Android.`}
          icon="rocket"
          title={t`1.0 Release`}
        />
        <GridItem
          description={t`Only use HTTP/MessageChannels for the bridge when necessary.`}
          icon="flash"
          title={t`Performance Enhancements`}
        />
        <GridItem
          description={t`Bring parity with iOS by supporting binary data.`}
          icon="radio"
          title={t`Binary support for Android`}
        />
        <GridItem
          description={t`Celebrate and showcase success stories of Peregrine users.`}
          icon="color-palette"
          title={t`App Portfolio`}
        />
      </div>
    </Section>
  )
}

export default RoadmapSection
