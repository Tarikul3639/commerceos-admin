"use client"

import { useEffect, useState } from "react"
import type { CarouselApi } from "@/components/ui/carousel"

import type { ProductImage } from "../../../types/product-image.types"
import { ProductMediaThumbnails } from "./product-media-thumbnails"
import { ProductMainMediaCarousel } from "./product-main-media-carousel"

interface ProductMediaGalleryProps {
  name: string
  images?: ProductImage[]
}

export function ProductMediaGallery({
  name,
  images = [],
}: ProductMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mainApi, setMainApi] = useState<CarouselApi>()
  const [thumbnailApi, setThumbnailApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!mainApi) return

    const onSelect = () => {
      setActiveIndex(mainApi.selectedScrollSnap())
    }

    onSelect()
    mainApi.on("select", onSelect)

    return () => {
      mainApi.off("select", onSelect)
    }
  }, [mainApi])

  useEffect(() => {
    if (!thumbnailApi) return

    if (activeIndex <= images.length / 2) {
      thumbnailApi.scrollTo(activeIndex - 2)
    } else {
      thumbnailApi.scrollTo(activeIndex + 2)
    }
  }, [thumbnailApi, activeIndex, images.length])

  if (!images.length) {
    return (
      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border bg-muted">
        <span className="text-sm text-muted-foreground">
          No image available
        </span>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      <ProductMainMediaCarousel
        name={name}
        images={images}
        activeIndex={activeIndex}
        api={mainApi}
        onApiChange={setMainApi}
      />

      {images.length > 1 && (
        <ProductMediaThumbnails
          name={name}
          images={images}
          activeIndex={activeIndex}
          api={mainApi}
          onApiChange={setThumbnailApi}
        />
      )}
    </div>
  )
}
