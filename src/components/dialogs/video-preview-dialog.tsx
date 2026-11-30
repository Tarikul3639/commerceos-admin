"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface VideoPreviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  src?: string | null
  title: string
  embed?: boolean
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  controls?: boolean
  poster?: string
}

/**
 * Reusable video preview dialog for direct video URLs and provider embeds.
 */
export function VideoPreviewDialog({
  open,
  onOpenChange,
  src,
  title,
  embed = false,
  autoPlay = false,
  muted = false,
  loop = false,
  controls = true,
  poster,
}: VideoPreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(92vw,960px)] max-w-none gap-3 p-3 sm:p-5">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
          {src &&
            (embed ? (
              <iframe
                src={src}
                title={title}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="size-full border-0"
              />
            ) : (
              <video
                src={src}
                title={title}
                poster={poster}
                controls={controls}
                autoPlay={open && autoPlay}
                muted={muted}
                loop={loop}
                playsInline
                preload="metadata"
                className="size-full object-contain"
              />
            ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
