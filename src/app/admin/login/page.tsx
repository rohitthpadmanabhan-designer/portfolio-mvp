"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"
import { login } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError("")

    try {
      const result = await login(password)
      if (result.success) {
        router.push("/admin/case-studies/new")
      } else {
        setError(result.error ?? "Incorrect password")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Incorrect password")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="content-rail login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h1>Admin Login</h1>
        <p>Enter the admin password to access the Work CMS.</p>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <Field>
          <FieldLabel htmlFor="admin-password">Password</FieldLabel>
          <Input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            disabled={submitting}
          />
        </Field>

        <Button type="submit" disabled={submitting} className="login-submit">
          {submitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  )
}
