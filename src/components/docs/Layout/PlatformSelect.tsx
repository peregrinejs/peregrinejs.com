import type { JSX } from 'react'

import { useRouter } from 'next/navigation'

import ControlledPlatformSelect from '@src/components/PlatformSelect'
import getDocsHref from '@src/lib/docs/getDocsHref'
import useRoute from '@src/lib/docs/useRoute'
import { getPagePath } from '@src/lib/site'

const PlatformSelect = (): JSX.Element => {
  const router = useRouter()
  const { page, platform } = useRoute()

  return (
    <div className="flex items-center gap-1.5">
      <ControlledPlatformSelect
        selectedPlatform={platform}
        onPlatformSelect={(selected) => {
          router.push(getPagePath(getDocsHref(page, selected)), {
            scroll: false,
          })
        }}
      />
    </div>
  )
}

export default PlatformSelect
