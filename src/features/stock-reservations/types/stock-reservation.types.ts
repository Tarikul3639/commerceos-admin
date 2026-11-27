import type { PaginatedResponse } from "@/types/pagination"

export const stockReservationStatuses = [
  "ACTIVE",
  "CONSUMED",
  "EXPIRED",
  "RELEASED",
] as const

export type StockReservationStatus = (typeof stockReservationStatuses)[number]

export interface StockReservationItem {
  id: string
  quantity: number
  productName: string
  unitPrice: string | number
  variantSku: string | null
  variantOptions: unknown
  productId: string
  variantId: string | null
}

export interface StockReservation {
  id: string
  status: StockReservationStatus
  expiresAt: string
  consumedAt: string | null
  releasedAt: string | null
  customerId: string
  customer: { id: string; name: string; email: string }
  order: { id: string; orderNumber: string } | null
  items: StockReservationItem[]
  createdAt: string
  updatedAt: string
}

export interface StockReservationQuery {
  page?: number
  limit?: number
  search?: string
  status?: StockReservationStatus
}

export type StockReservationsResponse = PaginatedResponse<StockReservation>
