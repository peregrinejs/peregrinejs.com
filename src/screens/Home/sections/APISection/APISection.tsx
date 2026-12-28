import type { JSX } from 'react'

import AndroidReactivity from './android/reactivity.mdx'
import AndroidSerialization from './android/serialization.mdx'
import IosReactivity from './ios/reactivity.mdx'
import IosSerialization from './ios/serialization.mdx'
import Samples from './Samples'

const APISection = (): JSX.Element => (
  <Samples
    samples={[
      {
        title: 'Type-safe serialization',
        ios: <IosSerialization />,
        android: <AndroidSerialization />,
      },
      {
        title: 'Asynchronous reactivity',
        ios: <IosReactivity />,
        android: <AndroidReactivity />,
      },
    ]}
  />
)

export default APISection
