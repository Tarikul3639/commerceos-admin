import { baseApi } from "@/lib/api/base-api"
import type {
  WishlistQueryParams,
  WishlistsResponse,
} from "../types/wishlist.types"

export const wishlistsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getWishlists: builder.query<WishlistsResponse, WishlistQueryParams | void>({
      query: (params) => ({
        url: "/admin/wishlists",
        method: "GET",
        ...(params && { params }),
      }),
    }),
    getWishlistsSummary: builder.query<Record<string, number | string>, void>({
      query: () => ({ url: "/admin/wishlists/summary", method: "GET" }),
      providesTags: [
        { type: "WishlistSummary" as const },
        { type: "Wishlist" as const, id: "LIST" },
      ],
    }),
  }),
})

export const { useGetWishlistsQuery, useGetWishlistsSummaryQuery } =
  wishlistsApi
