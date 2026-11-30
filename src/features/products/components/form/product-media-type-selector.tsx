"use client"

import { Image as ImageIcon, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ProductMediaType } from "../../types/product-image.types"

interface Props {
  value: ProductMediaType
  onChange: (value: ProductMediaType) => void
  disabled?: boolean
}

export function ProductMediaTypeSelector({ value, onChange, disabled }: Props) {
  return (
    <div className="inline-flex rounded-lg bg-muted p-1">
      <Button
        type="button"
        size="sm"
        variant={value === "IMAGE" ? "default" : "ghost"}
        onClick={() => onChange("IMAGE")}
        disabled={disabled}
        aria-pressed={value === "IMAGE"}
      >
        <ImageIcon className="size-4" />
        Images
      </Button>
      <Button
        type="button"
        size="sm"
        variant={value === "VIDEO" ? "default" : "ghost"}
        onClick={() => onChange("VIDEO")}
        disabled={disabled}
        aria-pressed={value === "VIDEO"}
      >
        <Video className="size-4" />
        Videos
      </Button>
    </div>
  )
}
