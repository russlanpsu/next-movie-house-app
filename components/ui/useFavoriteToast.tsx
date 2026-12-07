'use client'

import { toast } from "react-hot-toast"

/**
 * Переиспользуемый тост при добавлении/удалении из избранного.
 * Возвращает функцию show(movieId, willAdd, toggleFavorite),
 * которую можно вызвать в любом клиентском компоненте.
 */
export function useFavoriteToast() {
  return (movieId: number, willAdd: boolean, toggleFavorite: (id: number) => void) => {
    toast(
      <>
        {willAdd ? "Добавлено в избранное" : "Удалено из избранного"}{" "}
        <button
          type="button"
          onClick={() => {
            toast.dismiss(`favorite-${movieId}`)
            toggleFavorite(movieId) // откат действия
          }}
          style={{
            background: "transparent",
            border: "none",
            color: "#3b82f6",
            fontWeight: 600,
            textDecoration: "underline",
            textDecorationStyle: "dotted",
            cursor: "pointer",
            padding: "0 6px",
            marginLeft: "8px",
            fontSize: "inherit",
            fontFamily: "inherit",
          }}
        >
          Отменить
        </button>
      </>,
      {
        id: `favorite-${movieId}`,
        duration: 5000, // исчезает через 5 сек
        position: "bottom-center",
        style: {
          border: "1.5px solid #cbd5e1",
          borderRadius: "10px",
          background: "#0f172a",
          color: "#ffffff",
          padding: "12px 16px",
          boxShadow:
            "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.15)",
        },
      }
    )
  }
}
