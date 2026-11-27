"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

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

interface WorkFormProps {
  id?: string
  initialData: Partial<WorkFormData>
  onSubmit: (data: WorkFormData & { id?: string }) => Promise<{ success: boolean; id?: string; error?: string }>
  submitting?: boolean
  buttonLabel?: string
  successPath?: string
}

export function WorkForm({
  id,
  initialData,
  onSubmit,
  submitting = false,
  buttonLabel = "Save",
  successPath,
}: WorkFormProps) {
  const router = useRouter()
  const [formData, setFormData] = useState<WorkFormData>({
    title: initialData.title ?? "",
    description: initialData.description ?? "",
    collection: (initialData.collection as WorkFormData["collection"]) ?? "others",
    featured: initialData.featured ?? false,
    order: initialData.order ?? 0,
    published: initialData.published ?? true,
    coverUrl: initialData.coverUrl ?? "",
    coverAlt: initialData.coverAlt ?? "",
    iconUrl: initialData.iconUrl ?? "",
    href: initialData.href ?? "",
    external: initialData.external ?? false,
    pageLayout: (initialData.pageLayout as WorkFormData["pageLayout"]) ?? "template",
    bodyHtml: initialData.bodyHtml ?? "",
  })

  const [submitError, setSubmitError] = useState("")

  const isInternetThings = formData.collection === "internetThings"

  const handleChange = (
    field: keyof WorkFormData,
    value: string | boolean | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setSubmitError("")
  }

  const handleCollectionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value as WorkFormData["collection"]
    setFormData((prev) => ({ ...prev, collection: value }))
    setSubmitError("")
  }

  const handlePageLayoutChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value as WorkFormData["pageLayout"]
    setFormData((prev) => ({ ...prev, pageLayout: value }))
    setSubmitError("")
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitError("")

    try {
      const result = await onSubmit(id ? { ...formData, id } : formData)
      if (result.success && result.id && successPath) {
        router.push(successPath.replace(":id", result.id))
      } else {
        setSubmitError(result.error ?? "Failed to save")
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to save")
    }
  }

  const suggestedSlug = formData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

  return (
    <form onSubmit={handleSubmit} className="work-form">
      {submitError && (
        <div className="form-error" role="alert">
          {submitError}
        </div>
      )}

      <Field>
        <FieldLabel htmlFor="work-title">Title *</FieldLabel>
        <Input
          id="work-title"
          required
          value={formData.title}
          onChange={(event) =>
            handleChange("title", event.target.value)
          }
          disabled={submitting}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="work-description">Short Description *</FieldLabel>
        <textarea
          id="work-description"
          rows={3}
          required
          value={formData.description}
          onChange={(event) =>
            handleChange("description", event.target.value)
          }
          disabled={submitting}
          className="h-auto w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="work-collection">Collection</FieldLabel>
        <div className="collection-radio-group" role="radiogroup">
          {[
            { value: "featured", label: "Featured" },
            { value: "others", label: "Others" },
            { value: "internetThings", label: "Internet things" },
          ].map((item) => (
            <label key={item.value} className="collection-radio">
              <input
                type="radio"
                name="collection"
                value={item.value}
                checked={formData.collection === item.value}
                onChange={handleCollectionChange}
                disabled={submitting}
              />
              {item.label}
            </label>
          ))}
        </div>
      </Field>

      {formData.collection === "featured" && (
        <>
          <Field>
            <FieldLabel htmlFor="work-featured">Featured</FieldLabel>
            <input
              id="work-featured"
              type="checkbox"
              checked={formData.featured}
              onChange={(event) =>
                handleChange("featured", event.target.checked)
              }
              disabled={submitting}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="work-order">Order</FieldLabel>
            <Input
              id="work-order"
              type="number"
              value={String(formData.order ?? 0)}
              onChange={(event) =>
                handleChange("order", Number(event.target.value) || 0)
              }
              disabled={submitting}
            />
          </Field>
        </>
      )}

      <Field>
        <FieldLabel htmlFor="work-published">Published</FieldLabel>
        <input
          id="work-published"
          type="checkbox"
          checked={formData.published}
          onChange={(event) =>
            handleChange("published", event.target.checked)
          }
          disabled={submitting}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="work-page-layout">Case Study Page</FieldLabel>
        <div className="pagelayout-radio-group" role="radiogroup">
          {[
            { value: "none", label: "None (link only)" },
            { value: "template", label: "Shared template" },
            { value: "custom", label: "Custom page in code" },
          ].map((item) => (
            <label key={item.value} className="pagelayout-radio">
              <input
                type="radio"
                name="pageLayout"
                value={item.value}
                checked={formData.pageLayout === item.value}
                onChange={handlePageLayoutChange}
                disabled={submitting}
              />
              {item.label}
            </label>
          ))}
        </div>
      </Field>

      {formData.pageLayout !== "none" && (
        <>
          <Separator />

          <Field>
            <FieldLabel htmlFor="work-cover-url">Cover Image URL</FieldLabel>
            <Input
              id="work-cover-url"
              type="url"
              value={formData.coverUrl ?? ""}
              onChange={(event) =>
                handleChange("coverUrl", event.target.value)
              }
              disabled={submitting}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="work-cover-alt">Cover Alt Text</FieldLabel>
            <Input
              id="work-cover-alt"
              value={formData.coverAlt ?? ""}
              onChange={(event) =>
                handleChange("coverAlt", event.target.value)
              }
              disabled={submitting}
            />
          </Field>
        </>
      )}

      {isInternetThings && (
        <>
          <Separator />

          <Field>
            <FieldLabel htmlFor="work-icon-url">Icon / Thumbnail URL</FieldLabel>
            <Input
              id="work-icon-url"
              type="url"
              value={formData.iconUrl ?? ""}
              onChange={(event) =>
                handleChange("iconUrl", event.target.value)
              }
              disabled={submitting}
            />
          </Field>
        </>
      )}

      <Field>
        <FieldLabel htmlFor="work-href">Destination Link</FieldLabel>
        <Input
          id="work-href"
          type="url"
          value={formData.href ?? ""}
          onChange={(event) => handleChange("href", event.target.value)}
          disabled={submitting}
        />
        <p className="field-hint">
          Leave empty to use /work/{suggestedSlug}. Use a full URL for live
          products.
        </p>
      </Field>

      <Field>
        <FieldLabel htmlFor="work-external">External Link</FieldLabel>
        <input
          id="work-external"
          type="checkbox"
          checked={formData.external}
          onChange={(event) =>
            handleChange("external", event.target.checked)
          }
          disabled={submitting}
        />
      </Field>

      {formData.pageLayout === "template" && (
        <>
          <Separator />

          <Field>
            <FieldLabel htmlFor="work-body-html">Case Study Body (HTML)</FieldLabel>
            <textarea
              id="work-body-html"
              rows={6}
              value={formData.bodyHtml ?? ""}
              onChange={(event) =>
                handleChange("bodyHtml", event.target.value)
              }
              disabled={submitting}
              className="h-auto w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
            />
          </Field>
        </>
      )}

      <Button type="submit" disabled={submitting} className="work-form-submit">
        {submitting ? "Saving…" : buttonLabel}
      </Button>
    </form>
  )
}
