export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-12-05'

const envProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const envDataset = process.env.NEXT_PUBLIC_SANITY_DATASET

/**
 * True once NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET are set.
 * Until then the site renders built-in placeholder content and the Studio /
 * contact API report that Sanity isn't connected, instead of failing the build.
 */
export const isSanityConfigured = Boolean(envProjectId && envDataset)

if (!isSanityConfigured && process.env.NODE_ENV !== 'test') {
  console.warn(
    '[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID and/or NEXT_PUBLIC_SANITY_DATASET are not set. ' +
      'Using placeholder content until they are configured.'
  )
}

// Placeholder values keep the Sanity clients constructible; they are never queried
// while isSanityConfigured is false.
export const projectId = envProjectId || 'placeholder'
export const dataset = envDataset || 'production'
