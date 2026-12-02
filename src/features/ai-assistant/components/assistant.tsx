"use client"

import { useAssistantChat } from "../hooks/use-assistant-chat"
import { AssistantPanel } from "./assistant-panel"

interface AssistantProps {
  open: boolean
  isFullscreen: boolean
  onToggleFullscreen: () => void
  onClose: () => void
}

export function Assistant({
  open,
  isFullscreen,
  onToggleFullscreen,
  onClose,
}: AssistantProps) {
  const { messages, status, hasError, errorMessage, send, stop } =
    useAssistantChat()

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AI Assistant"
      className={
        isFullscreen
          ? "fixed inset-0 z-50 h-svh w-full overflow-hidden border-l bg-background"
          : "fixed inset-0 z-50 h-svh w-full overflow-hidden border-l bg-background md:sticky md:inset-auto md:top-0 md:z-auto md:w-[min(28rem,35vw)] md:shrink-0"
      }
    >
      <AssistantPanel
        messages={messages}
        status={status}
        hasError={hasError}
        errorMessage={errorMessage}
        onSend={send}
        onStop={stop}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
        onClose={onClose}
      />
    </div>
  )
}
