"use client"

import Image, { type ImageProps } from "next/image"
import { useImageViewer } from "@/components/image-viewer"
import { cn } from "@/lib/utils"

type Props = Omit<ImageProps, "onClick"> & {
  viewerImages?: string[]
  viewerAlt?: string
  viewerIndex?: number
  disableViewer?: boolean
}

export function MediaImage({
  viewerImages,
  viewerAlt,
  viewerIndex = 0,
  disableViewer = false,
  className,
  alt,
  ...props
}: Props) {
  const { open } = useImageViewer()
  const canOpen = !disableViewer && Boolean(props.src)

  return (
    <Image
      {...props}
      alt={alt}
      className={cn(className, canOpen && "cursor-zoom-in")}
      onClick={
        canOpen
          ? () =>
              open(
                (viewerImages?.length ? viewerImages : [String(props.src)]).map(
                  (src) => ({ src, alt: viewerAlt ?? alt })
                ),
                viewerIndex
              )
          : undefined
      }
    />
  )
}
