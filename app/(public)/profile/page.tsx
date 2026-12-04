import { SignOut } from "@/components/auth-components";
import { SayHiButton } from "@/components/say-hi-button";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

// Оформление для каждого провайдера
const PROVIDERS: Record<string, { label: string; badge: string; icon: string }> = {
  google: {
    label: "Google",
    badge: "bg-red-500/15 text-red-300 ring-red-500/30",
    icon: "G",
  },
  github: {
    label: "GitHub",
    badge: "bg-neutral-500/20 text-neutral-200 ring-neutral-400/30",
    icon: "GH",
  },
  credentials: {
    label: "Email и пароль",
    badge: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
    icon: "@",
  },
};

function providerInfo(id?: string | null) {
  if (!id) return { label: "Неизвестно", badge: "bg-yellow-500/15 text-yellow-300 ring-yellow-500/30", icon: "?" };
  return PROVIDERS[id] ?? { label: id, badge: "bg-blue-500/15 text-blue-300 ring-blue-500/30", icon: id[0].toUpperCase() };
}

function formatDate(date?: Date | string | number | null) {
  if (!date) return "—";
  return new Date(date).toLocaleString("ru-RU", { dateStyle: "long", timeStyle: "short" });
}

function Row({ label, value, mono }: { label: string; value: React.ReactNode; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/5 last:border-0">
      <dt className="text-sm text-neutral-400">{label}</dt>
      <dd className={`text-sm text-white break-all sm:text-right ${mono ? "font-mono" : ""}`}>{value}</dd>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl bg-neutral-900/70 ring-1 ring-white/10 p-5">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">{title}</h2>
      {children}
    </section>
  );
}

const Page = async () => {
  const session = await auth();

  if (!session) redirect("/login");

  // Пароль (хеш) никогда не выбираем — только флаг его наличия
  const user = session.user?.id
    ? await prisma.user.findUnique({
        where: { id: session.user.id },
        select: {
          id: true,
          name: true,
          email: true,
          emailVerified: true,
          image: true,
          password: true,
          accounts: {
            select: {
              provider: true,
              providerAccountId: true,
              type: true,
              scope: true,
              token_type: true,
              expires_at: true,
            },
          },
          _count: { select: { sessions: true } },
        },
      })
    : null;

  const current = providerInfo(session.provider);
  const name = user?.name ?? session.user?.name ?? "Без имени";
  const email = user?.email ?? session.user?.email ?? "—";
  const image = user?.image ?? session.user?.image;
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-950 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-4">
        {/* Шапка профиля */}
        <div className="relative overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
          <div className="h-24 bg-gradient-to-r from-indigo-600/60 via-purple-600/50 to-pink-600/50" />
          <div className="px-6 pb-6">
            <div className="-mt-12 flex items-end justify-between gap-4">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={image}
                  alt={name}
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-neutral-900"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-neutral-700 text-2xl font-semibold text-white ring-4 ring-neutral-900">
                  {initials || "?"}
                </div>
              )}
              <div className="flex w-auto items-center gap-2">
                <SayHiButton />
                <SignOut />
              </div>
            </div>

            <h1 className="mt-4 text-2xl font-semibold text-white">{name}</h1>
            <p className="text-neutral-400">{email}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-neutral-400">Вход выполнен через</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ring-1 ${current.badge}`}
              >
                <span className="font-bold">{current.icon}</span>
                {current.label}
              </span>
            </div>
            {!session.provider && (
              <p className="mt-2 text-xs text-yellow-400/80">
                Сессия создана до добавления сохранения провайдера — выйдите и войдите снова.
              </p>
            )}
          </div>
        </div>

        {/* Данные пользователя из БД */}
        <Card title="Профиль (база данных)">
          {user ? (
            <dl>
              <Row label="ID пользователя" value={user.id} mono />
              <Row label="Имя" value={user.name ?? "—"} />
              <Row label="Email" value={user.email ?? "—"} />
              <Row
                label="Email подтверждён"
                value={
                  user.emailVerified ? (
                    <span className="text-emerald-400">✓ {formatDate(user.emailVerified)}</span>
                  ) : (
                    <span className="text-neutral-500">Нет</span>
                  )
                }
              />
              <Row
                label="Пароль установлен"
                value={
                  user.password ? (
                    <span className="text-emerald-400">✓ Да</span>
                  ) : (
                    <span className="text-neutral-500">Нет (только OAuth)</span>
                  )
                }
              />
              <Row label="Аватар" value={user.image ? <a href={user.image} target="_blank" className="text-indigo-400 hover:underline">открыть</a> : "—"} />
              <Row label="Сессий в БД" value={user._count.sessions} />
            </dl>
          ) : (
            <p className="text-sm text-neutral-500">Пользователь не найден в базе данных.</p>
          )}
        </Card>

        {/* Привязанные аккаунты */}
        <Card title={`Привязанные аккаунты (${user?.accounts.length ?? 0})`}>
          {user?.accounts.length ? (
            <ul className="space-y-3 pt-1">
              {user.accounts.map((acc) => {
                const p = providerInfo(acc.provider);
                const isCurrent = acc.provider === session.provider;
                return (
                  <li
                    key={`${acc.provider}-${acc.providerAccountId}`}
                    className={`rounded-lg p-4 ring-1 ${isCurrent ? "ring-indigo-500/50 bg-indigo-500/5" : "ring-white/10"}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${p.badge}`}>
                        <span className="font-bold">{p.icon}</span>
                        {p.label}
                      </span>
                      {isCurrent && <span className="text-xs text-indigo-300">текущий вход</span>}
                    </div>
                    <dl>
                      <Row label="ID у провайдера" value={acc.providerAccountId} mono />
                      <Row label="Тип" value={acc.type} />
                      <Row label="Тип токена" value={acc.token_type ?? "—"} />
                      <Row label="Scope" value={acc.scope ?? "—"} mono />
                      <Row
                        label="Access token истекает"
                        value={acc.expires_at ? formatDate(acc.expires_at * 1000) : "—"}
                      />
                    </dl>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-neutral-500">
              Нет привязанных OAuth-аккаунтов{user?.password ? " — вход по email и паролю." : "."}
            </p>
          )}
        </Card>

        {/* Сессия */}
        <Card title="Сессия (JWT)">
          <dl>
            <Row label="Стратегия" value="jwt (cookie)" />
            <Row label="Провайдер" value={session.provider ?? "—"} mono />
            <Row label="Истекает" value={formatDate(session.expires)} />
          </dl>
          <details className="mt-3 group">
            <summary className="cursor-pointer text-sm text-neutral-400 hover:text-white select-none">
              Показать объект session
            </summary>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-black/60 p-3 text-xs text-neutral-300">
              {JSON.stringify(session, null, 2)}
            </pre>
          </details>
        </Card>
      </div>
    </div>
  );
};

export default Page;
