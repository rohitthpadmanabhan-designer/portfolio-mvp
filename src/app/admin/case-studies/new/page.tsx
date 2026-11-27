import { redirect } from "next/navigation"
import { createWorkProject } from "@/lib/sanity-actions"
import { isAdminAuthenticated } from "@/lib/auth"
import { WorkForm } from "@/components/admin/work-form"
import Link from "next/link"

export default async function NewCaseStudyPage() {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    redirect("/admin/login")
  }

  return (
    <div className="admin-page">
      <nav className="admin-nav">
        <Link href="/admin/case-studies/new" className="admin-nav-link active">
          New Case Study
        </Link>
        <Link href="/admin/internet-things/new" className="admin-nav-link">
          New Internet Thing
        </Link>
      </nav>

      <h1>New Case Study</h1>
      <p>Create a work project for Featured, Others, or Internet things.</p>

      <WorkForm
        initialData={{
          collection: "featured",
          pageLayout: "template",
          published: true,
          order: 0,
        }}
        onSubmit={createWorkProject}
        successPath="/admin/case-studies/:id"
        buttonLabel="Create Case Study"
      />

      <div className="admin-footer">
        <Link href="/work">Back to Work</Link>
      </div>
    </div>
  )
}
