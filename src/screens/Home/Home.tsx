import type { JSX } from 'react'

import APISection from './sections/APISection'
import IntroSection from './sections/IntroSection'
// import NewsletterSection from './sections/NewsletterSection'
import RoadmapSection from './sections/RoadmapSection'

const Home = (): JSX.Element => {
  return (
    <main className="mb-16 grid grid-cols-[1fr] gap-[1em]">
      <IntroSection />
      <APISection />
      <RoadmapSection />
      {/* <NewsletterSection /> */}
    </main>
  )
}

export default Home
