'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ApiErrorInfo } from '@/lib/serializeError'
import { serializeError } from '@/lib/serializeError'

interface ApiErrorProps {
  /** Сериализованная информация об ошибке */
  error: ApiErrorInfo
  /** Заголовок блока ошибки */
  title?: string
  /** Событие при клике на «Попробовать снова».
   * Если не передан — выполняется router.refresh() (перезагрузка текущего маршрута). */
  onRetry?: () => void
  /** Подпись кнопки повторной попытки */
  retryLabel?: string
}

export function ApiError({
  error,
  title = 'Ошибка при загрузке данных',
  onRetry,
  retryLabel = 'Попробовать снова',
}: ApiErrorProps) {
  const router = useRouter()

  const handleRetry = () => {
    if (onRetry) {
      onRetry()
      return
    }
    router.refresh()
  }

  const hasDetails = Boolean(error.body || error.headers || error.stack || error.cause)

  return (
    <div
      role="alert"
      aria-live="polite"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center"
    >
      <div className="w-full max-w-2xl rounded-xl border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/20 shadow-sm p-6 sm:p-8 text-left">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">⚠️</span>
          <h2 className="text-lg font-semibold text-red-900 dark:text-red-100">
            {title}
          </h2>
        </div>

        <p className="mb-4 text-lg text-red-700 dark:text-red-200 break-words">
          {error.message}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm mb-6">
          <dt className="font-medium text-red-600 dark:text-red-400">Статус</dt>
          <dd className="text-red-900 dark:text-red-100">
            {error.status !== undefined ? String(error.status) : '—'}
          </dd>

          <dt className="font-medium text-red-600 dark:text-red-400">Текст статуса</dt>
          <dd className="text-red-900 dark:text-red-100">
            {error.statusText ?? '—'}
          </dd>

          <dt className="font-medium text-red-600 dark:text-red-400">Запрос</dt>
          <dd className="text-red-900 dark:text-red-100 truncate sm:max-w-xs md:max-w-none">
            {error.method ? `${error.method} ` : ''}{error.url ?? '—'}
          </dd>

          <dt className="font-medium text-red-600 dark:text-red-400">Время</dt>
          <dd className="text-red-900 dark:text-red-100">
            {new Date(error.timestamp).toLocaleString('ru-RU')}
          </dd>
        </dl>


        {hasDetails && (
          <details className="mt-4 mb-6 group">
            <summary
              className="cursor-pointer list-none flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span className="transition-transform group-open:rotate-180">▾</span>
              Подробные сведения об ошибке
            </summary>
            <div className="mt-3 space-y-3">
              {error.body !== undefined && (
                <div className="rounded-lg bg-black/5 dark:bg-black/20 border border-white/10 dark:border-white/5 p-3">
                  <div className="flex items-center gap-1.5 mb-2 text-xs font-medium text-neutral-400 dark:text-neutral-500">
                    <span>Тело ответа</span>
                  </div>
                  <pre className="overflow-auto rounded bg-black/80 p-3 text-xs text-neutral-300 dark:text-neutral-200 font-mono break-all">
                    {JSON.stringify(error.body, null, 2)}
                  </pre>
                </div>
              )}
              {error.headers && (
                <div className="rounded-lg bg-black/5 dark:bg-black/20 border border-white/10 dark:border-white/5 p-3">
                  <div className="flex items-center gap-1.5 mb-2 text-xs font-medium text-neutral-400 dark:text-neutral-500">
                    <span>Заголовки ответа</span>
                  </div>
                  <pre className="overflow-auto rounded bg-black/80 p-3 text-xs text-neutral-300 dark:text-neutral-200 font-mono break-all">
                    {JSON.stringify(error.headers, null, 2)}
                  </pre>
                </div>
              )}
              {error.cause !== undefined && (
                <div className="rounded-lg bg-black/5 dark:bg-black/20 border border-white/10 dark:border-white/5 p-3">
                  <div className="flex items-center gap-1.5 mb-2 text-xs font-medium text-neutral-400 dark:text-neutral-500">
                    <span>Причина (cause)</span>
                  </div>
                  <pre className="overflow-auto rounded bg-black/80 p-3 text-xs text-neutral-300 dark:text-neutral-200 font-mono break-all">
                    {String(error.cause)}
                  </pre>
                </div>
              )}
            </div>
          </details>
        )}

        {error.stack && (
          <details className="mt-4 mb-6 group">
            <summary
              className="cursor-pointer list-none flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span className="transition-transform group-open:rotate-180">▾</span>
              Стек вызовов
            </summary>
            <pre className="mt-3 overflow-auto rounded bg-black/80 p-3 text-xs text-neutral-300 dark:text-neutral-200 font-mono break-all">
              {error.stack}
            </pre>
          </details>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-[var(--background)] transition-colors active:bg-indigo-800 disabled:opacity-50 disabled:pointer-events-none"
          >
            {retryLabel}
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-[var(--background)] transition-colors active:bg-gray-100 dark:active:bg-gray-800"
          >
            На главную
          </Link>
        </div>
      </div>
    </div>
  )
}
