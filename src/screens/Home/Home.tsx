import type { JSX } from 'react'

import { MAIN_ID } from '@src/components/SkipLink'

import APISection from './sections/APISection'
import IntroSection from './sections/IntroSection'
import RoadmapSection from './sections/RoadmapSection'

const Home = (): JSX.Element => {
  return (
    <main
      className="mb-16 grid grid-cols-1 gap-4 outline-none"
      id={MAIN_ID}
      tabIndex={-1}
    >
      <IntroSection />
      <APISection />
      <RoadmapSection />
    </main>
  )
}

export default Home
