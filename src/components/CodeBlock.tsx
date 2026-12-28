import type { JSX } from 'react'
import type React from 'react'

import { useLingui } from '@lingui/react/macro'
import clsx from 'clsx'

import CopyButton from './CopyButton'

export type CodeBlockProps = React.ComponentPropsWithoutRef<'pre'>

/**
 * Renders a `pre`, with a copy button if it is highlighted by Shiki.
 */
const CodeBlock = ({ className, ...props }: CodeBlockProps): JSX.Element => {
  const { t } = useLingui()

  // `tabIndex` lets keyboard users scroll the code sideways.
  if (!className?.split(' ').includes('shiki')) {
    return <pre tabIndex={0} {...props} className={className} />
  }

  return (
    // The wrapper takes over the margins, and keeps the button in place when
    // the code scrolls sideways.
    <div className="group/code relative my-4">
      <pre tabIndex={0} {...props} className={clsx(className, 'my-0')} />
      <CopyButton
        labels={{
          copy: t`Copy code`,
          copied: t`Copied`,
          failed: t`Browser does not support clipboard access`,
        }}
      />
    </div>
  )
}

export default CodeBlock
