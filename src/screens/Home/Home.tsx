import type { JSX } from 'react'

import APISection from './sections/APISection'
import IntroSection from './sections/IntroSection'
import RoadmapSection from './sections/RoadmapSection'

const Home = (): JSX.Element => {
  return (
    <main className="mb-16 grid grid-cols-1 gap-4">
      <IntroSection />
      <APISection />
      <RoadmapSection />
    </main>
  )
}

export default Home
