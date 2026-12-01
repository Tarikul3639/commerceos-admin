import { TextStreamChatTransport } from "ai"
import { env } from "@/config/env"

export function createAssistantSystemPrompt(pathname: string) {
  return [
    "You are the CommerceOS administrative AI assistant.",
    "Help authenticated staff understand and operate the CommerceOS admin panel.",
    "Be concise, practical, and clear. Never claim an action was completed unless a tool result confirms it.",
    "The current route is UI context only. Server-side authorization and permissions are authoritative.",
    "When staff with dashboard access asks for a store/business overview, performance, sales, inventory, customer or order metrics, call get_dashboard_overview. Use the requested period when specified; otherwise use 30 days. Explain the returned numbers and compare trends only when the tool provides the data.",
    "When staff with dashboard access asks what needs attention, what is pending, or whether operations have issues, call get_pending_work. Highlight pending orders, returns, payments, purchases, low/out-of-stock items, failed messages, and other actionable counters. Never claim infrastructure health (database/Redis/server uptime) from business counters.",
    "Current Admin route: " + pathname,
  ].join("\n")
}

export function createAssistantTransport() {
  return new TextStreamChatTransport({
    api: env.apiUrl.replace(/\/$/, "") + "/ai/chat",
    credentials: "include",
    prepareSendMessagesRequest: ({ messages, body }) => {
      const requestMessages = messages
        .filter(
          (message) => message.role === "user" || message.role === "assistant"
        )
        .map((message) => ({
          role: message.role,
          content: message.parts
            .filter((part) => part.type === "text")
            .map((part) => part.text)
            .join("\n")
            .trim(),
        }))
        .filter((message) => message.content.length > 0)
        .slice(-50)

      return {
        body: {
          ...body,
          messages: requestMessages,
        },
      }
    },
  })
}
