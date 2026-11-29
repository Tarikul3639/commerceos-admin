import { baseApi } from "@/lib/api/base-api"

import type {
  MarkAllNotificationsReadResponse,
  Notification,
  NotificationQueryParams,
  NotificationsResponse,
} from "../types/notification.types"

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<
      NotificationsResponse,
      NotificationQueryParams | void
    >({
      query: (params) => ({
        url: "/messaging/notifications",
        method: "GET",
        ...(params && { params }),
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Notification" as const,
                id,
              })),
              { type: "Notification" as const, id: "LIST" },
            ]
          : [{ type: "Notification" as const, id: "LIST" }],
    }),
    getNotification: builder.query<Notification, string>({
      query: (id) => ({ url: `/messaging/notifications/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: "Notification", id }],
    }),
    markNotificationRead: builder.mutation<Notification, string>({
      query: (id) => ({
        url: `/messaging/notifications/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Notification", id },
        { type: "Notification", id: "LIST" },
      ],
    }),
    markAllNotificationsRead: builder.mutation<
      MarkAllNotificationsReadResponse,
      void
    >({
      query: () => ({
        url: "/messaging/notifications/read-all",
        method: "PATCH",
      }),
      invalidatesTags: [{ type: "Notification", id: "LIST" }],
    }),
    deleteNotification: builder.mutation<void, string>({
      query: (id) => ({
        url: `/messaging/notifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Notification", id },
        { type: "Notification", id: "LIST" },
      ],
    }),
    getNotificationsSummary: builder.query<
      Record<string, number | string>,
      void
    >({
      query: () => ({ url: "/messaging/notifications/summary", method: "GET" }),
      providesTags: [
        { type: "NotificationSummary" as const },
        { type: "Notification" as const, id: "LIST" },
      ],
    }),
  }),
})

export const {
  useGetNotificationsQuery,
  useGetNotificationQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useDeleteNotificationMutation,
  useGetNotificationsSummaryQuery,
} = notificationsApi
