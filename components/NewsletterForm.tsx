"use client"
import { useState } from "react"

export const NewsletterForm = () => {
  const [status, setStatus] = useState<"idle" | "success">("idle")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("success")
  }

  if (status === "success") {
    return (
      <p className="text-sm text-emerald-400 flex items-center gap-2">
        <span>✓</span> Спасибо! Вы подписаны на новые фильмы и подборки.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-2 mt-6">
      <input
        type="email"
        placeholder="Ваш email"
        required
        className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-neutral-500 outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
      >
        Подписаться
      </button>
    </form>
  )
}
