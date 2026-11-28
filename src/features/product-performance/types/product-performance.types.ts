import type { AnalyticsQuery } from "@/features/analytics/types/analytics.types"

export interface ProductPerformanceItem {
  productId: string
  productName: string
  productImage: string | null
  wishlistUsers: number
  cartUsers: number
  cartQuantity: number
  orderedUsers: number
  orderedQuantity: number
  orderAmount: string
}

export interface ProductPerformanceResponse {
  items: ProductPerformanceItem[]
  total: number
  page: number
  pageSize: number
}

export interface ProductPerformanceQuery extends AnalyticsQuery {
  page?: number
  pageSize?: number
  search?: string
}
