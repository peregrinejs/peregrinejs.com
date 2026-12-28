import type { JSX } from 'react'

import { useRouter } from 'next/navigation'

import ControlledPlatformSelect from '@src/components/PlatformSelect'
import getDocsHref from '@src/lib/docs/getDocsHref'
import useRoute from '@src/lib/docs/useRoute'
import { getPagePath } from '@src/lib/site'
import useLocale from '@src/lib/useLocale'

export interface PlatformSelectProps {
  label: string
}

const PlatformSelect = ({ label }: PlatformSelectProps): JSX.Element => {
  const router = useRouter()
  const locale = useLocale()
  const { page, platform } = useRoute()

  return (
    <div className="flex items-center gap-1.5">
      <ControlledPlatformSelect
        label={label}
        selectedPlatform={platform}
        onPlatformSelect={(selected) => {
          router.push(getPagePath(getDocsHref(page, selected), locale), {
            scroll: false,
          })
        }}
      />
    </div>
  )
}

export default PlatformSelect
