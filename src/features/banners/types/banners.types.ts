import type { PaginatedResponse } from "@/types/pagination"

export enum BannerMediaType {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
}

export enum BannerType {
  PROMOTION = "PROMOTION",
  OFFER = "OFFER",
  PRODUCT = "PRODUCT",
  CATEGORY = "CATEGORY",
  CUSTOM = "CUSTOM",
}

export enum BannerPosition {
  HOME_TOP = "HOME_TOP",
  HOME_MIDDLE = "HOME_MIDDLE",
  HOME_BOTTOM = "HOME_BOTTOM",
  CATEGORY_TOP = "CATEGORY_TOP",
  CATEGORY_MIDDLE = "CATEGORY_MIDDLE",
  SHOP_TOP = "SHOP_TOP",
  SHOP_MIDDLE = "SHOP_MIDDLE",
  PRODUCT_TOP = "PRODUCT_TOP",
  PRODUCT_MIDDLE = "PRODUCT_MIDDLE",
  BRAND_TOP = "BRAND_TOP",
  CART_TOP = "CART_TOP",
  WISHLIST_TOP = "WISHLIST_TOP",
  SEARCH_TOP = "SEARCH_TOP",
}

export function getBannerPositionLabel(position: BannerPosition): string {
  const labels: Record<BannerPosition, string> = {
    [BannerPosition.HOME_TOP]: "Home Page — Top",
    [BannerPosition.HOME_MIDDLE]: "Home Page — Middle",
    [BannerPosition.HOME_BOTTOM]: "Home Page — Bottom",
    [BannerPosition.CATEGORY_TOP]: "Categories Page — Top",
    [BannerPosition.CATEGORY_MIDDLE]: "Categories Page — Middle",
    [BannerPosition.SHOP_TOP]: "Shop Page — Top",
    [BannerPosition.SHOP_MIDDLE]: "Shop Page — Middle",
    [BannerPosition.PRODUCT_TOP]: "Product Details — Top",
    [BannerPosition.PRODUCT_MIDDLE]: "Product Details — Middle",
    [BannerPosition.BRAND_TOP]: "Brands Page — Top",
    [BannerPosition.CART_TOP]: "Cart Page — Top",
    [BannerPosition.WISHLIST_TOP]: "Wishlist Page — Top",
    [BannerPosition.SEARCH_TOP]: "Search Results — Top",
  }

  return labels[position]
}

export type BannerActor = {
  id: string
  name: string
  email: string
}

export type Banner = {
  id: string
  title: string | null
  mediaType: BannerMediaType
  imageUrl: string | null
  imagePublicId: string | null
  mobileImageUrl: string | null
  mobileImagePublicId: string | null
  videoUrl: string | null
  videoPublicId: string | null
  type: BannerType
  position: BannerPosition
  link: string | null
  openInNewTab: boolean
  sortOrder: number
  isActive: boolean
  startAt: string | null
  endAt: string | null
  createdById: string | null
  updatedById: string | null
  createdBy: BannerActor | null
  updatedBy: BannerActor | null
  createdAt: string
  updatedAt: string
}

export type BannersResponse = PaginatedResponse<Banner>

export type CreateBanner = {
  title?: string
  mediaType: BannerMediaType
  imageUrl?: string | null
  imagePublicId?: string | null
  mobileImageUrl?: string | null
  mobileImagePublicId?: string | null
  videoUrl?: string | null
  videoPublicId?: string | null
  type: BannerType
  position: BannerPosition
  link?: string
  openInNewTab?: boolean
  sortOrder?: number
  isActive?: boolean
  startAt?: string
  endAt?: string
}

export type UpdateBanner = {
  title?: string | null
  mediaType?: BannerMediaType
  imageUrl?: string | null
  imagePublicId?: string | null
  mobileImageUrl?: string | null
  mobileImagePublicId?: string | null
  videoUrl?: string | null
  videoPublicId?: string | null
  type?: BannerType
  position?: BannerPosition
  link?: string | null
  openInNewTab?: boolean
  sortOrder?: number
  isActive?: boolean
  startAt?: string | null
  endAt?: string | null
}

export type BannerQueryParams = {
  page?: number
  limit?: number
  search?: string
  type?: BannerType
  position?: BannerPosition
  isActive?: boolean
}
