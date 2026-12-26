import type { JSX } from 'react'

import Link from '@src/components/Link'
import Section from '@src/screens/Home/components/Section'

import GridItem from './GridItem'

const RoadmapSection = (): JSX.Element => {
  return (
    <Section>
      <h2>Roadmap</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3">
        <GridItem
          description={
            <>
              Create a shared repository for native code snippets, called{' '}
              <Link href="/philosophy#recipes-not-plugins">Recipes</Link>.
            </>
          }
          icon="book"
          title="Recipe Book"
        />
        <GridItem
          description="Reach version 1.0.0 on Peregrine for Web, iOS, and Android."
          icon="rocket"
          title="1.0 Release"
        />
        <GridItem
          description="Only use HTTP/MessageChannels for the bridge when necessary."
          icon="flash"
          title="Performance Enhancements"
        />
        <GridItem
          description="Bring parity with iOS by supporting binary data."
          icon="radio"
          title="Binary support for Android"
        />
        <GridItem
          description="Celebrate and showcase success stories of Peregrine users."
          icon="color-palette"
          title="App Portfolio"
        />
      </div>
    </Section>
  )
}

export default RoadmapSection
