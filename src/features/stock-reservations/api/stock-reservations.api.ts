import { baseApi } from "@/lib/api/base-api"
import type {
  StockReservation,
  StockReservationQuery,
  StockReservationsResponse,
} from "../types/stock-reservation.types"

export const stockReservationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStockReservations: builder.query<
      StockReservationsResponse,
      StockReservationQuery | void
    >({
      query: (params) => ({
        url: "/stock-reservations",
        method: "GET",
        ...(params && { params }),
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "StockReservation" as const,
                id,
              })),
              { type: "StockReservation" as const, id: "LIST" },
            ]
          : [{ type: "StockReservation" as const, id: "LIST" }],
    }),
    releaseStockReservation: builder.mutation<boolean, string>({
      query: (id) => ({
        url: `/stock-reservations/${id}/release`,
        method: "POST",
      }),
      invalidatesTags: ["StockReservation", "Stock", "Dashboard"],
    }),
  }),
})

export const {
  useGetStockReservationsQuery,
  useReleaseStockReservationMutation,
} = stockReservationsApi
