"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { useWatch, type UseFormReturn } from "react-hook-form"
import {
  LoaderCircle,
  Monitor,
  Smartphone,
  Upload,
  Video,
  X,
} from "lucide-react"
import { toast } from "sonner"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCloudinaryUpload } from "@/hooks/use-cloudinary-upload"
import { getErrorMessage } from "@/lib/utils/error"

import { BannerMediaType } from "../../types/banners.types"
import type { BannerFormValues } from "../../schemas/banner.schema"

interface BannerMediaSectionProps {
  form: UseFormReturn<BannerFormValues>
  onUploadingChange: (isUploading: boolean) => void
}

type ImageTarget = "desktop" | "mobile"

const IMAGE_LIMIT = 10 * 1024 * 1024
const VIDEO_LIMIT = 100 * 1024 * 1024

/** Handles responsive image assets, YouTube URLs, and uploaded video assets. */
export function BannerMediaSection({
  form,
  onUploadingChange,
}: BannerMediaSectionProps) {
  const desktopInput = useRef<HTMLInputElement>(null)
  const mobileInput = useRef<HTMLInputElement>(null)
  const videoInput = useRef<HTMLInputElement>(null)
  const [uploadingTarget, setUploadingTarget] = useState<
    ImageTarget | "video" | null
  >(null)
  const { upload, isUploading, progress, error } = useCloudinaryUpload()
  const mediaType = useWatch({ control: form.control, name: "mediaType" })
  const imageUrl = useWatch({ control: form.control, name: "imageUrl" })
  const mobileImageUrl = useWatch({
    control: form.control,
    name: "mobileImageUrl",
  })
  const videoUrl = useWatch({ control: form.control, name: "videoUrl" })
  const busy = isUploading || uploadingTarget !== null
  const youtubeEmbedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null

  const setField = (name: keyof BannerFormValues, value: string) => {
    form.setValue(name, value as never, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  const handleImage = async (target: ImageTarget, file?: File) => {
    if (!file || busy) return
    if (!file.type.startsWith("image/") || file.size > IMAGE_LIMIT) {
      toast.error("Choose an image file up to 10 MB")
      return
    }

    setUploadingTarget(target)
    onUploadingChange(true)
    try {
      const result = await upload(file, { folder: "banners" })
      if (target === "desktop") {
        setField("imageUrl", result.secure_url)
        setField("imagePublicId", result.public_id)
      } else {
        setField("mobileImageUrl", result.secure_url)
        setField("mobileImagePublicId", result.public_id)
      }
      toast.success(
        target === "desktop"
          ? "Desktop image uploaded"
          : "Mobile image uploaded"
      )
    } catch (uploadError) {
      toast.error("Failed to upload banner image", {
        description: getErrorMessage(uploadError),
      })
    } finally {
      setUploadingTarget(null)
      onUploadingChange(false)
    }
  }

  const handleVideo = async (file?: File) => {
    if (!file || busy) return
    if (
      !["video/mp4", "video/webm"].includes(file.type) ||
      file.size > VIDEO_LIMIT
    ) {
      toast.error("Choose an MP4 or WebM video up to 100 MB")
      return
    }

    setUploadingTarget("video")
    onUploadingChange(true)
    try {
      const result = await upload(file, { folder: "banners" })
      setField("videoUrl", result.secure_url)
      setField("videoPublicId", result.public_id)
      toast.success("Banner video uploaded")
    } catch (uploadError) {
      toast.error("Failed to upload banner video", {
        description: getErrorMessage(uploadError),
      })
    } finally {
      setUploadingTarget(null)
      onUploadingChange(false)
    }
  }

  const changeMediaType = (value: BannerMediaType) => {
    form.setValue("mediaType", value, {
      shouldDirty: true,
      shouldValidate: true,
    })
    if (value === BannerMediaType.IMAGE) {
      setField("videoUrl", "")
      setField("videoPublicId", "")
    } else {
      setField("imageUrl", "")
      setField("imagePublicId", "")
      setField("mobileImageUrl", "")
      setField("mobileImagePublicId", "")
    }
  }

  const removeImage = (target: ImageTarget) => {
    if (target === "desktop") {
      setField("imageUrl", "")
      setField("imagePublicId", "")
    } else {
      setField("mobileImageUrl", "")
      setField("mobileImagePublicId", "")
    }
  }

  const removeVideo = () => {
    setField("videoUrl", "")
    setField("videoPublicId", "")
  }

  return (
    <div className="space-y-4">
      <Field>
        <FieldLabel>Media type</FieldLabel>
        <Select
          value={mediaType}
          onValueChange={(value) => changeMediaType(value as BannerMediaType)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={BannerMediaType.IMAGE}>Image banner</SelectItem>
            <SelectItem value={BannerMediaType.VIDEO}>Video banner</SelectItem>
          </SelectContent>
        </Select>
        <FieldDescription>
          Use responsive desktop/mobile images, a YouTube link, or an uploaded
          video.
        </FieldDescription>
      </Field>

      {mediaType === BannerMediaType.IMAGE ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              target: "desktop" as const,
              label: "Desktop image",
              url: imageUrl,
              input: desktopInput,
              required: true,
            },
            {
              target: "mobile" as const,
              label: "Mobile image",
              url: mobileImageUrl,
              input: mobileInput,
              required: false,
            },
          ].map(({ target, label, url, input, required }) => (
            <div key={target} className="min-w-0 space-y-3 border p-4">
              <div className="flex items-center gap-2">
                {target === "desktop" ? (
                  <Monitor className="size-4" />
                ) : (
                  <Smartphone className="size-4" />
                )}
                <span className="text-sm font-medium">{label}</span>
                {required && (
                  <span className="ml-auto text-xs text-destructive">
                    Required
                  </span>
                )}
              </div>
              <input
                ref={input}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif"
                className="hidden"
                disabled={busy}
                onChange={(event) => {
                  void handleImage(target, event.currentTarget.files?.[0])
                  event.currentTarget.value = ""
                }}
              />
              {url ? (
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={url}
                    alt={label}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(target)}
                    disabled={busy}
                    aria-label={`Remove ${label}`}
                    className="absolute top-2 right-2 z-10 flex size-8 items-center justify-center bg-black/70 text-white"
                  >
                    <X className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => input.current?.click()}
                    disabled={busy}
                    className="absolute inset-x-0 bottom-0 bg-black/65 p-2 text-sm text-white"
                  >
                    Replace image
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => input.current?.click()}
                  disabled={busy}
                  className="flex aspect-video w-full flex-col items-center justify-center gap-2 border border-dashed bg-muted/20 text-sm text-muted-foreground"
                >
                  {uploadingTarget === target ? (
                    <LoaderCircle className="size-5 animate-spin" />
                  ) : (
                    <Upload className="size-5" />
                  )}
                  Select {label.toLowerCase()}
                  <span className="text-xs">Maximum 10 MB</span>
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <Field>
            <FieldLabel htmlFor="banner-video-url">
              YouTube or direct video URL
            </FieldLabel>
            <Input
              id="banner-video-url"
              value={videoUrl}
              onChange={(event) => {
                setField("videoUrl", event.target.value)
                setField("videoPublicId", "")
              }}
              placeholder="https://youtu.be/... or paste a video URL"
            />
            <FieldDescription>
              Paste a YouTube watch/share/Shorts link, or upload an MP4/WebM
              file below.
            </FieldDescription>
            {form.formState.errors.videoUrl && (
              <FieldError>{form.formState.errors.videoUrl.message}</FieldError>
            )}
          </Field>
          <input
            ref={videoInput}
            type="file"
            accept="video/mp4,video/webm"
            className="hidden"
            disabled={busy}
            onChange={(event) => {
              void handleVideo(event.currentTarget.files?.[0])
              event.currentTarget.value = ""
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => videoInput.current?.click()}
              disabled={busy}
              className="inline-flex h-10 items-center gap-2 border px-4 text-sm font-medium hover:bg-muted disabled:opacity-50"
            >
              {uploadingTarget === "video" ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <Video className="size-4" />
              )}
              Upload video (max 100 MB)
            </button>
            {videoUrl && (
              <button
                type="button"
                onClick={removeVideo}
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 px-3 text-sm text-destructive"
              >
                <X className="size-4" />
                Clear video
              </button>
            )}
          </div>
          {uploadingTarget === "video" && (
            <div className="space-y-1">
              <Progress value={progress} />
              <p className="text-xs text-muted-foreground">
                Uploading video: {progress}%
              </p>
            </div>
          )}
          {videoUrl && (
            <div className="overflow-hidden bg-black">
              {youtubeEmbedUrl ? (
                <div className="aspect-video">
                  <iframe
                    src={youtubeEmbedUrl}
                    title="Banner YouTube preview"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="size-full"
                  />
                </div>
              ) : (
                <video
                  src={videoUrl}
                  controls
                  muted
                  playsInline
                  className="aspect-video w-full"
                />
              )}
            </div>
          )}
        </div>
      )}
      {error && <FieldError>{error}</FieldError>}
    </div>
  )
}

/** Converts supported YouTube watch, share, Shorts, and embed URLs to an iframe URL. */
function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, "").replace(/^m\./, "")
    let id: string | null = null

    if (host === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] ?? null
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname === "/watch") {
        id = parsed.searchParams.get("v")
      } else {
        const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)
        id = match?.[1] ?? null
      }
    }

    return id && /^[\w-]{11}$/.test(id)
      ? `https://www.youtube-nocookie.com/embed/${id}`
      : null
  } catch {
    return null
  }
}
