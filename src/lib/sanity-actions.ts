"use server"

import { getWriteClient } from "@/sanity/write-client"
import { isSanityConfigured } from "@/sanity/env"
import { slugify } from "@/lib/html"
import { isAdminAuthenticated } from "@/lib/auth"

export type WorkCollection = "featured" | "others" | "internetThings"
export type WorkPageLayout = "none" | "template" | "custom"

export interface WorkFormData {
  title: string
  description: string
  collection: WorkCollection
  featured?: boolean
  order?: number
  published?: boolean
  coverUrl?: string
  coverAlt?: string
  iconUrl?: string
  href?: string
  external?: boolean
  pageLayout: WorkPageLayout
  bodyHtml?: string
}

async function requireAuth() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized")
  }
}

async function requireSanity() {
  if (!isSanityConfigured()) {
    throw new Error("Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local")
  }
}

export async function createWorkProject(data: WorkFormData): Promise<{ success: boolean; id?: string; error?: string }> {
  await requireAuth()
  await requireSanity()

  const client = getWriteClient()
  if (!client) {
    return { success: false, error: "Sanity write client not available. Set SANITY_API_TOKEN in .env.local" }
  }

  try {
    const slug = slugify(data.title)
    const doc: Record<string, unknown> = {
      _type: "workProject",
      title: data.title,
      slug: { current: slug },
      description: data.description,
      collection: data.collection,
      featured: data.featured ?? false,
      order: data.order ?? 0,
      published: data.published ?? true,
      pageLayout: data.pageLayout,
    }

    if (data.coverUrl) {
      doc.cover = { _type: "image", asset: { _ref: data.coverUrl } }
    }
    if (data.coverAlt) doc.coverAlt = data.coverAlt
    if (data.iconUrl) {
      doc.icon = { _type: "image", asset: { _ref: data.iconUrl } }
    }
    if (data.href) doc.href = data.href
    if (data.external) doc.external = data.external
    if (data.bodyHtml) doc.bodyHtml = data.bodyHtml

    const result = await client.create(doc as unknown as { _type: string; [key: string]: unknown })
    return { success: true, id: result._id }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Failed to create work project" }
  }
}

export async function updateWorkProject(
  id: string,
  data: Partial<WorkFormData>
): Promise<{ success: boolean; id?: string; error?: string }> {
  await requireAuth()
  await requireSanity()

  const client = getWriteClient()
  if (!client) {
    return { success: false, error: "Sanity write client not available. Set SANITY_API_TOKEN in .env.local" }
  }

  try {
    const patch: Record<string, unknown> = {}
    if (data.title !== undefined) patch.title = data.title
    if (data.description !== undefined) patch.description = data.description
    if (data.collection !== undefined) patch.collection = data.collection
    if (data.featured !== undefined) patch.featured = data.featured
    if (data.order !== undefined) patch.order = data.order
    if (data.published !== undefined) patch.published = data.published
    if (data.pageLayout !== undefined) patch.pageLayout = data.pageLayout
    if (data.coverAlt !== undefined) patch.coverAlt = data.coverAlt
    if (data.href !== undefined) patch.href = data.href
    if (data.external !== undefined) patch.external = data.external
    if (data.bodyHtml !== undefined) patch.bodyHtml = data.bodyHtml

    if (data.title !== undefined && data.title) {
      patch.slug = { current: slugify(data.title) }
    }

    await client.patch(id).set(patch).commit()
    return { success: true, id }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Failed to update work project" }
  }
}

export async function updateWorkProjectForm(
  data: WorkFormData & { id?: string }
): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!data.id) {
    return { success: false, error: "Missing work project id" }
  }
  const { id, ...rest } = data
  return updateWorkProject(id, rest)
}

export async function deleteWorkProject(id: string): Promise<{ success: boolean; error?: string }> {
  await requireAuth()
  await requireSanity()

  const client = getWriteClient()
  if (!client) {
    return { success: false, error: "Sanity write client not available. Set SANITY_API_TOKEN in .env.local" }
  }

  try {
    await client.delete(id)
    return { success: true }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Failed to delete work project" }
  }
}
