"use client"

import Image from "next/image"
import { Video } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { ProductImage } from "../../../types/product-image.types"

interface Props {
  name: string
  images: ProductImage[]
  activeIndex: number
  api?: CarouselApi
  onApiChange: (api: CarouselApi) => void
}

export function ProductMediaThumbnails({
  name,
  images,
  activeIndex,
  api,
  onApiChange,
}: Props) {
  return (
    <Carousel
      setApi={onApiChange}
      opts={{ align: "start", dragFree: true }}
      className="mx-auto w-full max-w-md"
    >
      <CarouselContent className="ml-1">
        {images.map((media, index) => (
          <CarouselItem key={media.id} className="basis-auto pl-1">
            <button
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`View ${media.mediaType.toLowerCase()} ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={
                "relative size-14 overflow-hidden rounded-lg border-2 " +
                (index === activeIndex
                  ? "border-primary"
                  : "border-transparent")
              }
            >
              {media.mediaType === "IMAGE" && media.imageUrl ? (
                <Image
                  src={media.imageUrl}
                  alt={`${name} ${index + 1}`}
                  fill
                  loading="eager"
                  sizes="64px"
                  className="object-cover"
                />
              ) : (
                <span className="flex size-full items-center justify-center bg-black text-white">
                  <Video className="size-5" />
                </span>
              )}
            </button>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
