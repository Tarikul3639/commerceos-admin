export type CheckoutStatus =
  "PAYMENT_PENDING" | "COMPLETED" | "EXPIRED" | "CANCELLED"
export type CheckoutPaymentMethod = "CASH" | "CARD"

export interface CheckoutSummary {
  total: number
  expired: number
  cancelled: number
  recoverySent: number
  recoveryPending: number
  abandonedValue: string
  currency: string
}

export interface AbandonedCheckout {
  id: string
  status: CheckoutStatus
  paymentMethod: CheckoutPaymentMethod
  paymentProvider: string
  subtotal: string
  promoDiscount: string
  discount: string
  discountCode: string | null
  shippingFee: string
  tax: string
  total: string
  currency: string
  sessionId: string | null
  expiresAt: string
  expiredAt: string | null
  recoveryEmailSentAt: string | null
  createdAt: string
  customer: { id: string; name: string; email: string; phone: string | null }
  order: { id: string; orderNumber: string } | null
}

export interface CheckoutQuery {
  page?: number
  limit?: number
  search?: string
  status?: CheckoutStatus
}

export interface CheckoutListResponse {
  data: AbandonedCheckout[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

export interface CheckoutDetail extends AbandonedCheckout {
  shippingRecipientName: string
  shippingPhone: string
  shippingAddressLine: string
  shippingArea: string
  shippingDistrictCity: string
  shippingPostalCode: string | null
  shippingCountry: string
  refundId: string | null
  refundedAt: string | null
  reservation: {
    items: Array<{
      id: string
      productName: string
      quantity: number
      unitPrice: string
      variantSku: string | null
    }>
  }
  discountUsage: { status: string; amount: string } | null
}
