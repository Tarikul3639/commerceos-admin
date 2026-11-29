export type OrderStatus =
  "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"
export type PaymentStatus =
  "PENDING" | "PAID" | "FAILED" | "REFUNDED" | "CANCELLED"

export interface OrderItem {
  id: string
  quantity: number
  unitPrice: string
  subtotal: string
  productId: string
  product: { id: string; name: string }
  variantId: string | null
  variantSku: string | null
  variantColor: string | null
  variantSize: string | null
  createdAt: string
  updatedAt: string
}

export interface OrderAddress {
  label: string
  recipientName: string
  phone: string
  addressLine: string
  area: string | null
  districtCity: string
  postalCode: string | null
  country: string
  isDefault: boolean
}

export interface OrderPayment {
  id: string
  amount: string
  currency: string
  method: string
  provider: string
  status: PaymentStatus
  type: string
  originalPaymentId: string | null
  transactionId: string | null
  notes: string | null
  createdAt: string
}

export interface Order {
  id: string
  orderNumber: string
  subtotal: string
  discount: string
  promoDiscount: string
  discountCode: string | null
  tax: string
  total: string
  paymentStatus: PaymentStatus
  status: OrderStatus
  cancellationReason: string | null
  shippingRecipientName: string | null
  shippingPhone: string | null
  shippingAddressLine: string | null
  shippingArea: string | null
  shippingDistrictCity: string | null
  shippingPostalCode: string | null
  shippingCountry: string | null
  customer: {
    id: string
    name: string
    email: string
    phone: string | null
    addresses: OrderAddress[]
  } | null
  user: { id: string; name: string; email: string } | null
  payments: OrderPayment[]
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

export interface OrderQueryParams {
  page?: number
  limit?: number
  search?: string
  status?: OrderStatus
  paymentStatus?: PaymentStatus
}

export interface OrdersResponse {
  data: Order[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

export interface UpdateOrderStatusRequest {
  status: Exclude<OrderStatus, "CANCELLED">
  reason?: string
}
export interface OrdersSummary {
  [key: string]: number | string
  total: number
  pending: number
  confirmed: number
  processing: number
  shipped: number
  delivered: number
  cancelled: number
  totalOrderValue: string
  todayOrders: number
  todayOrderValue: string
  monthOrders: number
  monthOrderValue: string
}
