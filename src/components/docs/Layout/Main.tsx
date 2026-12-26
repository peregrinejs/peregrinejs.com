import type { JSX } from 'react'
import type React from 'react'

import TitleBox from './TitleBox'

export interface MainProps {
  children: React.ReactNode
}

const Main = ({ children }: MainProps): JSX.Element => {
  return (
    <main className="relative max-w-content-max min-w-0 [&>:nth-child(2)]:mt-0">
      <TitleBox />
      {children}
    </main>
  )
}

export default Main
