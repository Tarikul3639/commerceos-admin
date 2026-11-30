"use client"

import type { ProductImage } from "../../types/product-image.types"
import type { ProductMediaDraft } from "../../hooks/use-product-media"
import { ProductMediaTile } from "./product-media-tile"

interface Props {
  images: ProductImage[]
  drafts: ProductMediaDraft[]
  busy: boolean
  uploadingIndex: number
  progress: number
  onRemoveExisting: (id: string) => void
  onRemoveDraft: (id: string) => void
}

export function ProductMediaGrid({
  images,
  drafts,
  busy,
  uploadingIndex,
  progress,
  onRemoveExisting,
  onRemoveDraft,
}: Props) {
  if (!images.length && !drafts.length) return null

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">Media gallery</h3>
        <span className="text-xs text-muted-foreground">
          {images.length} saved{drafts.length ? ` · ${drafts.length} new` : ""}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
        {images.map((item, index) => (
          <ProductMediaTile
            key={item.id}
            item={item}
            index={index}
            busy={busy}
            onRemove={() => onRemoveExisting(item.id)}
          />
        ))}
        {drafts.map((item, index) => (
          <ProductMediaTile
            key={item.id}
            item={item}
            index={images.length + index}
            draft
            busy={busy}
            uploading={uploadingIndex === index + 1}
            progress={progress}
            onRemove={() => onRemoveDraft(item.id)}
          />
        ))}
      </div>
    </section>
  )
}
