import { afterEach, describe, expect, it, vi } from 'vitest'

const getLocales = async (environment: string): Promise<readonly string[]> => {
  vi.stubEnv('NODE_ENV', environment)
  vi.resetModules()

  const { LOCALES } = await import('./Locale')

  return LOCALES
}

describe('LOCALES', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('should only have the pseudo-locale in development and tests', async () => {
    expect(await getLocales('development')).toContain('en-XA')
    expect(await getLocales('test')).toContain('en-XA')
    expect(await getLocales('production')).not.toContain('en-XA')
  })
})
