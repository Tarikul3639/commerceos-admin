import { baseApi } from "@/lib/api/base-api"
import type {
  AIAccessPolicy,
  UpdateAIAccessPolicyRequest,
} from "../types/ai-access.types"

export const aiAccessApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyAIAccess: builder.query<{ enabled: boolean }, void>({
      query: () => "/ai/access",
    }),
    getAIAccessPolicies: builder.query<AIAccessPolicy[], void>({
      query: () => "/settings/ai/access",
      providesTags: ["AIAccessPolicies"],
    }),
    updateAIAccessPolicy: builder.mutation<
      AIAccessPolicy[],
      UpdateAIAccessPolicyRequest
    >({
      query: (body) => ({
        url: "/settings/ai/access",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AIAccessPolicies"],
    }),
  }),
})

export const {
  useGetMyAIAccessQuery,
  useGetAIAccessPoliciesQuery,
  useUpdateAIAccessPolicyMutation,
} = aiAccessApi
