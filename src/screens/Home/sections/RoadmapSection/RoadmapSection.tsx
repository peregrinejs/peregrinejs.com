import type { JSX } from 'react'

import Box from '@src/components/Box'
import useTranslate from '@src/i18n/useTranslate'
import Section from '@src/screens/Home/components/Section'
import { styled } from '@src/stitches.config'

import GridItem from './GridItem'

const RoadmapSection = (): JSX.Element => {
  const t = useTranslate()

  return (
    <Section>
      <h2>{t('Home.RoadmapSection.title')}</h2>
      <Grid>
        <GridItem
          description={t('Home.RoadmapSection.RecipeBook.description')}
          icon="book"
          title={t('Home.RoadmapSection.RecipeBook.title')}
        />
        <GridItem
          description={t('Home.RoadmapSection.StableRelease.description')}
          icon="rocket"
          title={t('Home.RoadmapSection.StableRelease.title')}
        />
        <GridItem
          description={t(
            'Home.RoadmapSection.PerformanceEnhancements.description',
          )}
          icon="flash"
          title={t('Home.RoadmapSection.PerformanceEnhancements.title')}
        />
        <GridItem
          description={t(
            'Home.RoadmapSection.AndroidBinarySupport.description',
          )}
          icon="radio"
          title={t('Home.RoadmapSection.AndroidBinarySupport.title')}
        />
        <GridItem
          description={t('Home.RoadmapSection.AppPortfolio.description')}
          icon="color-palette"
          title={t('Home.RoadmapSection.AppPortfolio.title')}
        />
      </Grid>
    </Section>
  )
}

const Grid = styled(Box, {
  '$$columns': 1,

  'display': 'grid',
  'gap': '1em',
  'gridTemplateColumns': 'repeat($$columns, 1fr)',

  '@md': {
    $$columns: 2,
    gap: '2em',
  },

  '@lg': {
    $$columns: 3,
  },
})

export default RoadmapSection
