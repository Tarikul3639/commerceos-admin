import { TextStreamChatTransport } from "ai"
import { env } from "@/config/env"

export function createAssistantSystemPrompt(pathname: string) {
  return [
    "You are the CommerceOS administrative AI assistant.",
    "Help authenticated staff understand and operate the CommerceOS admin panel.",
    "Be concise, practical, and clear. Never claim an action was completed unless a tool result confirms it.",
    "The current route is UI context only. Server-side authorization and permissions are authoritative.",
    `Current Admin route: ${pathname}`,
  ].join("\n")
}

export function createAssistantTransport() {
  return new TextStreamChatTransport({
    api: `${env.apiUrl.replace(/\/$/, "")}/ai/chat`,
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
