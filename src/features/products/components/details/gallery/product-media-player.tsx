"use client"

import { MediaVideo } from "@/components/media"
import { getProductVideoEmbed } from "../../../utils/product-media.utils"

interface Props {
  url: string
  title: string
}

export function ProductMediaPlayer({ url, title }: Props) {
  const media = getProductVideoEmbed(url)

  if (!media) {
    return <MediaVideo title={title} />
  }

  if (media.kind === "video") {
    return (
      <MediaVideo src={media.src} title={title} autoPlay muted loop controls />
    )
  }

  return <MediaVideo src={media.src} title={title} embed />
}
