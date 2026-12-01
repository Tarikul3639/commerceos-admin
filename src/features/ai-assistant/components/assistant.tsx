"use client"

import { useAssistantChat } from "../hooks/use-assistant-chat"
import { AssistantPanel } from "./assistant-panel"

interface AssistantProps {
  open: boolean
  onClose: () => void
}

export function Assistant({ open, onClose }: AssistantProps) {
  const { messages, status, hasError, send, stop } = useAssistantChat()

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AI Assistant"
      className="sticky top-0 h-svh w-[min(28rem,35vw)] shrink-0 overflow-hidden border-l bg-background"
    >
      <AssistantPanel
        messages={messages}
        status={status}
        hasError={hasError}
        onSend={send}
        onStop={stop}
        onClose={onClose}
      />
    </div>
  )
}
