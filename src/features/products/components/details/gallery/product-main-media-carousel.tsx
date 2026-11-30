"use client"

import { MediaImage } from "@/components/media"
import { ChevronLeft, ChevronRight, Video } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { ProductImage } from "../../../types/product-image.types"
import { ProductMediaPlayer } from "./product-media-player"

interface Props {
  name: string
  images: ProductImage[]
  activeIndex: number
  api?: CarouselApi
  onApiChange: (api: CarouselApi) => void
}

export function ProductMainMediaCarousel({
  name,
  images,
  activeIndex,
  api,
  onApiChange,
}: Props) {
  return (
    <Carousel
      setApi={onApiChange}
      opts={{ loop: false }}
      className="w-full min-w-0"
    >
      <div className="relative w-full overflow-hidden">
        <CarouselContent>
          {images.map((media) => (
            <CarouselItem key={media.id} className="min-w-0 basis-full">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border bg-muted">
                {media.mediaType === "IMAGE" && media.imageUrl ? (
                  <MediaImage
                    src={media.imageUrl}
                    alt={name}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                    className="object-cover"
                    viewerImages={images
                      .filter(
                        (item) => item.mediaType === "IMAGE" && item.imageUrl
                      )
                      .map((item) => item.imageUrl!)}
                    viewerIndex={images
                      .filter(
                        (item) => item.mediaType === "IMAGE" && item.imageUrl
                      )
                      .findIndex((item) => item.id === media.id)}
                  />
                ) : media.videoUrl ? (
                  <ProductMediaPlayer
                    url={media.videoUrl}
                    title={`${name} product video`}
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <Video />
                  </div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <div className="absolute right-3 bottom-3 z-10 flex items-center overflow-hidden rounded-lg bg-black/50 text-white">
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              disabled={!api?.canScrollPrev()}
              className="flex h-7 w-6 items-center justify-center"
            >
              <ChevronLeft
                className={`size-3.5 ${!api?.canScrollPrev() && "opacity-50"}`}
              />
            </button>
            <span className="px-2 text-[11px]">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              disabled={!api?.canScrollNext()}
              className="flex h-7 w-6 items-center justify-center"
            >
              <ChevronRight
                className={`size-3.5 ${!api?.canScrollNext() && "opacity-50"}`}
              />
            </button>
          </div>
        )}
      </div>
    </Carousel>
  )
}
