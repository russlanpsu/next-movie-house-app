"use server"

import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"

import { AuthError } from "next-auth"
import { signIn } from "@/lib/auth/auth"
import { Prisma } from "../../generated/prisma/client"
// import { Prisma } from "@prisma/client/extension"

export async function register(
  _prev: { error?: string } | null,
  formData: FormData
) {
  const email = (formData.get("email") as string)?.toLowerCase()
  const password = formData.get("password") as string
  const name = formData.get("name") as string

  if (!email || !password || password.length < 6) {
    return { error: "Пароль должен быть минимум 6 символов" }
  }

  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) return { error: "Пользователь с таким email уже существует" }


  const data = {
    email,
    name: name || null,
    password: await bcrypt.hash(password, 10),
  } satisfies Prisma.UserCreateInput;
  await prisma.user.create({data});

  try {
    await signIn("credentials", { email, password, redirectTo: "/" })
    return null
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Не удалось войти после регистрации" }
    }
    throw error // NEXT_REDIRECT пробрасываем дальше
  }
}