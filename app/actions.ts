"use server"

import { signIn, signOut } from "@/lib/auth/auth"
//import { signIn, signOut } from "@/lib/auth"
import { AuthError } from "next-auth"

export async function googleLogin() {
  await signIn("google", { redirectTo: "/" })
}

export async function githubLogin(){
  await signIn("github", { redirectTo: "/" })
}

export async function credentialsLogin(
  _prev: { error?: string } | null,
  formData: FormData
) {
  try {
    // Без redirectTo Auth.js вернёт на страницу-источник (Referer), т.е. на /login
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/",
    })
    return null
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Неверный email или пароль" }
    }
    throw error // NEXT_REDIRECT пробрасываем дальше!
  }
}

export async function logout() {
  await signOut({ redirectTo: "/login" })
}