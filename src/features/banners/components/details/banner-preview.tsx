"use client"

import Image from "next/image"
import {
  ExternalLink,
  Image as ImageIcon,
  Monitor,
  Smartphone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

import { BannerMediaType, type Banner } from "../../types/banners.types"

interface BannerPreviewProps {
  banner: Pick<
    Banner,
    "title" | "mediaType" | "imageUrl" | "mobileImageUrl" | "videoUrl"
  >
}

/** Shows the configured image or video creative in the banner details view. */
export function BannerPreview({ banner }: BannerPreviewProps) {
  const { title, mediaType, imageUrl, mobileImageUrl, videoUrl } = banner

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="border-b px-5 py-4">
        <h2 className="text-sm font-semibold">Banner preview</h2>
        <p className="text-xs text-muted-foreground">
          Media currently served to storefront visitors.
        </p>
      </div>
      {mediaType === BannerMediaType.VIDEO ? (
        <div className="p-4 sm:p-5">
          {videoUrl ? (
            <VideoPreview url={videoUrl} />
          ) : (
            <EmptyPreview label="No video configured" />
          )}
        </div>
      ) : (
        <div className="grid gap-5 p-4 sm:p-5">
          <ImagePreview
            label="Desktop image"
            url={imageUrl}
            title={title}
            icon={<Monitor className="size-4" />}
          />
          <ImagePreview
            label="Mobile image"
            url={mobileImageUrl || imageUrl}
            title={title}
            icon={<Smartphone className="size-4" />}
            fallback={!mobileImageUrl}
          />
        </div>
      )}
    </Card>
  )
}

function VideoPreview({ url }: { url: string }) {
  const embedUrl = getYouTubeEmbedUrl(url)
  return embedUrl ? (
    <div className="aspect-video overflow-hidden bg-black">
      <iframe
        src={embedUrl}
        title="Banner YouTube preview"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="size-full"
      />
    </div>
  ) : (
    <video
      src={url}
      controls
      playsInline
      className="aspect-video w-full bg-black"
    />
  )
}

function ImagePreview({
  label,
  url,
  title,
  icon,
  fallback = false,
}: {
  label: string
  url: string | null
  title: string | null
  icon: React.ReactNode
  fallback?: boolean
}) {
  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="text-muted-foreground">{icon}</span>
        {label}
        {fallback && (
          <span className="text-xs font-normal text-muted-foreground">
            Uses desktop fallback
          </span>
        )}
      </div>
      {url ? (
        <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
          <Image
            src={url}
            alt={`${title || "Banner"} ${label.toLowerCase()} preview`}
            fill
            unoptimized
            className="object-cover"
          />
          <Button
            asChild
            size="icon"
            variant="secondary"
            className="absolute right-2 bottom-2 size-8"
            aria-label={`Open ${label.toLowerCase()}`}
          >
            <a href={url} target="_blank" rel="noreferrer">
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      ) : (
        <EmptyPreview label="No image uploaded" />
      )}
    </div>
  )
}

function EmptyPreview({ label }: { label: string }) {
  return (
    <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
      <ImageIcon className="mr-2 size-5" />
      {label}
    </div>
  )
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    let id: string | null = null
    if (parsed.hostname === "youtu.be") id = parsed.pathname.slice(1)
    else if (
      ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(
        parsed.hostname
      )
    ) {
      if (parsed.pathname === "/watch") id = parsed.searchParams.get("v")
      else if (/^\/(embed|shorts|live)\//.test(parsed.pathname))
        id = parsed.pathname.split("/")[2]
    }
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
  } catch {
    return null
  }
}
