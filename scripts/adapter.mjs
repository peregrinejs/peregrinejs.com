import { pathToFileURL } from 'node:url'

/**
 * A Next.js adapter that indexes the docs for search after the build.
 *
 * It is not a step after `next build`, because Vercel's own adapter collects
 * the files in `public` during `next build`. Vercel names that adapter in
 * `NEXT_ADAPTER_PATH`, which `adapterPath` in the config overrides, so this one
 * passes everything on to it.
 */
const { NEXT_ADAPTER_PATH } = process.env
const module = NEXT_ADAPTER_PATH
  ? await import(pathToFileURL(NEXT_ADAPTER_PATH).href)
  : {}
/** @type {Partial<import('next').NextAdapter>} */
const platformAdapter = module.default ?? module

/** @type {import('next').NextAdapter} */
const adapter = Object.assign(Object.create(platformAdapter), {
  name: platformAdapter.name ?? 'Docs search',
  async onBuildComplete(context) {
    const { default: indexDocs } = await import('./indexDocs.mjs')

    await indexDocs(context.outputs.prerenders)
    await platformAdapter.onBuildComplete?.(context)
  },
})

export default adapter
