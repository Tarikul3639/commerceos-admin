import { baseApi } from "@/lib/api/base-api"
import type {
  AISettings,
  UpdateAISettingsRequest,
} from "../types/ai-settings.types"

export const aiSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAISettings: builder.query<AISettings, void>({
      query: () => "/settings/ai",
      providesTags: ["AISettings"],
    }),
    updateAISettings: builder.mutation<AISettings, UpdateAISettingsRequest>({
      query: (body) => ({ url: "/settings/ai", method: "PATCH", body }),
      invalidatesTags: ["AISettings"],
    }),
  }),
})

export const { useGetAISettingsQuery, useUpdateAISettingsMutation } =
  aiSettingsApi
