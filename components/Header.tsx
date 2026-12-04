import Link from "next/link"
import { logout } from "@/app/actions"
import { auth } from "@/lib/auth/auth"
import { ROUTES } from "@/lib/auth/protected.routes"

export const Header = async () => {
  const session = await auth()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4 md:py-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-white"
          >
            <span className="text-indigo-500">▶</span>
            MovieHouse
          </Link>

          {/* Desktop navigation */}
          <div className="md:flex md:items-center gap-6">
            <div className="flex gap-4 text-sm font-medium text-neutral-300">
              <Link
                href={ROUTES.MOVIES}
                className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/5 transition"
              >
                Фильмы
              </Link>
              {session ? (
                <>
                  <Link
                    href={ROUTES.FAVORITES}
                    className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/5 transition"
                  >
                    Любимые
                  </Link>
                  <Link
                    href={ROUTES.DASHBOARD}
                    className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/5 transition"
                  >
                    Дашборд
                  </Link>
                  <Link
                    href={ROUTES.PROFILE}
                    className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/5 transition"
                  >
                    Профиль
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/5 transition"
                  >
                    Войти
                  </Link>
                  {/* <Link
                    href={ROUTES.REGISTER}
                    className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/5 transition"
                  >
                    Регистрация
                  </Link> */}
                </>
              )}
            </div>

            {session ? (
              <form
                action={async () => {
                  "use server"
                  await logout()
                }}
                className="flex items-center"
              >
                <button
                  type="submit"
                  className="flex items-center gap-2 px-3 py-2 rounded-md bg-red-600/10 text-red-400 hover:bg-red-600/20 transition"
                >
                  <span className="w-4 h-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 16.25v-1.5a2.5 2.5 0 00-2.5-2.5h-6a2.5 2.5 0 00-2.5 2.5v1.5zM7.5 10.75h6c.906 0 1.65-.59 1.9-1.42l.7-2.375c.17-.58.01-1.2-.43-1.52l-.42-.3a1.75 1.75 0 00-2.5-.14l-.7 2.375a1.75 1.75 0 01-.43 1.52l-.42.3c-.17.58-.01 1.2.43 1.52l.7 2.375c.25.83.994 1.43 1.9 1.42z"
                      />
                    </svg>
                  </span>
                  Выйти
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition"
              >
                Войти
              </Link>
            )}
          </div>

          {/* Mobile menu button (placeholder for future) */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded-md text-neutral-300 hover:bg-white/5 hover:text-white transition"
            aria-label="Открыть меню"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}