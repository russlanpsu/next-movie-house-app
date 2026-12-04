import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { PrismaAdapter } from '@auth/prisma-adapter'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import authConfig, { credentialsFields } from './auth.config'

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  ...authConfig,
  providers: [
    // OAuth-провайдеры из общего конфига (без заглушки credentials)
    ...authConfig.providers.filter(
      (p) => typeof p === 'function' || p.id !== 'credentials'
    ),
    // Полноценный credentials-провайдер с проверкой пароля (только Node.js runtime)
    Credentials({
      credentials: credentialsFields,
      async authorize(credentials) {
        const email = String(credentials?.email ?? '').toLowerCase().trim()
        const password = String(credentials?.password ?? '')
        if (!email || !password) return null

        const user = await prisma.user.findUnique({ where: { email } })
        // У пользователей, зарегистрированных через OAuth, пароля нет
        if (!user?.password) return null

        const valid = await bcrypt.compare(password, user.password)
        if (!valid) return null

        return { id: user.id, email: user.email, name: user.name, image: user.image }
      },
    }),
  ],
})
