declare module '*.po' {
  import type { Messages } from '@lingui/core'

  // eslint-disable-next-line import/prefer-default-export
  export const messages: Messages
}
