export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
      {/* Анимированные кольца */}
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
        <span className="absolute inline-flex h-12 w-12 animate-ping rounded-full bg-blue-500 opacity-70 [animation-delay:150ms]" />
        <span className="relative inline-flex h-8 w-8 rounded-full bg-blue-600" />
      </div>

      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        Загрузка…
      </p>
    </div>
  );
}