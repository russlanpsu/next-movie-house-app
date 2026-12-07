'use client'

import dynamic from 'next/dynamic'

const DynamicFavoritesList = dynamic(
  () => import('@/components/movie/FavoriteList').then((mod) => mod.default),
  {
    ssr: false,
    loading: () => <div className="text-center py-12">Загрузка избранного…</div>,
  }
)

export default DynamicFavoritesList