import { baseApi } from "@/lib/api/base-api"
import type {
  MessagingChannelSettings,
  MessagingTemplate,
  UpdateMessagingChannelSettings,
} from "../types/messaging-settings.types"

export const messagingSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMessagingSettings: builder.query<MessagingChannelSettings, void>({
      query: () => "/messaging/settings",
      providesTags: ["MessagingSettings"],
    }),
    updateMessagingSettings: builder.mutation<
      MessagingChannelSettings,
      UpdateMessagingChannelSettings
    >({
      query: (body) => ({
        url: "/messaging/settings",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["MessagingSettings"],
    }),
    getMessagingTemplates: builder.query<MessagingTemplate[], void>({
      query: () => "/messaging/templates",
      providesTags: ["MessagingTemplates"],
    }),
    updateMessagingTemplate: builder.mutation<
      MessagingTemplate,
      { key: string; enabled: boolean }
    >({
      query: ({ key, enabled }) => ({
        url: `/messaging/templates/${encodeURIComponent(key)}`,
        method: "PATCH",
        body: { enabled },
      }),
      invalidatesTags: ["MessagingTemplates"],
    }),
  }),
})

export const {
  useGetMessagingSettingsQuery,
  useUpdateMessagingSettingsMutation,
  useGetMessagingTemplatesQuery,
  useUpdateMessagingTemplateMutation,
} = messagingSettingsApi
