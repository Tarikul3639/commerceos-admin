"use client"

import { useState } from "react"
import { Play, Video as VideoIcon } from "lucide-react"

import { VideoPreviewDialog } from "@/components/dialogs"
import { cn } from "@/lib/utils"

interface Props {
  src?: string | null
  title: string
  embed?: boolean
  thumbnail?: boolean
  controls?: boolean
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  poster?: string
  className?: string
  previewable?: boolean
}

export function MediaVideo({
  src,
  title,
  embed = false,
  thumbnail = false,
  controls = true,
  autoPlay = false,
  muted = false,
  loop = false,
  poster,
  className,
  previewable = false,
}: Props) {
  const [previewOpen, setPreviewOpen] = useState(false)

  if (previewable) {
    return (
      <>
        <button
          type="button"
          onClick={() => src && setPreviewOpen(true)}
          disabled={!src}
          aria-label={`Preview ${title}`}
          className={cn(
            "group/video relative flex size-full items-center justify-center overflow-hidden bg-muted",
            src && "cursor-pointer",
            className
          )}
        >
          {src && !embed ? (
            <video
              src={src}
              muted
              playsInline
              preload="metadata"
              className="size-full object-cover"
            />
          ) : (
            <VideoIcon className="size-8 text-muted-foreground" />
          )}
          {src && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover/video:bg-black/40">
              <span className="flex size-11 items-center justify-center rounded-full bg-black/70 text-white transition-transform group-hover/video:scale-110">
                <Play className="ml-0.5 size-5 fill-current" />
              </span>
            </span>
          )}
        </button>

        <VideoPreviewDialog
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          src={src}
          title={title}
          embed={embed}
          controls={controls}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          poster={poster}
        />
      </>
    )
  }

  if (!src) {
    return (
      <div
        className={cn(
          "flex size-full items-center justify-center bg-muted text-muted-foreground",
          className
        )}
      >
        <VideoIcon className="size-8" />
      </div>
    )
  }

  if (embed) {
    return (
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={cn("size-full border-0", className)}
      />
    )
  }

  return (
    <video
      src={src}
      title={title}
      poster={poster}
      controls={!thumbnail && controls}
      autoPlay={!thumbnail && autoPlay}
      muted={muted || thumbnail}
      loop={loop}
      playsInline
      preload={thumbnail ? "metadata" : "auto"}
      className={cn(
        "size-full object-contain",
        thumbnail && "object-cover",
        className
      )}
    />
  )
}
