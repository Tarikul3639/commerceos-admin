"use client"

import { useEffect, useRef, useState } from "react"
import { v4 as uuidv4 } from "uuid"
import { toast } from "sonner"

import {
  useAddProductImageMutation,
  useDeleteProductImageMutation,
  useGetProductImagesQuery,
} from "../api/product-image-api"
import type {
  ProductImage,
  ProductImageRequest,
  ProductMediaType,
} from "../types/product-image.types"
import { isSupportedVideoUrl } from "../utils/product-media.utils"
import { useCloudinaryUpload } from "@/hooks/use-cloudinary-upload"
import { getErrorMessage } from "@/lib/utils/error"

export interface ProductMediaDraft {
  id: string
  mediaType: ProductMediaType
  file?: File
  url?: string
  preview: string
}

export function useProductMedia(productId: string) {
  const inputRef = useRef<HTMLInputElement>(null)
  const draftsRef = useRef<ProductMediaDraft[]>([])
  const [mediaType, setMediaType] = useState<ProductMediaType>("IMAGE")
  const [drafts, setDrafts] = useState<ProductMediaDraft[]>([])
  const [videoUrl, setVideoUrl] = useState("")
  const [uploadingIndex, setUploadingIndex] = useState(0)
  const { upload, isUploading, progress } = useCloudinaryUpload()
  const {
    data: images = [],
    isLoading,
    isError,
    refetch,
  } = useGetProductImagesQuery(productId)
  const [addMedia, { isLoading: isSaving }] = useAddProductImageMutation()
  const [deleteMedia, { isLoading: isDeleting }] =
    useDeleteProductImageMutation()

  const busy = isSaving || isDeleting || isUploading || uploadingIndex > 0

  useEffect(() => {
    draftsRef.current = drafts
  }, [drafts])

  useEffect(
    () => () => {
      draftsRef.current.forEach((item) => {
        if (item.file) URL.revokeObjectURL(item.preview)
      })
    },
    []
  )

  const addFiles = (files: File[]) => {
    if (busy) return

    const valid = files.filter((file) =>
      mediaType === "IMAGE"
        ? file.type.startsWith("image/")
        : ["video/mp4", "video/webm"].includes(file.type)
    )

    if (valid.length !== files.length) {
      toast.error("Unsupported files", {
        description: "Choose image files or MP4/WebM videos.",
      })
    }

    setDrafts((current) => [
      ...current,
      ...valid.map((file) => ({
        id: uuidv4(),
        mediaType,
        file,
        preview: URL.createObjectURL(file),
      })),
    ])
  }

  const addVideoLink = () => {
    const url = videoUrl.trim()
    if (!isSupportedVideoUrl(url)) {
      toast.error("Unsupported video URL", {
        description:
          "Use a public YouTube, Facebook, TikTok video link or a direct MP4/WebM URL.",
      })
      return
    }

    setDrafts((current) => [
      ...current,
      { id: uuidv4(), mediaType: "VIDEO", url, preview: url },
    ])
    setVideoUrl("")
  }

  const removeDraft = (id: string) => {
    setDrafts((current) => {
      const target = current.find((item) => item.id === id)
      if (target?.file) URL.revokeObjectURL(target.preview)
      return current.filter((item) => item.id !== id)
    })
  }

  const clearDrafts = () => {
    drafts.forEach((item) => {
      if (item.file) URL.revokeObjectURL(item.preview)
    })
    setDrafts([])
  }

  const save = async () => {
    if (busy || !drafts.length) return

    const payload: ProductImageRequest[] = []

    try {
      for (let index = 0; index < drafts.length; index++) {
        const draft = drafts[index]
        setUploadingIndex(index + 1)

        if (draft.mediaType === "IMAGE" && draft.file) {
          const uploaded = await upload(draft.file, { folder: "products" })
          payload.push({
            mediaType: "IMAGE",
            imageUrl: uploaded.secure_url,
            publicId: uploaded.public_id,
            videoUrl: null,
            videoPublicId: null,
            sortOrder: images.length + index,
          })
        } else if (draft.file) {
          const uploaded = await upload(draft.file, { folder: "products" })
          payload.push({
            mediaType: "VIDEO",
            imageUrl: null,
            publicId: null,
            videoUrl: uploaded.secure_url,
            videoPublicId: uploaded.public_id,
            sortOrder: images.length + index,
          })
        } else {
          payload.push({
            mediaType: "VIDEO",
            imageUrl: null,
            publicId: null,
            videoUrl: draft.url ?? null,
            videoPublicId: null,
            sortOrder: images.length + index,
          })
        }
      }

      await addMedia({ productId, data: { images: payload } }).unwrap()
      clearDrafts()
      toast.success("Product media saved")
    } catch (error) {
      toast.error("Failed to save product media", {
        description: getErrorMessage(error),
      })
    } finally {
      setUploadingIndex(0)
    }
  }

  const removeExisting = async (imageId: string) => {
    try {
      await deleteMedia({ productId, imageId }).unwrap()
      toast.success("Media deleted")
    } catch (error) {
      toast.error("Failed to delete media", {
        description: getErrorMessage(error),
      })
      refetch()
    }
  }

  return {
    inputRef,
    mediaType,
    setMediaType,
    drafts,
    videoUrl,
    setVideoUrl,
    uploadingIndex,
    progress,
    busy,
    images: images as ProductImage[],
    isLoading,
    isError,
    refetch,
    addFiles,
    addVideoLink,
    removeDraft,
    clearDrafts,
    save,
    removeExisting,
  }
}
