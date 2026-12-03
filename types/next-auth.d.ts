import type { DefaultSession } from "next-auth"

// Расширяем типы Auth.js своими полями
declare module "next-auth" {
  interface Session {
    /** Провайдер, через который выполнен вход: google | github | credentials */
    provider?: string
    user: { id: string } & DefaultSession["user"]
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string
    provider?: string
  }
}
