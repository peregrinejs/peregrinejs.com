import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

export interface SectionProps {
  className?: string
  children: React.ReactNode
}

const Section = ({ className, children }: SectionProps): JSX.Element => (
  <section className={clsx('px-header lg:mx-auto lg:max-w-[90vw]', className)}>
    {children}
  </section>
)

export default Section
