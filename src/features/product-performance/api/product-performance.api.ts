import { baseApi } from "@/lib/api/base-api"

import type {
  ProductPerformanceQuery,
  ProductPerformanceResponse,
} from "../types/product-performance.types"

export const productPerformanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductPerformance: builder.query<
      ProductPerformanceResponse,
      ProductPerformanceQuery
    >({
      query: (params) => ({
        url: "/analytics/product-performance",
        params,
      }),
      providesTags: ["Analytics"],
    }),
  }),
})

export const { useGetProductPerformanceQuery } = productPerformanceApi
