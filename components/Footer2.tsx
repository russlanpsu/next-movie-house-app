import Link from "next/link"
import { auth } from "@/lib/auth/auth"
import { ROUTES } from "@/lib/auth/protected.routes"
//import { motion } from "framer-motion"
import { NewsletterForm } from "./NewsletterForm"

type FooterLink = { label: string; href: string }

const PROTECTED_HREFS = [ROUTES.FAVORITES, ROUTES.DASHBOARD, ROUTES.PROFILE]

const sections = (isAuthenticated: boolean) => [
  {
    title: "Разделы",
    links: [
      { label: "Фильмы", href: ROUTES.MOVIES },
      ...(isAuthenticated
        ? [
            { label: "Избранное", href: ROUTES.FAVORITES },
            { label: "Дашборд", href: ROUTES.DASHBOARD },
            { label: "Профиль", href: ROUTES.PROFILE },
          ]
        : [{ label: "Войти", href: "/login" }]),
    ],
  },
  {
    title: "Компания",
    links: [
      { label: "О нас", href: "#" },
      { label: "Контакты", href: "#" },
      { label: "Помощь", href: "#" },
      { label: "Сотрудничество", href: "#" },
    ],
  },
  {
    title: "Правовое",
    links: [
      { label: "Политика конфиденциальности", href: "#" },
      { label: "Условия использования", href: "#" },
      { label: "Cookie-файлы", href: "#" },
    ],
  },
]

const socials = [
  { label: "YouTube", href: "#", icon: YouTubeIcon },
  { label: "VK", href: "#", icon: VKIcon },
  { label: "Telegram", href: "#", icon: TelegramIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
] as const

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className={className}
      aria-label="YouTube"
    >
      <path d="M23.498 6.426C23.383 5.905 23.164 5.425 22.857 5C22.547 4.567 22.062 4.348 21.539 4.309C19.011 4.137 10.758 4.137 8.231 4.309C7.708 4.348 7.222 4.567 6.913 5C6.606 5.425 6.386 5.905 6.272 6.426C5.695 8.495 5.695 15.505 6.272 17.574C6.386 18.095 6.606 18.575 6.913 19C7.222 19.433 7.708 19.652 8.231 19.691C10.758 19.863 19.011 19.863 21.539 19.691C22.062 19.652 22.547 19.433 22.857 19C23.164 18.575 23.383 18.095 23.498 17.574C24.074 15.505 24.074 8.495 23.498 6.426ZM9.545 15.162L14.971 12L9.545 8.838V15.162Z" />
    </svg>
  )
}

function VKIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className={className}
      aria-label="VK"
    >
      <path d="M6.662 12.83c-.59 0-1.07-.48-1.07-1.07v-2.01c0-.59.48-1.07 1.07-1.07h2.39v1.97c0 .12.04.24.07.36l1.9-.18c-.08-.4-.26-.78-.56-1.06-.56-.54-1.39-.86-2.29-.86-2.05 0-3.64 1.64-3.64 3.64v2.01c0 2.01 1.59 3.64 3.64 3.64 1.5 0 2.8-.57 3.81-1.48l1.75 2.04c-1.13.89-2.6 1.4-4.14 1.4-4.39.01-7.93-3.57-7.93-7.96z" />
    </svg>
  )
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className={className}
      aria-label="Telegram"
    >
      <path d="M4.751 10.908c.473.282.993.531 1.557.733l7.126 2.438c1.383.475 2.85-.363 3.305-1.733l1.757-5.238c.455-1.367-.372-2.843-1.733-3.305L6.375 2.124c-.565-.201-1.085-.45-1.557-.733C3.33 1.463 0 2.076 0 3.305v9.678c0 1.23 3.33 1.843 4.751 2.076zM15.054 6.543c.256-.152.537-.287.838-.398l-.345-1.03c-.3-.097-.615-.18-.944-.18-.956 0-1.873.583-2.205 1.43l-3.076 7.89c-.186.476-.111 1.017.198 1.413.324.414.854.639 1.393.639.262 0 .527-.087.765-.26l11.617-3.977c1.113-.381 1.696-1.563 1.314-2.678s-1.564-1.695-2.678-1.314l-1.03.345c.111-.301.246-.582.398-.838z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      className={className}
      aria-label="Instagram"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M16.11 8.59A1.1 1.1 0 0 1 17 10c0 .61-.49 1.1-1.1 1.1h-.43a1.1 1.1 0 0 1-1.1-1.1v-.43c0-.61.49-1.1 1.1-1.1a1.1 1.1 0 0 1 1.1 1.1v.02z" />
    </svg>
  )
}



export const Footer = async () => {
  const session = await auth()
  const isAuthenticated = !!session

  return (
    <footer className="border-t border-white/10 bg-black">
      
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            {/* Бренд, описание и соцсети */}
            <div className="flex flex-col gap-4 md:gap-5">
              <Link
                href="/"
                className="flex items-center gap-2"
              >
                <span className="text-indigo-500 text-2xl">▶</span>
                <span className="text-xl font-bold tracking-tight text-white">
                  MovieHouse
                </span>
              </Link>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Онлайн-кинотеатр с лучшими фильмами и сериалами. Смотрите онлайн
                в высоком качестве.
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition"
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Колонки со ссылками */}
            {sections(isAuthenticated).map((section) => (
              <div key={section.title} className="flex flex-col gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-neutral-400 hover:text-white hover:bg-white/5 px-2 py-1 rounded-md transition"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Подписка на новости */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                Подписка
              </h3>
              <p className="text-sm text-neutral-400">
                Получайте анонсы новых фильмов и подборки прямо на почту.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Нижняя панель */}
          <div
            className="border-t border-white/10 mt-12 md:mt-16 pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-4 sm:justify-start sm:gap-6"
          >
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} MovieHouse. Все права защищены.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="#"
                className="text-neutral-400 hover:text-white transition"
              >
                О нас
              </Link>
              <Link
                href="#"
                className="text-neutral-400 hover:text-white transition"
              >
                Политика конфиденциальности
              </Link>
              <Link
                href="#"
                className="text-neutral-400 hover:text-white transition"
              >
                Условия использования
              </Link>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
              <span className="text-indigo-500">❤️</span>
              <span className="text-sm">Сделано с любовью</span>
            </div>
          </div>
        </div>
      
    </footer>
  )
}
