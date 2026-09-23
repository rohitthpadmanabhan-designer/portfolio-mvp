export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-09-21"

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production"

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ""

export function isSanityConfigured() {
  return projectId.length > 0
}

export function isSanityWritable() {
  return isSanityConfigured() && Boolean(process.env.SANITY_API_TOKEN)
}
