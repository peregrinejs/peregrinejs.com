import type { JSX } from 'react'

import { useRouter } from 'next/router'

import ControlledPlatformSelect from '@src/components/PlatformSelect'
import useLink from '@src/lib/docs/useLink'
import useRoute from '@src/lib/docs/useRoute'

const PlatformSelect = (): JSX.Element => {
  const router = useRouter()
  const { page, platform } = useRoute() ?? { page: '/', platform: 'ios' }
  const { href: androidHref } = useLink(page, { platform: 'android' })
  const { href: iosHref } = useLink(page, { platform: 'ios' })

  return (
    <div className="flex items-center gap-1.5">
      <ControlledPlatformSelect
        selectedPlatform={platform}
        onPlatformSelect={(selected) => {
          void router.push(
            selected === 'ios' ? iosHref : androidHref,
            undefined,
            { scroll: false },
          )
        }}
      />
    </div>
  )
}

export default PlatformSelect
