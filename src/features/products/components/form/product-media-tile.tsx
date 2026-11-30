"use client"

import { MediaImage, MediaVideo } from "@/components/media"
import { X } from "lucide-react"
import type { ProductImage } from "../../types/product-image.types"
import type { ProductMediaDraft } from "../../hooks/use-product-media"
import { getProductVideoEmbed } from "../../utils/product-media.utils"

interface Props {
  item: ProductImage | ProductMediaDraft
  index: number
  draft?: boolean
  busy?: boolean
  uploading?: boolean
  progress?: number
  onRemove: () => void
}

function VideoTile({ src }: { src?: string | null }) {
  const media = src ? getProductVideoEmbed(src) : null
  const videoSrc = media?.src ?? (src?.startsWith("blob:") ? src : undefined)

  return (
    <MediaVideo
      src={videoSrc}
      title="Product video"
      embed={media?.kind === "iframe"}
      previewable
      autoPlay
      muted
      loop
      controls
    />
  )
}

export function ProductMediaTile({
  item,
  index,
  draft,
  busy,
  uploading,
  progress,
  onRemove,
}: Props) {
  const isImage = item.mediaType === "IMAGE"
  const imageUrl = "imageUrl" in item ? item.imageUrl : null
  const videoUrl = "videoUrl" in item ? item.videoUrl : null
  const preview = "preview" in item ? item.preview : undefined
  const mediaUrl = videoUrl || (draft ? preview : undefined)

  return (
    <div className="group relative aspect-square overflow-hidden rounded-lg border bg-muted">
      {isImage && (imageUrl || (draft && preview)) ? (
        <MediaImage
          src={(imageUrl || preview)!}
          alt={`Product image ${index + 1}`}
          fill
          unoptimized
          className="object-cover"
        />
      ) : (
        <VideoTile src={mediaUrl} />
      )}

      <button
        type="button"
        aria-label={draft ? "Remove draft media" : "Remove media"}
        onClick={onRemove}
        disabled={busy}
        className="absolute top-1 right-1 z-10 flex size-7 items-center justify-center rounded-full bg-black/65 text-white opacity-100 transition-opacity hover:bg-black sm:opacity-0 sm:group-hover:opacity-100"
      >
        <X className="size-3.5" />
      </button>

      {!isImage && (
        <span className="pointer-events-none absolute bottom-1 left-1 z-10 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
          VIDEO
        </span>
      )}

      {uploading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/55 text-xs font-semibold text-white">
          {progress ?? 0}%
        </div>
      )}
    </div>
  )
}
