import { redirect } from "next/navigation"
import { createWorkProject } from "@/lib/sanity-actions"
import { isAdminAuthenticated } from "@/lib/auth"
import { WorkForm } from "@/components/admin/work-form"
import Link from "next/link"

export default async function NewInternetThingPage() {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    redirect("/admin/login")
  }

  return (
    <div className="admin-page">
      <nav className="admin-nav">
        <Link href="/admin/case-studies/new" className="admin-nav-link">
          New Case Study
        </Link>
        <Link href="/admin/internet-things/new" className="admin-nav-link active">
          New Internet Thing
        </Link>
      </nav>

      <h1>New Internet Thing</h1>
      <p>Add a live product or link for the Internet things section.</p>

      <WorkForm
        initialData={{
          collection: "internetThings",
          pageLayout: "none",
          published: true,
          external: true,
          order: 0,
        }}
        onSubmit={createWorkProject}
        successPath="/admin/internet-things/:id"
        buttonLabel="Create Internet Thing"
      />

      <div className="admin-footer">
        <Link href="/work">Back to Work</Link>
      </div>
    </div>
  )
}
