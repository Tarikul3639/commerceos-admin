"use client"

import { useMemo } from "react"
import { usePathname } from "next/navigation"
import { useChat } from "@ai-sdk/react"

import {
  createAssistantSystemPrompt,
  createAssistantTransport,
} from "../api/assistant.api"

export function useAssistantChat() {
  const pathname = usePathname()
  const transport = useMemo(() => createAssistantTransport(), [])

  const { messages, sendMessage, status, error, stop } = useChat({
    id: "commerceos-admin-assistant",
    transport,
  })

  const send = (text: string) => {
    void sendMessage(
      { text },
      { body: { system: createAssistantSystemPrompt(pathname) } }
    )
  }

  return {
    messages,
    status,
    hasError: Boolean(error),
    send,
    stop,
  }
}
