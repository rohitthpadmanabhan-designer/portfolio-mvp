import { redirect } from "next/navigation"
import { getWorkBySlug } from "@/lib/work"
import { updateWorkProjectForm } from "@/lib/sanity-actions"
import { isAdminAuthenticated } from "@/lib/auth"
import { WorkForm } from "@/components/admin/work-form"
import Link from "next/link"

export default async function EditInternetThingPage({
  params,
}: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    redirect("/admin/login")
  }

  const study = await getWorkBySlug(id)

  if (!study) {
    redirect("/admin/internet-things/new")
  }

  return (
    <div className="admin-page">
      <nav className="admin-nav">
        <Link href="/admin/case-studies/new" className="admin-nav-link">
          New Case Study
        </Link>
        <Link href="/admin/internet-things/new" className="admin-nav-link">
          New Internet Thing
        </Link>
      </nav>

      <h1>Edit Internet Thing</h1>
      <p>Edit {`${study.title}`}. Changes are saved to Sanity.</p>

      <WorkForm
        id={id}
        initialData={{
          title: study.title,
          description: study.description,
          collection: study.collection as "featured" | "others" | "internetThings",
          featured: study.collection === "featured",
          order: 0,
          published: true,
          coverUrl: study.cover ?? "",
          coverAlt: study.coverAlt ?? "",
          iconUrl: study.icon ?? "",
          href: study.href,
          external: study.external,
          pageLayout: study.pageLayout,
          bodyHtml: study.bodyHtml ?? "",
        }}
        onSubmit={updateWorkProjectForm}
        successPath="/admin/internet-things/:id"
        buttonLabel="Save Changes"
      />

      <div className="admin-footer">
        {study.href && <Link href={study.href}>View Live</Link>}
        <Link href="/work">Back to Work</Link>
      </div>
    </div>
  )
}
