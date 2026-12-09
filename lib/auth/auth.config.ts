import GitHub from 'next-auth/providers/github'
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import type { NextAuthConfig } from 'next-auth'
import { PROTECTED_ROUTES } from './protected.routes'

// Поля формы email/пароль. Используются и здесь, и в lib/auth.ts
export const credentialsFields = {
  email: { label: "Email", type: "email" },
  password: { label: "Пароль", type: "password" },
}

export default {
  pages: {
    signIn: "/login", // ваш путь к странице входа
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const path = nextUrl.pathname;
      const isLoggedIn = !!auth?.user;
      
      const isProtected = PROTECTED_ROUTES.some(r => path.startsWith(r));

      if (isProtected) return isLoggedIn;
      return true; // остальные страницы доступны
    },
    // user и account есть только в момент входа — сохраняем нужное в токен
    jwt({ token, user, account }) {
      if (user) token.id = user.id
      if (account) token.provider = account.provider // "google" | "github" | "credentials"
      return token
    },
    session({ session, token }) {
      if (session.user) session.user.id = token.id as string
      session.provider = token.provider as string | undefined
      return session
    },
  },
  providers: [
    GitHub,
    Google,
    // Edge-совместимая "заглушка": middleware не вызывает authorize,
    // а настоящая проверка пароля через БД переопределяется в lib/auth.ts
    Credentials({ credentials: credentialsFields }),
  ],
  // ОБЯЗАТЕЛЬНО: credentials несовместим с database-сессиями
  session: {strategy: 'jwt'},
  cookies: {
    pkceCodeVerifier: {
      name: "authjs.pkce.code_verifier",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: true, // Vercel обязательно должен быть true
        // Если проблема не решается, можно попробовать добавить domain, например: domain: ".vercel.app"
      },
    },
  },
} satisfies NextAuthConfig