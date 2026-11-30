import { baseApi } from "@/lib/api/base-api"

export type DocumentType =
  | "INVOICE"
  | "PACKING_SLIP"
  | "SHIPPING_LABEL"
  | "DELIVERY_SLIP"
  | "PAYMENT_RECEIPT"
  | "RETURN_SLIP"
  | "REFUND_RECEIPT"

export type DocumentStatus = "GENERATING" | "GENERATED" | "FAILED"

export interface OrderDocument {
  id: string
  documentNumber: string
  type: DocumentType
  status: DocumentStatus
  version: number
  fileName: string | null
  mimeType: string | null
  fileSize: string | null
  errorMessage: string | null
  generatedAt: string | null
  createdAt: string
}

export interface DocumentListItem extends OrderDocument {
  order: {
    id: string
    orderNumber: string
    customer: { name: string; email: string; phone: string | null } | null
  }
  payment: { id: string; type: string } | null
  orderReturn: { id: string; returnNo: string } | null
}

export interface DocumentsQuery {
  page: number
  limit: number
  search?: string
}

export interface DocumentsResponse {
  data: DocumentListItem[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

export const documentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDocuments: builder.query<DocumentsResponse, DocumentsQuery>({
      query: (params) => ({ url: "/documents", method: "GET", params }),
      providesTags: [{ type: "Document" as const, id: "LIST" }],
    }),
    getOrderDocuments: builder.query<
      (OrderDocument & { paymentId: string | null })[],
      string
    >({
      query: (orderId) => ({
        url: `/documents/orders/${orderId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, orderId) => [
        { type: "Document" as const, id: orderId },
      ],
    }),
    generateOrderDocument: builder.mutation<
      OrderDocument,
      {
        orderId: string
        type: DocumentType
        paymentId?: string
        orderReturnId?: string
      }
    >({
      query: ({ orderId, ...body }) => ({
        url: `/documents/orders/${orderId}/generate`,
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { orderId }) => [
        { type: "Document" as const, id: orderId },
        { type: "Document" as const, id: "LIST" },
        { type: "Order" as const, id: orderId },
      ],
    }),
  }),
})

export const {
  useGetDocumentsQuery,
  useGetOrderDocumentsQuery,
  useGenerateOrderDocumentMutation,
} = documentsApi
