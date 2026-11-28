export type OrderReturnStatus =
  "PENDING" | "APPROVED" | "PARTIALLY_PAID" | "REJECTED" | "COMPLETED"

export interface OrderReturnItem {
  id: string
  quantity: number
  reason: string | null
  orderItemId: string
  orderItem: {
    id: string
    quantity: number
    unitPrice: string
    subtotal: string
    productName: string
    variantId: string | null
    variantSku: string | null
    variantColor: string | null
    variantSize: string | null
    product: { id: string; name: string }
  }
  createdAt: string
  updatedAt: string
}

export interface OrderReturnUser {
  id: string
  name: string
  email: string
}

export interface OrderReturnPayment {
  id: string
  amount: string
  currency: string
  method: string
  provider: string
  status: string
  type: string
  transactionId: string | null
  notes: string | null
  originalPaymentId: string | null
  createdAt: string
}

export interface OrderReturnOrderItem {
  id: string
  quantity: number
  unitPrice: string
  subtotal: string
  productName: string
  variantSku: string | null
  variantColor: string | null
  variantSize: string | null
}

export interface OrderReturnOrder {
  id: string
  orderNumber: string
  status: string
  paymentStatus: string
  subtotal: string
  discount: string
  promoDiscount: string
  shippingFee: string
  discountCode: string | null
  tax: string
  total: string
  shippingRecipientName: string | null
  shippingPhone: string | null
  shippingAddressLine: string | null
  shippingArea: string | null
  shippingDistrictCity: string | null
  shippingPostalCode: string | null
  shippingCountry: string | null
  customer: { id: string; name: string; email: string; phone: string | null }
  payments: OrderReturnPayment[]
  items: OrderReturnOrderItem[]
  createdAt: string
  updatedAt: string
}

export interface OrderReturn {
  id: string
  returnNo: string
  status: OrderReturnStatus
  reason: string | null
  rejectionReason: string | null
  order: OrderReturnOrder
  items: OrderReturnItem[]
  createdBy: OrderReturnUser
  approvedBy: OrderReturnUser | null
  approvedAt: string | null
  rejectedBy: OrderReturnUser | null
  rejectedAt: string | null
  completedBy: OrderReturnUser | null
  completedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface OrderReturnQueryParams {
  page?: number
  limit?: number
  search?: string
  status?: OrderReturnStatus
}

export interface OrderReturnsResponse {
  data: OrderReturn[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}
