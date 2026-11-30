export type ProductMediaType = "IMAGE" | "VIDEO"

export interface ProductImage {
  id: string
  mediaType: ProductMediaType
  imageUrl: string | null
  publicId: string | null
  videoUrl: string | null
  videoPublicId: string | null
  sortOrder: number
  productId: string
  createdAt: string
  updatedAt: string
}

export type ProductImageRequest = Pick<
  ProductImage,
  | "mediaType"
  | "imageUrl"
  | "publicId"
  | "videoUrl"
  | "videoPublicId"
  | "sortOrder"
>
