import { baseApi } from "@/lib/api/base-api"

import type {
  Payment,
  PaymentQueryParams,
  PaymentsResponse,
} from "../types/payment.types"

export const paymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPayments: builder.query<PaymentsResponse, PaymentQueryParams | void>({
      query: (params) => ({
        url: "/payments",
        method: "GET",
        ...(params && { params }),
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Payment" as const,
                id,
              })),
              { type: "Payment" as const, id: "LIST" },
            ]
          : [{ type: "Payment" as const, id: "LIST" }],
    }),
    getPayment: builder.query<Payment, string>({
      query: (id) => ({ url: `/payments/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: "Payment", id }],
    }),
    createRefund: builder.mutation<
      Payment,
      {
        paymentId: string
        amount: string
        cancellationReason: string
        notes?: string
      }
    >({
      query: ({ paymentId, amount, cancellationReason, notes }) => ({
        url: `/payments/${paymentId}/refunds`,
        method: "POST",
        body: { amount, cancellationReason, notes },
      }),
      invalidatesTags: ["Payment", "Order", "Dashboard", "Analytics"],
    }),
    getPaymentsSummary: builder.query<Record<string, number | string>, void>({
      query: () => ({ url: "/payments/summary", method: "GET" }),
      providesTags: [
        { type: "PaymentSummary" as const },
        { type: "Payment" as const, id: "LIST" },
      ],
    }),
  }),
})

export const {
  useGetPaymentsQuery,
  useGetPaymentQuery,
  useGetPaymentsSummaryQuery,
  useCreateRefundMutation,
} = paymentsApi
