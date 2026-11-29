import { baseApi } from "@/lib/api/base-api"
import type {
  Message,
  MessageQuery,
  MessagesResponse,
  MessageSummary,
} from "../types/message.types"

export const messagesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMessages: builder.query<MessagesResponse, MessageQuery | void>({
      query: (params) => ({
        url: "/messaging/messages",
        method: "GET",
        ...(params && { params }),
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Message" as const,
                id,
              })),
              { type: "Message" as const, id: "LIST" },
            ]
          : [{ type: "Message" as const, id: "LIST" }],
    }),
    getMessage: builder.query<Message, string>({
      query: (id) => ({ url: `/messaging/messages/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: "Message", id }],
    }),
    getMessagesSummary: builder.query<MessageSummary, void>({
      query: () => ({ url: "/messaging/messages/summary", method: "GET" }),
      providesTags: [
        { type: "MessageSummary" },
        { type: "Message", id: "LIST" },
      ],
    }),
    retryMessage: builder.mutation<Message, string>({
      query: (id) => ({
        url: `/messaging/messages/${id}/retry`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Message", id },
        { type: "Message", id: "LIST" },
        { type: "MessageSummary" },
      ],
    }),
  }),
})

export const {
  useGetMessagesQuery,
  useGetMessageQuery,
  useGetMessagesSummaryQuery,
  useRetryMessageMutation,
} = messagesApi
