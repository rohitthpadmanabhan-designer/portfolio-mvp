"use server"

import { cookies } from "next/headers"

const ADMIN_SESSION_KEY = "portfolio-admin-session"

type WritableCookies = Awaited<ReturnType<typeof cookies>> & {
  set: (name: string, value: string, options?: Record<string, unknown>) => void
  delete: (name: string, options?: Record<string, unknown>) => void
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = (await cookies()) as WritableCookies
  const session = cookieStore.get(ADMIN_SESSION_KEY)
  return Boolean(session && session.value === process.env.ADMIN_PASSWORD)
}

export async function login(password: string): Promise<{ success: boolean; error?: string }> {
  if (password === process.env.ADMIN_PASSWORD) {
    const cookieStore = (await cookies()) as WritableCookies
    cookieStore.set(ADMIN_SESSION_KEY, password, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    })
    return { success: true }
  }
  return { success: false, error: "Incorrect password" }
}

export async function logout(): Promise<void> {
  const cookieStore = (await cookies()) as WritableCookies
  cookieStore.delete(ADMIN_SESSION_KEY)
}
