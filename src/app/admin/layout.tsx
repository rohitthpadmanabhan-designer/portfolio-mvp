import { redirect } from "next/navigation"
import { isAdminAuthenticated } from "@/lib/auth"

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    redirect("/admin/login")
  }

  return <div className="app-shell admin-shell">{children}</div>
}
