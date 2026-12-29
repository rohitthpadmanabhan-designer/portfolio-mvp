import { featuredProjects, sideProjects } from "@/data/work"
import { isSanityConfigured } from "@/sanity/env"
import { sanityClient } from "@/sanity/client"
import { workBySlugQuery, workIndexQuery, workSlugsQuery } from "@/sanity/queries"

export type WorkCollection = "featured" | "others" | "internetThings"
export type WorkPageLayout = "none" | "template" | "custom"

export type WorkItem = {
  slug: string
  title: string
  description: string
  collection: WorkCollection
  cover?: string
  coverAlt?: string
  icon?: string
  href: string
  external: boolean
  pageLayout: WorkPageLayout
}

export type WorkCaseStudy = WorkItem & {
  body?: unknown[]
  bodyHtml?: string
}

type SanityWork = {
  slug?: string
  title?: string
  description?: string
  collection?: WorkCollection
  cover?: string | null
  coverAlt?: string | null
  icon?: string | null
  href?: string | null
  external?: boolean | null
  pageLayout?: WorkPageLayout | null
  body?: unknown[]
  bodyHtml?: string | null
}

function resolveHref(item: { slug: string; href?: string | null; pageLayout?: WorkPageLayout | null }) {
  if (item.href) return item.href
  if (item.pageLayout === "none") return `#${item.slug}`
  return `/work/${item.slug}`
}

function isExternalHref(href: string, external?: boolean | null) {
  if (typeof external === "boolean") return external
  return /^https?:\/\//.test(href)
}

function normalizeWork(item: SanityWork): WorkItem | null {
  if (!item.slug || !item.title || !item.description || !item.collection) return null
  const href = resolveHref({ slug: item.slug, href: item.href, pageLayout: item.pageLayout })
  return {
    slug: item.slug,
    title: item.title,
    description: item.description,
    collection: item.collection,
    cover: item.cover ?? undefined,
    coverAlt: item.coverAlt ?? undefined,
    icon: item.icon ?? undefined,
    href,
    external: isExternalHref(href, item.external),
    pageLayout: item.pageLayout ?? "none",
  }
}

const fallbackWork: WorkItem[] = [
  ...featuredProjects.map((project) => ({
    slug: project.slug,
    title: project.title,
    description: project.description,
    collection: "featured" as const,
    cover: project.image,
    coverAlt: project.imageAlt,
    href: project.href,
    external: false,
    pageLayout: (project.slug === "governance-agent" || project.slug === "aus" ? "custom" : "none") as WorkPageLayout,
  })),
  ...sideProjects.map((project) => ({
    slug: project.slug,
    title: project.name,
    description: project.description,
    collection: "internetThings" as const,
    icon: project.icon,
    href: project.href,
    external: project.external,
    pageLayout: (project.slug === "horizon" ? "custom" : "none") as WorkPageLayout,
  })),
]

export async function getWorkItems(): Promise<WorkItem[]> {
  if (!isSanityConfigured()) return fallbackWork
  try {
    const rows = await sanityClient.fetch<SanityWork[]>(workIndexQuery)
    const items = rows.map(normalizeWork).filter((item): item is WorkItem => item !== null)
    if (items.length === 0) return fallbackWork
    const horizon = fallbackWork.find((item) => item.slug === "horizon")
    return items.some((item) => item.slug === "horizon") || !horizon
      ? items
      : [horizon, ...items]
  } catch {
    return fallbackWork
  }
}

export function partitionWork(items: WorkItem[]) {
  return {
    featured: items.filter((item) => item.collection === "featured"),
    others: items.filter((item) => item.collection === "others"),
    internetThings: items.filter((item) => item.collection === "internetThings"),
  }
}

export async function getWorkSlugs() {
  if (!isSanityConfigured()) return []
  try {
    return await sanityClient.fetch<string[]>(workSlugsQuery)
  } catch {
    return []
  }
}

export async function getWorkBySlug(slug: string): Promise<WorkCaseStudy | null> {
  if (!isSanityConfigured()) return null
  try {
    const item = await sanityClient.fetch<SanityWork | null>(workBySlugQuery, { slug })
    if (!item || (item.pageLayout !== "template" && !item.bodyHtml)) return null
    const normalized = normalizeWork(item)
    if (!normalized) return null
    return { ...normalized, body: item.body, bodyHtml: item.bodyHtml ?? undefined }
  } catch {
    return null
  }
}
