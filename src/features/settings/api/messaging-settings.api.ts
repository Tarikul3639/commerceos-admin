import { baseApi } from "@/lib/api/base-api"
import type {
  MessagingChannelSettings,
  MessagingEventRoute,
  UpdateMessagingChannelSettings,
  UpdateMessagingEventRoute,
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
      query: (body) => ({ url: "/messaging/settings", method: "PATCH", body }),
      invalidatesTags: ["MessagingSettings"],
    }),
    getMessagingEventRoutes: builder.query<MessagingEventRoute[], void>({
      query: () => "/messaging/settings/events",
      providesTags: ["MessagingSettings"],
    }),
    updateMessagingEventRoute: builder.mutation<
      MessagingEventRoute,
      UpdateMessagingEventRoute
    >({
      query: ({ eventKey, channels }) => ({
        url: "/messaging/settings/events/" + encodeURIComponent(eventKey),
        method: "PATCH",
        body: { channels },
      }),
      invalidatesTags: ["MessagingSettings"],
    }),
  }),
})

export const {
  useGetMessagingSettingsQuery,
  useUpdateMessagingSettingsMutation,
  useGetMessagingEventRoutesQuery,
  useUpdateMessagingEventRouteMutation,
} = messagingSettingsApi
