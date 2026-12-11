"use client"
import { useMemo, useState } from "react"
import Image from "next/image"
import dynamic from "next/dynamic"

import "yet-another-react-lightbox/styles.css"
import "yet-another-react-lightbox/plugins/thumbnails.css"
import "yet-another-react-lightbox/plugins/captions.css"
import "yet-another-react-lightbox/plugins/counter.css"

// Плагины — легкие функции, оставляем статическими импортами
/* import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails"
import Zoom from "yet-another-react-lightbox/plugins/zoom"
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen"
import Slideshow from "yet-another-react-lightbox/plugins/slideshow"
import Captions from "yet-another-react-lightbox/plugins/captions"*/
import Counter from "yet-another-react-lightbox/plugins/counter" 
import { LightboxProps } from "yet-another-react-lightbox"
import NextJsImage from "./NextJsImage"

// Тяжёлый основной компонент лайтбокса грузится только на клиенте (ssr: false)
const Lightbox = dynamic(
  () => import("yet-another-react-lightbox").then((mod) => mod.default),
  { ssr: false },
)

export interface GalleryImage {
  fullUrl: string
  thumbnailUrl: string
}

export interface LightboxGalleryProps {
  images: GalleryImage[]
  /** Классы контейнера-ленты (раскладка, отступы между миниатюрами) */
  className?: string
  /** Классы обёртки миниатюры: скругление, рамка, тень. Заменяют значения по умолчанию */
  itemClassName?: string
  /** Классы изображения: размер, object-fit, эффекты. Заменяют значения по умолчанию */
  imageClassName?: string
  /** Alt-текст миниатюр; к нему добавляется номер, если картинок больше одной */
  alt?: string
  //plugins?: LightboxProps["plugins"]
  plugins?:{
    counter: boolean
  }
}

// Значения по умолчанию — горизонтальная лента миниатюр
const DEFAULT_CONTAINER =
  "flex flex-nowrap gap-3 overflow-x-auto overflow-y-hidden pb-2 snap-x snap-proximity"
const DEFAULT_ITEM = "rounded-lg"
const DEFAULT_IMAGE =
  "h-40 w-auto max-w-none object-cover transition-opacity hover:opacity-85"

function getPlugins(plugins: LightboxGalleryProps['plugins']){
  const result = [];
  if (!plugins) return [];
  if (plugins.counter) result.push(Counter);
  return result;
}

export default function LightboxGallery({
  images,
  className = DEFAULT_CONTAINER,
  itemClassName = DEFAULT_ITEM,
  imageClassName = DEFAULT_IMAGE,
  plugins,
  alt = "Изображение",
}: LightboxGalleryProps) {
  // -1 — лайтбокс закрыт, иначе индекс открытой картинки
  const [index, setIndex] = useState<number>(-1)

  // Полноразмерные картинки загружаются лайтбоксом только при открытии
  const slides = useMemo(
    () => images.map(({ fullUrl }) => ({ src: fullUrl, width: 200, height: 300})),
    [images],
  )

  if (images.length === 0) return null

  return (
    <>
      <div className={className}>
        {images.map((image, i) => (
          <button
            key={`${image.fullUrl}-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Открыть изображение ${i + 1} из ${images.length}`}
            className={`shrink-0 snap-start cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${itemClassName}`}
          >
            <Image
              src={image.thumbnailUrl}
              alt={images.length > 1 ? `${alt} ${i + 1}` : alt}
              loading="lazy"
              draggable={false}
              className={`block ${imageClassName}`}
              width={480}
              height={360}              
            />
          </button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        on={{ view: ({ index: current }) => setIndex(current) }}
        //plugins={[Captions, Counter, Fullscreen, Slideshow, Thumbnails, Zoom]}
        plugins={getPlugins(plugins)}
        render={{ slide: NextJsImage }}
      />
    </>
  )
}
