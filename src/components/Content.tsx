import type { JSX } from 'react'
import type React from 'react'

export interface ContentProps {
  children: React.ReactNode
}

const Content = ({ children }: ContentProps): JSX.Element => (
  <div className="px-content pb-content md:mx-auto md:max-w-content-max md:px-content-md md:pb-content-md lg:px-content-lg lg:pb-content-lg">
    {children}
  </div>
)

export default Content
