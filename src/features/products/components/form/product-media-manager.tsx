"use client"

import { CloudUpload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LoadingState } from "@/components/shared/loading-state"
import { ErrorState } from "@/components/shared/error-state"
import { useProductMedia } from "../../hooks/use-product-media"
import { ProductMediaGrid } from "./product-media-grid"
import { ProductMediaUpload } from "./product-media-upload"

export function ProductMediaManager({ productId }: { productId: string }) {
  const media = useProductMedia(productId)

  if (media.isLoading) {
    return <LoadingState message="Loading product media..." />
  }

  if (media.isError) {
    return (
      <ErrorState
        title="Failed to load product media"
        message="Unable to fetch product media."
        onRetry={() => media.refetch()}
      />
    )
  }

  return (
    <div className="space-y-5">
      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <div className="mb-5 space-y-1">
          <h2 className="text-base font-semibold">Product media</h2>
          <p className="text-sm text-muted-foreground">
            Add product photos and videos. Social video links are displayed
            using their official players.
          </p>
        </div>

        <ProductMediaUpload
          mediaType={media.mediaType}
          onMediaTypeChange={media.setMediaType}
          inputRef={media.inputRef}
          videoUrl={media.videoUrl}
          onVideoUrlChange={media.setVideoUrl}
          onAddFiles={media.addFiles}
          onAddVideoLink={media.addVideoLink}
          disabled={media.busy}
        />

        <div className="my-5 border-t" />

        <ProductMediaGrid
          images={media.images}
          drafts={media.drafts}
          busy={media.busy}
          uploadingIndex={media.uploadingIndex}
          progress={media.progress}
          onRemoveExisting={(id) => void media.removeExisting(id)}
          onRemoveDraft={media.removeDraft}
        />

        <div className="mt-5 flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            {media.drafts.length
              ? `${media.drafts.length} new item(s) ready to save`
              : "Changes are saved when you select Save media."}
          </p>
          <div className="flex gap-2 sm:ml-auto">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={media.busy || !media.drafts.length}
              onClick={media.clearDrafts}
            >
              Clear new
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={media.busy || !media.drafts.length}
              onClick={() => void media.save()}
            >
              <CloudUpload className="size-4" />
              {media.busy ? "Saving..." : "Save media"}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
