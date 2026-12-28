'use client'

import type { JSX } from 'react'
import type React from 'react'

import { Fragment, useState } from 'react'

import type Platform from '@src/Platform'

import Section from '@src/screens/Home/components/Section'

import Header from './Header'

export interface SamplesProps {
  platformLabel: string
  samples: ({ title: string } & Record<Platform, React.ReactNode>)[]
}

/**
 * Shows the samples of one platform, with buttons to switch to the other.
 */
const Samples = ({ platformLabel, samples }: SamplesProps): JSX.Element => {
  const [platform, setPlatform] = useState<Platform>('ios')

  return (
    <Section className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      {samples.map(({ title, ...content }) => (
        <div key={title}>
          <Header
            platform={platform}
            platformLabel={platformLabel}
            onPlatformSelect={setPlatform}
          >
            {title}
          </Header>
          <Fragment key={platform}>{content[platform]}</Fragment>
        </div>
      ))}
    </Section>
  )
}

export default Samples
