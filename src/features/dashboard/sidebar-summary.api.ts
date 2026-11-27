import { baseApi } from "@/lib/api/base-api"

import type { SidebarSummary } from "./sidebar-summary.types"

export const sidebarSummaryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSidebarSummary: builder.query<SidebarSummary, void>({
      query: () => ({
        url: "/dashboard/sidebar-summary",
        method: "GET",
      }),
      providesTags: ["Dashboard", "Notification"],
      // Refresh counts periodically while the admin workspace remains open.
      keepUnusedDataFor: 30,
    }),
  }),
})

export const { useGetSidebarSummaryQuery } = sidebarSummaryApi
