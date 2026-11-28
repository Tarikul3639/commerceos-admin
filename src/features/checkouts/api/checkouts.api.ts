import { baseApi } from "@/lib/api/base-api"

import type {
  CheckoutDetail,
  CheckoutListResponse,
  CheckoutQuery,
  CheckoutSummary,
} from "../types/checkout.types"

export const checkoutsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAbandonedCheckoutSummary: builder.query<CheckoutSummary, void>({
      query: () => ({ url: "/checkouts/summary", method: "GET" }),
      providesTags: [{ type: "Checkout", id: "SUMMARY" }],
    }),
    getAbandonedCheckouts: builder.query<
      CheckoutListResponse,
      CheckoutQuery | void
    >({
      query: (params) => ({
        url: "/checkouts",
        method: "GET",
        ...(params && { params }),
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Checkout" as const,
                id,
              })),
              { type: "Checkout" as const, id: "LIST" },
            ]
          : [{ type: "Checkout" as const, id: "LIST" }],
    }),
    getAbandonedCheckout: builder.query<CheckoutDetail, string>({
      query: (id) => ({ url: `/checkouts/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: "Checkout", id }],
    }),
    sendCheckoutRecoveryEmail: builder.mutation<
      { sent: boolean; sentAt: string },
      string
    >({
      query: (id) => ({
        url: `/checkouts/${id}/recovery-email`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Checkout", id },
        { type: "Checkout", id: "LIST" },
        { type: "Checkout", id: "SUMMARY" },
      ],
    }),
  }),
})

export const {
  useGetAbandonedCheckoutSummaryQuery,
  useGetAbandonedCheckoutsQuery,
  useGetAbandonedCheckoutQuery,
  useSendCheckoutRecoveryEmailMutation,
} = checkoutsApi
