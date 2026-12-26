import type { JSX } from 'react'
import type React from 'react'

export interface ContentProps {
  children: React.ReactNode
}

const Content = ({ children }: ContentProps): JSX.Element => (
  <div className="px-5 pb-5 sm:mx-auto sm:max-w-[1140px] sm:px-7 sm:pb-7 xl:px-12 xl:pb-12">
    {children}
  </div>
)

export default Content
