import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="text-7xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-9xl">
        404
      </p>

      <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
        Страница не найдена
      </h1>

      <p className="max-w-md text-sm text-gray-500 dark:text-gray-400">
        Возможно, страница была удалена, переименована или вы ошиблись в адресе.
      </p>

      <Link
        href="/"
        className="mt-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
      >
        На главную
      </Link>
    </div>
  );
}