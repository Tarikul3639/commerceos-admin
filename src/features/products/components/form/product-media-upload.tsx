"use client"

import type { ChangeEvent, DragEvent, RefObject } from "react"
import { Link2, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { ProductMediaType } from "../../types/product-image.types"
import { ProductMediaTypeSelector } from "./product-media-type-selector"

interface Props {
  mediaType: ProductMediaType
  onMediaTypeChange: (value: ProductMediaType) => void
  inputRef: RefObject<HTMLInputElement | null>
  videoUrl: string
  onVideoUrlChange: (value: string) => void
  onAddFiles: (files: File[]) => void
  onAddVideoLink: () => void
  disabled?: boolean
}

export function ProductMediaUpload({
  mediaType,
  onMediaTypeChange,
  inputRef,
  videoUrl,
  onVideoUrlChange,
  onAddFiles,
  onAddVideoLink,
  disabled,
}: Props) {
  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    onAddFiles(Array.from(event.currentTarget.files ?? []))
    event.currentTarget.value = ""
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!disabled) onAddFiles(Array.from(event.dataTransfer.files))
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Add product media</h3>
          <p className="text-xs text-muted-foreground">
            Upload files or add a supported video link.
          </p>
        </div>
        <ProductMediaTypeSelector
          value={mediaType}
          onChange={onMediaTypeChange}
          disabled={disabled}
        />
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={mediaType === "IMAGE" ? "image/*" : "video/mp4,video/webm"}
        multiple
        className="hidden"
        disabled={disabled}
        onChange={handleFiles}
      />

      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if ((event.key === "Enter" || event.key === " ") && !disabled) {
            event.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-5 py-6 text-center transition-colors hover:bg-muted/40 aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
      >
        <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-muted">
          <Upload className="size-5 text-muted-foreground" />
        </span>
        <p className="text-sm font-medium">
          Drop {mediaType === "IMAGE" ? "images" : "MP4/WebM videos"} here or{" "}
          <span className="text-primary">browse files</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {mediaType === "IMAGE"
            ? "You can select multiple images at once."
            : "Upload MP4/WebM files, or paste a public video link below."}
        </p>
      </div>

      {mediaType === "VIDEO" && (
        <div className="space-y-2">
          <label htmlFor="product-video-url" className="text-sm font-medium">
            Video URL
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="product-video-url"
              value={videoUrl}
              onChange={(event) => onVideoUrlChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault()
                  onAddVideoLink()
                }
              }}
              placeholder="Paste YouTube, Facebook, TikTok or MP4/WebM link"
              disabled={disabled}
              className="min-w-0"
            />
            <Button
              type="button"
              variant="outline"
              onClick={onAddVideoLink}
              disabled={disabled || !videoUrl.trim()}
            >
              <Link2 className="size-4" />
              Add video
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Public video links only. Private, age-restricted or
            embedding-disabled videos may not play.
          </p>
        </div>
      )}
    </section>
  )
}
